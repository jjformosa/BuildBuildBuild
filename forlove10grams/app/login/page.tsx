import Link from 'next/link'
import { Noto_Sans_TC } from 'next/font/google'
import { LoginSection } from '@/components/login-section'
import { SeaReef } from '@/components/sea-reef'
import '@/components/diving-login.css'

const notoSansTC = Noto_Sans_TC({
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  preload: false,
})

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>
}) {
  const { callbackUrl } = await searchParams
  const redirectTo = callbackUrl?.startsWith('/') ? callbackUrl : '/dashboard'

  return (
    <main className={`dl-root ${notoSansTC.className}`}>
      <div className="dl-rays" aria-hidden />
      <SeaReef count={10} />
      <svg className="dl-surface" viewBox="0 0 400 44" preserveAspectRatio="none" aria-hidden>
        <path
          d="M0 18c25-12 50 12 75 0s50 12 75 0 50 12 75 0 50 12 75 0 50 12 75 0 25 6 25 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>

      <div className="dl-hero">
        <div>
          <p className="dl-eyebrow">FOR LOVE 10 GRAMS</p>
          <h1>
            自由潛水
            <br />
            訓練誌
          </h1>
          <p className="dl-lede">一次下潛、一頁紀錄。登入後，從上次停下的深度繼續讀。</p>
        </div>
      </div>

      <div className="dl-side">
        <div className="dl-card">
          <svg className="dl-glyph" viewBox="0 0 32 24" fill="none" aria-hidden>
            <path
              d="M1 5c4-4 8 4 15 0s11 4 15 0M1 12c4-4 8 4 15 0s11 4 15 0M1 19c4-4 8 4 15 0s11 4 15 0"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
          <h2>準備下潛</h2>
          <p className="dl-sub">只有受邀的人能閱讀</p>
          <LoginSection redirectTo={redirectTo} />
          <Link href="/privacy" className="dl-privacy">
            隱私權政策
          </Link>
        </div>
      </div>
    </main>
  )
}
