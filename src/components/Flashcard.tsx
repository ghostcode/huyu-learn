import { useState } from 'react'
import { Volume2, RotateCcw } from 'lucide-react'
import { Vocabulary } from '@/data/shanghaiDialect'
import { Button } from './ui/Button'
import { Card, CardContent } from './ui/Card'
import { tts } from '@/utils/tts'
import { useStore } from '@/store/useStore'

interface FlashcardProps {
  vocabulary: Vocabulary
  onNext: () => void
  onPrevious: () => void
  currentIndex: number
  totalCount: number
}

export function Flashcard({
  vocabulary,
  onNext,
  onPrevious,
  currentIndex,
  totalCount,
}: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const { progress, updateProgress, favorites, toggleFavorite } = useStore()
  const [showAnswer, setShowAnswer] = useState(false)
  const isSpeaking = tts.isActive()

  const handleSpeak = () => {
    tts.speak(vocabulary.shanghai, {
      onStart: () => {},
      onEnd: () => {},
      onError: () => {},
    })
  }

  const handleKnow = () => {
    updateProgress(vocabulary.id, true)
    setIsFlipped(false)
    setShowAnswer(false)
    onNext()
  }

  const handleDontKnow = () => {
    updateProgress(vocabulary.id, false)
    setIsFlipped(false)
    setShowAnswer(false)
    onNext()
  }

  const handleFlip = () => {
    setIsFlipped(!isFlipped)
    setShowAnswer(!showAnswer)
  }

  const isFavorite = favorites.includes(vocabulary.id)

  return (
    <div className="flex flex-col items-center gap-6">
      {/* 进度指示 */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span>卡片 {currentIndex + 1}</span>
        <span>/</span>
        <span>{totalCount}</span>
      </div>

      {/* 卡片 */}
      <Card className="w-full max-w-lg">
        <CardContent className="p-8">
          <div
            className="relative cursor-pointer transition-all duration-500"
            onClick={handleFlip}
          >
            <div className="flex flex-col items-center gap-4">
              {/* 分类标签 */}
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  {vocabulary.category}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    vocabulary.difficulty === 'beginner'
                      ? 'bg-green-100 text-green-700'
                      : vocabulary.difficulty === 'intermediate'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {vocabulary.difficulty === 'beginner'
                    ? '初级'
                    : vocabulary.difficulty === 'intermediate'
                    ? '中级'
                    : '高级'}
                </span>
              </div>

              {/* 上海话 */}
              <div className="text-center">
                <h2 className="text-4xl font-bold">{vocabulary.shanghai}</h2>
                <p className="mt-2 text-lg text-muted-foreground">
                  [{vocabulary.pinyin}]
                </p>
              </div>

              {/* 播放按钮 */}
              <Button
                variant="outline"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation()
                  handleSpeak()
                }}
                disabled={isSpeaking}
                className="rounded-full"
              >
                <Volume2 className="h-5 w-5" />
              </Button>

              {/* 答案区域 */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  showAnswer ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="border-t pt-4">
                  <p className="text-xl font-medium text-muted-foreground">
                    {vocabulary.mandarin}
                  </p>
                  {vocabulary.example && (
                    <div className="mt-3 rounded-lg bg-muted p-3 text-sm">
                      <p className="text-muted-foreground">
                        例: {vocabulary.example.shanghai}
                      </p>
                      <p className="text-muted-foreground/70">
                        {vocabulary.example.mandarin}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* 收藏按钮 */}
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation()
                  toggleFavorite(vocabulary.id)
                }}
                className="absolute right-0 top-0"
              >
                <span
                  className={`text-2xl ${isFavorite ? '' : 'opacity-30'}`}
                >
                  {isFavorite ? '❤️' : '🤍'}
                </span>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 操作按钮 */}
      <div className="flex flex-col items-center gap-3 sm:flex-row">
        <Button
          variant="outline"
          onClick={onPrevious}
          disabled={currentIndex === 0}
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          上一张
        </Button>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={handleDontKnow}
            className="border-destructive text-destructive hover:bg-destructive/10"
          >
            不认识
          </Button>
          <Button
            onClick={handleKnow}
            className="bg-green-600 hover:bg-green-700"
          >
            认识
          </Button>
        </div>
        <Button variant="outline" onClick={onNext}>
          下一张
        </Button>
      </div>

      {/* 提示 */}
      <p className="text-sm text-muted-foreground">点击卡片查看答案</p>
    </div>
  )
}
