import { useState, useMemo } from 'react'
import { BookOpen, MessageSquare, GraduationCap, List } from 'lucide-react'
import { vocabulary, dialogues, categories, courses } from '../data/shanghaiDialect'
import { useStore } from '../store/useStore'
import { Header } from './Header'
import { Flashcard } from './Flashcard'
import { Quiz } from './Quiz'
import { DialoguePractice } from './DialoguePractice'
import { VocabularyList } from './VocabularyList'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/Tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/Card'
import { Button } from './ui/Button'
import { Progress } from './ui/Progress'

function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [flashcardIndex, setFlashcardIndex] = useState(0)
  const [quizComplete, setQuizComplete] = useState(false)
  const [quizScore, setQuizScore] = useState({ score: 0, total: 0 })

  const {
    selectedCategory,
    selectedDifficulty,
    setSelectedCategory,
    setSelectedDifficulty,
    progress,
  } = useStore()

  // 筛选词汇
  const filteredVocabulary = useMemo(() => {
    return vocabulary.filter((v) => {
      const categoryMatch = selectedCategory === 'all' || v.category === selectedCategory
      const difficultyMatch = selectedDifficulty === 'all' || v.difficulty === selectedDifficulty
      return categoryMatch && difficultyMatch
    })
  }, [selectedCategory, selectedDifficulty])

  // 计算学习进度
  const learningProgress = useMemo(() => {
    const total = vocabulary.length
    const mastered = Object.values(progress).filter((p) => p.mastered).length
    return total > 0 ? (mastered / total) * 100 : 0
  }, [progress])

  // 抽认卡词汇
  const flashcardVocabulary = filteredVocabulary.length > 0 ? filteredVocabulary : vocabulary

  const handleQuizComplete = (score: number, total: number) => {
    setQuizScore({ score, total })
    setQuizComplete(true)
  }

  const handleStartNewQuiz = () => {
    setQuizComplete(false)
    setQuizScore({ score: 0, total: 0 })
    setActiveTab('quiz')
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {activeTab === 'home' && (
          <div className="space-y-8">
            {/* 欢迎区域 */}
            <div className="text-center">
              <h1 className="mb-4 text-4xl font-bold">欢迎来到沪语学堂</h1>
              <p className="text-xl text-muted-foreground">
                通过互动学习，轻松掌握上海话
              </p>
            </div>

            {/* 学习进度 */}
            <Card>
              <CardHeader>
                <CardTitle>学习进度</CardTitle>
                <CardDescription>您已掌握的词汇比例</CardDescription>
              </CardHeader>
              <CardContent>
                <Progress value={learningProgress} />
                <p className="mt-2 text-center text-sm text-muted-foreground">
                  {learningProgress.toFixed(1)}% 已掌握
                </p>
              </CardContent>
            </Card>

            {/* 课程选择 */}
            <div>
              <h2 className="mb-4 text-2xl font-bold">推荐课程</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {courses.map((course) => (
                  <Card
                    key={course.id}
                    className="cursor-pointer transition-all hover:shadow-md"
                    onClick={() => {
                      setSelectedDifficulty(course.level)
                      setActiveTab('flashcard')
                    }}
                  >
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <GraduationCap className="h-5 w-5" />
                        {course.title}
                      </CardTitle>
                      <CardDescription>{course.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>{course.vocabularyCount} 个词汇</span>
                        <span>{course.estimatedTime}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* 学习模式选择 */}
            <div>
              <h2 className="mb-4 text-2xl font-bold">学习模式</h2>
              <div className="grid gap-4 sm:grid-cols-3">
                <Card
                  className="cursor-pointer transition-all hover:shadow-md"
                  onClick={() => setActiveTab('flashcard')}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5" />
                      抽认卡
                    </CardTitle>
                    <CardDescription>
                      通过翻转卡片学习词汇
                    </CardDescription>
                  </CardHeader>
                </Card>

                <Card
                  className="cursor-pointer transition-all hover:shadow-md"
                  onClick={() => {
                    setQuizComplete(false)
                    setActiveTab('quiz')
                  }}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <GraduationCap className="h-5 w-5" />
                      测试
                    </CardTitle>
                    <CardDescription>
                      测试你的学习成果
                    </CardDescription>
                  </CardHeader>
                </Card>

                <Card
                  className="cursor-pointer transition-all hover:shadow-md"
                  onClick={() => setActiveTab('dialogue')}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="h-5 w-5" />
                      对话练习
                    </CardTitle>
                    <CardDescription>
                      学习日常对话
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>

            {/* 词汇浏览 */}
            <div>
              <h2 className="mb-4 text-2xl font-bold">词汇浏览</h2>
              <VocabularyList vocabulary={vocabulary.slice(0, 6)} />
              <div className="mt-4 text-center">
                <Button variant="outline" onClick={() => setActiveTab('vocabulary')}>
                  查看全部词汇
                </Button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'flashcard' && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold">抽认卡学习</h1>
              <Button variant="outline" onClick={() => setActiveTab('home')}>
                返回首页
              </Button>
            </div>

            {/* 分类筛选 */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <Button
                  key={cat.id}
                  variant={selectedCategory === cat.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => {
                    setSelectedCategory(cat.id)
                    setFlashcardIndex(0)
                  }}
                >
                  {cat.icon} {cat.name}
                </Button>
              ))}
            </div>

            <Flashcard
              vocabulary={flashcardVocabulary[flashcardIndex]}
              currentIndex={flashcardIndex}
              totalCount={flashcardVocabulary.length}
              onNext={() =>
                setFlashcardIndex((prev) =>
                  prev < flashcardVocabulary.length - 1 ? prev + 1 : 0
                )
              }
              onPrevious={() =>
                setFlashcardIndex((prev) =>
                  prev > 0 ? prev - 1 : flashcardVocabulary.length - 1
                )
              }
            />
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold">测试模式</h1>
              <Button variant="outline" onClick={() => setActiveTab('home')}>
                返回首页
              </Button>
            </div>

            {quizComplete ? (
              <Card className="mx-auto max-w-md">
                <CardHeader>
                  <CardTitle className="text-center">测试完成!</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="mb-4 text-6xl font-bold">
                    {Math.round((quizScore.score / quizScore.total) * 100)}%
                  </div>
                  <p className="text-xl text-muted-foreground">
                    {quizScore.score} / {quizScore.total} 题正确
                  </p>
                  <div className="mt-6">
                    <Button onClick={handleStartNewQuiz}>重新开始</Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Quiz vocabulary={vocabulary} onComplete={handleQuizComplete} />
            )}
          </div>
        )}

        {activeTab === 'dialogue' && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold">对话练习</h1>
              <Button variant="outline" onClick={() => setActiveTab('home')}>
                返回首页
              </Button>
            </div>

            <DialoguePractice dialogues={dialogues} />
          </div>
        )}

        {activeTab === 'vocabulary' && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold">词汇列表</h1>
              <Button variant="outline" onClick={() => setActiveTab('home')}>
                返回首页
              </Button>
            </div>

            {/* 筛选 */}
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">分类</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <Button
                      key={cat.id}
                      variant={selectedCategory === cat.id ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedCategory(cat.id)}
                    >
                      {cat.icon} {cat.name}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">难度</label>
                <div className="flex gap-2">
                  <Button
                    variant={selectedDifficulty === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedDifficulty('all')}
                  >
                    全部
                  </Button>
                  <Button
                    variant={selectedDifficulty === 'beginner' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedDifficulty('beginner')}
                  >
                    初级
                  </Button>
                  <Button
                    variant={selectedDifficulty === 'intermediate' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedDifficulty('intermediate')}
                  >
                    中级
                  </Button>
                  <Button
                    variant={selectedDifficulty === 'advanced' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedDifficulty('advanced')}
                  >
                    高级
                  </Button>
                </div>
              </div>
            </div>

            <VocabularyList vocabulary={filteredVocabulary} />
          </div>
        )}
      </main>

      {/* 底部导航 */}
      <nav className="fixed bottom-0 left-0 right-0 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex justify-around py-2">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex flex-col items-center gap-1 px-4 py-2 text-sm transition-colors ${
                activeTab === 'home' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <BookOpen className="h-5 w-5" />
              <span>首页</span>
            </button>
            <button
              onClick={() => setActiveTab('flashcard')}
              className={`flex flex-col items-center gap-1 px-4 py-2 text-sm transition-colors ${
                activeTab === 'flashcard' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <GraduationCap className="h-5 w-5" />
              <span>学习</span>
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`flex flex-col items-center gap-1 px-4 py-2 text-sm transition-colors ${
                activeTab === 'quiz' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <MessageSquare className="h-5 w-5" />
              <span>测试</span>
            </button>
            <button
              onClick={() => setActiveTab('vocabulary')}
              className={`flex flex-col items-center gap-1 px-4 py-2 text-sm transition-colors ${
                activeTab === 'vocabulary' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <List className="h-5 w-5" />
              <span>词汇</span>
            </button>
          </div>
        </div>
      </nav>

      {/* 底部间距，防止内容被导航栏遮挡 */}
      <div className="h-20" />
    </div>
  )
}

export default App
