import Link from 'next/link'
import { DiveMaskIcon } from '@/components/dive-mask-icon'

export function BlockedPage({ message }: { message: string }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6">
      <DiveMaskIcon className="h-[88px] w-[88px] text-primary opacity-90" title="For Love 10 Grams" />
      <p className="text-sm text-foreground/55 text-center">{message}</p>
      <Link
        href="/"
        className="text-xs text-foreground/35 hover:text-foreground/60 transition-colors"
      >
        回首頁
      </Link>
    </main>
  )
}
