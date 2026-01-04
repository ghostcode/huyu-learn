// 文本转语音工具
// 使用 Web Speech API

export interface TTSCallbacks {
  onStart?: () => void
  onEnd?: () => void
  onError?: (error: string) => void
}

export class ShanghaiDialectTTS {
  private synthesis: SpeechSynthesis | null = null
  private voices: SpeechSynthesisVoice[] = []
  private isSpeaking = false

  constructor() {
    if (typeof window !== 'undefined') {
      this.synthesis = window.speechSynthesis
      this.loadVoices()
    }
  }

  private loadVoices() {
    if (!this.synthesis) return

    const loadVoices = () => {
      this.voices = this.synthesis!.getVoices()
    }

    loadVoices()
    if (this.synthesis.onvoiceschanged !== undefined) {
      this.synthesis.onvoiceschanged = loadVoices
    }
  }

  // 获取中文语音
  private getChineseVoice(): SpeechSynthesisVoice | null {
    const chineseVoice = this.voices.find(voice =>
      voice.lang.startsWith('zh')
    )
    return chineseVoice || this.voices[0] || null
  }

  // 朗读上海话文本
  speak(text: string, callbacks: TTSCallbacks = {}) {
    if (!this.synthesis) {
      callbacks.onError?.('浏览器不支持语音合成')
      return
    }

    // 停止当前播放
    this.stop()

    const utterance = new SpeechSynthesisUtterance(text)
    const voice = this.getChineseVoice()

    if (voice) {
      utterance.voice = voice
    }

    // 设置语速和音调
    utterance.rate = 0.8
    utterance.pitch = 1.0
    utterance.volume = 1.0

    utterance.onstart = () => {
      this.isSpeaking = true
      callbacks.onStart?.()
    }

    utterance.onend = () => {
      this.isSpeaking = false
      callbacks.onEnd?.()
    }

    utterance.onerror = (event) => {
      this.isSpeaking = false
      callbacks.onError?.(event.error)
    }

    this.synthesis.speak(utterance)
  }

  // 停止播放
  stop() {
    if (this.synthesis && this.isSpeaking) {
      this.synthesis.cancel()
      this.isSpeaking = false
    }
  }

  // 检查是否正在播放
  isActive(): boolean {
    return this.isSpeaking
  }

  // 检查浏览器支持
  isSupported(): boolean {
    return this.synthesis !== null
  }
}

// 创建单例实例
export const tts = new ShanghaiDialectTTS()
