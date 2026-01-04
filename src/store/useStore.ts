import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Vocabulary, Dialogue, LearningProgress } from '@/data/shanghaiDialect'

interface AppState {
  // 用户进度
  progress: Record<string, LearningProgress>
  updateProgress: (vocabularyId: string, correct: boolean) => void

  // 当前学习的词汇
  currentVocabulary: Vocabulary[]
  setCurrentVocabulary: (vocab: Vocabulary[]) => void

  // 练习状态
  practiceMode: 'flashcard' | 'quiz' | 'dialogue'
  setPracticeMode: (mode: 'flashcard' | 'quiz' | 'dialogue') => void

  // 收藏的词汇
  favorites: string[]
  toggleFavorite: (id: string) => void

  // 统计数据
  stats: {
    totalPracticed: number
    streak: number
    lastPracticeDate: string | null
  }
  updateStats: () => void

  // 筛选条件
  selectedCategory: string
  setSelectedCategory: (category: string) => void
  selectedDifficulty: 'all' | 'beginner' | 'intermediate' | 'advanced'
  setSelectedDifficulty: (difficulty: 'all' | 'beginner' | 'intermediate' | 'advanced') => void
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // 初始状态
      progress: {},
      currentVocabulary: [],
      practiceMode: 'flashcard',
      favorites: [],
      stats: {
        totalPracticed: 0,
        streak: 0,
        lastPracticeDate: null,
      },
      selectedCategory: 'all',
      selectedDifficulty: 'all',

      // 更新学习进度
      updateProgress: (vocabularyId: string, correct: boolean) => {
        set((state) => {
          const existing = state.progress[vocabularyId]
          const newProgress: LearningProgress = {
            vocabularyId,
            mastered: correct && (!existing || existing.correctCount >= 2),
            practiceCount: (existing?.practiceCount || 0) + 1,
            lastPracticed: new Date().toISOString(),
            correctCount: (existing?.correctCount || 0) + (correct ? 1 : 0),
          }

          return {
            progress: {
              ...state.progress,
              [vocabularyId]: newProgress,
            },
          }
        })
        get().updateStats()
      },

      // 设置当前学习的词汇
      setCurrentVocabulary: (vocab: Vocabulary[]) => {
        set({ currentVocabulary: vocab })
      },

      // 设置练习模式
      setPracticeMode: (mode: 'flashcard' | 'quiz' | 'dialogue') => {
        set({ practiceMode: mode })
      },

      // 切换收藏状态
      toggleFavorite: (id: string) => {
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites.filter((f) => f !== id)
            : [...state.favorites, id],
        }))
      },

      // 更新统计数据
      updateStats: () => {
        const state = get()
        const today = new Date().toDateString()
        const lastDate = state.stats.lastPracticeDate

        // 计算连续学习天数
        let newStreak = state.stats.streak
        if (lastDate) {
          const lastDateObj = new Date(lastDate)
          const daysDiff = Math.floor(
            (new Date().getTime() - lastDateObj.getTime()) / (1000 * 60 * 60 * 24)
          )
          if (daysDiff === 1) {
            newStreak += 1
          } else if (daysDiff > 1) {
            newStreak = 1
          }
        } else {
          newStreak = 1
        }

        set({
          stats: {
            totalPracticed: state.stats.totalPracticed + 1,
            streak: newStreak,
            lastPracticeDate: today,
          },
        })
      },

      // 设置分类筛选
      setSelectedCategory: (category: string) => {
        set({ selectedCategory: category })
      },

      // 设置难度筛选
      setSelectedDifficulty: (difficulty: 'all' | 'beginner' | 'intermediate' | 'advanced') => {
        set({ selectedDifficulty: difficulty })
      },
    }),
    {
      name: 'huyu-learn-storage',
    }
  )
)
