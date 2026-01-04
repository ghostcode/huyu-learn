import { Volume2, BookOpen, TrendingUp, Heart } from 'lucide-react'
import { useStore } from '@/store/useStore'

export function Header() {
  const { stats, favorites } = useStore()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <BookOpen className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold">沪语学堂</h1>
            <p className="text-xs text-muted-foreground">学习上海话</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-sm">
            <div className="flex items-center gap-1 rounded-md bg-secondary px-3 py-1.5">
              <TrendingUp className="h-4 w-4" />
              <span className="font-medium">{stats.streak}天</span>
            </div>
            <div className="flex items-center gap-1 rounded-md bg-secondary px-3 py-1.5">
              <Heart className="h-4 w-4 text-red-500" />
              <span className="font-medium">{favorites.length}</span>
            </div>
            <div className="flex items-center gap-1 rounded-md bg-secondary px-3 py-1.5">
              <Volume2 className="h-4 w-4" />
              <span className="font-medium">{stats.totalPracticed}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
