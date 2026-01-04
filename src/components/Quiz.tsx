import { useState, useEffect } from 'react'
import { Volume2 } from 'lucide-react'
import { Vocabulary } from '@/data/shanghaiDialect'
import { Button } from './ui/Button'
import { Card, CardContent } from './ui/Card'
import { Progress } from './ui/Progress'
import { tts } from '@/utils/tts'
import { useStore } from '@/store/useStore'

interface QuizProps {
  vocabulary: Vocabulary[]
  onComplete: (score: number, total: number) => void
}

interface Question {
  vocabulary: Vocabulary
  options: string[]
  correctAnswer: string
}

export function Quiz({ vocabulary, onComplete }: QuizProps) {
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)
  const { updateProgress } = useStore()

  // 生成题目
  useEffect(() => {
    const quizQuestions: Question[] = vocabulary.map((vocab) => {
      // 获取错误选项
      const wrongOptions = vocabulary
        .filter((v) => v.id !== vocab.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map((v) => v.mandarin)

      // 混合正确和错误选项
      const options = [...wrongOptions, vocab.mandarin].sort(
        () => Math.random() - 0.5
      )

      return {
        vocabulary: vocab,
        options,
        correctAnswer: vocab.mandarin,
      }
    })

    setQuestions(quizQuestions.slice(0, 10)) // 最多10题
  }, [vocabulary])

  const handleSpeak = () => {
    const question = questions[currentQuestion]
    if (question) {
      tts.speak(question.vocabulary.shanghai)
    }
  }

  const handleAnswer = (answer: string) => {
    if (answered) return

    setSelectedAnswer(answer)
    setAnswered(true)
    setShowResult(true)

    const question = questions[currentQuestion]
    const isCorrect = answer === question.correctAnswer

    if (isCorrect) {
      setScore((prev) => prev + 1)
    }

    updateProgress(question.vocabulary.id, isCorrect)
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
      setSelectedAnswer(null)
      setShowResult(false)
      setAnswered(false)
    } else {
      onComplete(score, questions.length)
    }
  }

  if (questions.length === 0) {
    return <div className="text-center">加载中...</div>
  }

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + (answered ? 1 : 0)) / questions.length) * 100

  return (
    <div className="mx-auto max-w-2xl">
      {/* 进度条 */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            问题 {currentQuestion + 1} / {questions.length}
          </span>
          <span className="font-medium">
            得分: {score} / {questions.length}
          </span>
        </div>
        <Progress value={progress} />
      </div>

      {/* 问题卡片 */}
      <Card>
        <CardContent className="p-8">
          <div className="mb-6 text-center">
            <p className="mb-4 text-sm text-muted-foreground">请选择正确的普通话意思</p>
            <div className="mb-4 flex items-center justify-center gap-3">
              <h2 className="text-4xl font-bold">{question.vocabulary.shanghai}</h2>
              <Button
                variant="outline"
                size="icon"
                onClick={handleSpeak}
                className="rounded-full"
              >
                <Volume2 className="h-5 w-5" />
              </Button>
            </div>
            <p className="text-lg text-muted-foreground">
              [{question.vocabulary.pinyin}]
            </p>
          </div>

          {/* 选项 */}
          <div className="grid gap-3">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === option
              const isCorrect = option === question.correctAnswer
              const showCorrect = showResult && isCorrect
              const showWrong = showResult && isSelected && !isCorrect

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  disabled={answered}
                  className={`rounded-lg border-2 p-4 text-left text-lg font-medium transition-all ${
                    showCorrect
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : showWrong
                      ? 'border-red-500 bg-red-50 text-red-700'
                      : isSelected
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/50 hover:bg-muted'
                  } ${answered ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
                >
                  {option}
                </button>
              )
            })}
          </div>

          {/* 结果反馈 */}
          {showResult && (
            <div className="mt-6 text-center">
              <p
                className={`text-lg font-medium ${
                  selectedAnswer === question.correctAnswer
                    ? 'text-green-600'
                    : 'text-red-600'
                }`}
              >
                {selectedAnswer === question.correctAnswer ? '正确!' : '错误!'}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* 下一题按钮 */}
      {answered && (
        <div className="mt-6 text-center">
          <Button onClick={handleNext} size="lg">
            {currentQuestion < questions.length - 1 ? '下一题' : '查看结果'}
          </Button>
        </div>
      )}
    </div>
  )
}
