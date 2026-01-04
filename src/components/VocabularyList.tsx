import { Vocabulary } from '@/data/shanghaiDialect'
import { Volume2, Heart } from 'lucide-react'
import { Card, CardContent } from './ui/Card'
import { Button } from './ui/Button'
import { useStore } from '@/store/useStore'
import { tts } from '@/utils/tts'

interface VocabularyListProps {
  vocabulary: Vocabulary[]
}

export function VocabularyList({ vocabulary }: VocabularyListProps) {
  const { favorites, toggleFavorite, progress } = useStore()

  const handleSpeak = (text: string) => {
    tts.speak(text)
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {vocabulary.map((item) => {
        const isFavorite = favorites.includes(item.id)
        const learned = progress[item.id]?.mastered

        return (
          <Card
            key={item.id}
            className={`transition-all hover:shadow-md ${
              learned ? 'border-green-500/50' : ''
            }`}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  {/* 分类和难度 */}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                      {item.category}
                    </span>
                    {learned && (
                      <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                        已掌握
                      </span>
                    )}
                  </div>

                  {/* 上海话 */}
                  <h3 className="mb-1 text-2xl font-bold">{item.shanghai}</h3>

                  {/* 拼音 */}
                  <p className="mb-2 text-sm text-muted-foreground">
                    [{item.pinyin}]
                  </p>

                  {/* 普通话 */}
                  <p className="text-lg text-muted-foreground">
                    {item.mandarin}
                  </p>

                  {/* 例句 */}
                  {item.example && (
                    <div className="mt-3 rounded-md bg-muted p-2 text-xs">
                      <p className="text-muted-foreground">
                        例: {item.example.shanghai}
                      </p>
                    </div>
                  )}
                </div>

                {/* 操作按钮 */}
                <div className="flex flex-col gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleSpeak(item.shanghai)}
                    className="h-8 w-8"
                  >
                    <Volume2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleFavorite(item.id)}
                    className="h-8 w-8"
                  >
                    <span className={isFavorite ? '' : 'opacity-30'}>
                      {isFavorite ? '❤️' : '🤍'}
                    </span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
