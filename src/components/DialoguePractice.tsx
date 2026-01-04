import { useState } from 'react'
import { Volume2, Play } from 'lucide-react'
import { Dialogue } from '@/data/shanghaiDialect'
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card'
import { Button } from './ui/Button'
import { tts } from '@/utils/tts'

interface DialoguePracticeProps {
  dialogues: Dialogue[]
}

export function DialoguePractice({ dialogues }: DialoguePracticeProps) {
  const [currentDialogue, setCurrentDialogue] = useState(0)
  const [currentLine, setCurrentLine] = useState(0)
  const [showMandarin, setShowMandarin] = useState(true)

  const dialogue = dialogues[currentDialogue]

  const handleSpeakLine = (index: number) => {
    const line = dialogue.lines[index]
    tts.speak(line.shanghai)
  }

  const handlePlayAll = () => {
    let lineIndex = 0
    const playNextLine = () => {
      if (lineIndex < dialogue.lines.length) {
        const line = dialogue.lines[lineIndex]
        setCurrentLine(lineIndex)
        tts.speak(line.shanghai, {
          onEnd: () => {
            lineIndex++
            setTimeout(playNextLine, 500)
          },
        })
      }
    }
    playNextLine()
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* 对话选择 */}
      <div className="mb-6 flex flex-wrap gap-2">
        {dialogues.map((d, index) => (
          <Button
            key={d.id}
            variant={currentDialogue === index ? 'default' : 'outline'}
            onClick={() => {
              setCurrentDialogue(index)
              setCurrentLine(0)
            }}
          >
            {d.title}
          </Button>
        ))}
      </div>

      {/* 对话内容 */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{dialogue.title}</CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handlePlayAll}>
                <Play className="mr-2 h-4 w-4" />
                全部播放
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowMandarin(!showMandarin)}
              >
                {showMandarin ? '隐藏' : '显示'}普通话
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {dialogue.lines.map((line, index) => (
              <div
                key={index}
                className={`flex gap-3 rounded-lg border p-4 transition-all ${
                  currentLine === index ? 'border-primary bg-primary/5' : ''
                }`}
              >
                <div className="flex-shrink-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                    {line.speaker}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <p className="mb-1 text-xl font-medium">{line.shanghai}</p>
                      {showMandarin && (
                        <p className="text-muted-foreground">{line.mandarin}</p>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleSpeakLine(index)}
                    >
                      <Volume2 className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
