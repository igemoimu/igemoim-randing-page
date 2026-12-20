import { useEffect, useState, type AnimationEvent } from 'react'
import { ActivitySection } from './ActivitySection'
import { ConferenceModal, type ConferenceView } from './ConferenceModal'
import { GameJamModal } from './GameJamModal'
import { GamesSection, type FeaturedId } from './GamesSection'
import { ReviewModal } from './ReviewModal'

const CONTACT_EMAIL = 'igemoimu@gmail.com'
const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`

const navItems = [
  { href: '#activity', label: 'ACTIVITY' },
  { href: '#games', label: 'GAMES' },
  { href: '#crew', label: 'CREW' },
  { href: '#history', label: 'HISTORY' },
] as const

const terms = [
  {
    period: '2025 – 2026.09',
    generation: '1기 – 2기',
    name: '조현호',
    year: '21학번',
    current: false,
  },
  {
    period: '2026.09 –',
    generation: '2.5기',
    name: '김한결',
    year: '26학번',
    current: true,
  },
] as const

const tracks = [
  {
    code: '01',
    role: 'DESIGN',
    title: 'PLANNER',
    body: '이 게임이 왜 재미있는지를 먼저 고민해요. 세계관이든 시스템이든, 플레이어가 뭘 하게 될지부터 같이 그려봅니다.',
  },
  {
    code: '02',
    role: 'ENGINEERING',
    title: 'PROGRAMMER',
    body: '상상했던 내용을 실제로 움직이게 만들어요. 구현하고, 테스트하고, 다시 고치면서 게임을 만듭니다.',
  },
  {
    code: '03',
    role: 'VISUAL',
    title: 'ARTIST',
    body: '게임의 분위기를 담당해요. 캐릭터, UI, 이펙트까지, 이 게임이 어떤 느낌인지 눈으로 보이게 합니다.',
  },
  {
    code: '04',
    role: 'GROWTH',
    title: 'MARKETER',
    body: '만든 게임이 묻히지 않게 밖으로 내보내는 역할이에요. 소개 글이든 영상이든, 사람들에게 게임을 접하게 만듭니다.',
  },
] as const

function App() {
  const [conferenceView, setConferenceView] = useState<ConferenceView | null>(
    null,
  )
  const [reviewOpen, setReviewOpen] = useState(false)
  const [gameJamOpen, setGameJamOpen] = useState(
    () => typeof window !== 'undefined' && window.location.hash === '#gamejam',
  )
  const [gameDetail, setGameDetail] = useState<FeaturedId | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [page, setPage] = useState<'home' | 'history'>(() =>
    typeof window !== 'undefined' && window.location.hash === '#history'
      ? 'history'
      : 'home',
  )
  const [view, setView] = useState(page)
  const [phase, setPhase] = useState<'idle' | 'out' | 'in'>('idle')
  const [dir, setDir] = useState<'forward' | 'back'>('forward')

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash
      if (hash === '#gamejam') setGameJamOpen(true)
      setPage(hash === '#history' ? 'history' : 'home')
    }
    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  useEffect(() => {
    if (page === view || phase === 'out') return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setView(page)
      return
    }
    setDir(page === 'history' ? 'forward' : 'back')
    setPhase('out')
  }, [page, view, phase])

  useEffect(() => {
    if (phase === 'out') return
    if (view === 'history') {
      window.scrollTo(0, 0)
      return
    }
    const hash = window.location.hash
    if (hash && hash !== '#top' && hash !== '#gamejam' && hash !== '#history') {
      document.querySelector(hash)?.scrollIntoView()
      return
    }
    window.scrollTo(0, 0)
  }, [view, phase])

  const onPageAnimEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || phase !== 'out') return
    setView(page)
    setPhase('in')
  }

  const closeGameJam = () => {
    setGameJamOpen(false)
    if (window.location.hash === '#gamejam') {
      history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }

  useEffect(() => {
    if (
      !conferenceView &&
      !reviewOpen &&
      !gameJamOpen &&
      !menuOpen &&
      !gameDetail
    )
      return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [conferenceView, reviewOpen, gameJamOpen, menuOpen, gameDetail])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = CONTACT_MAILTO
    }
  }

  return (
    <div className="relative min-h-svh bg-[#06070a] text-[#f4f7fb]">
      <div className="film-grain" aria-hidden="true" />

      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#06070a]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 md:px-10">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-white transition-opacity hover:opacity-90"
          >
            <img
              src="/icon-mark.webp"
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 object-contain"
            />
            <span className="font-display text-[15px] font-semibold tracking-[-0.02em]">
              이게모임
            </span>
            <span className="hidden font-mono-tech text-[10px] tracking-[0.16em] text-white/35 sm:inline">
              / KMU
            </span>
          </a>

          <nav
            className="hidden items-center gap-8 md:flex"
            aria-label="주요 메뉴"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-underline font-mono-tech text-[11px] tracking-[0.18em] transition-colors hover:text-white ${
                  page === 'history' && item.href === '#history'
                    ? 'text-white'
                    : 'text-white/70'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={CONTACT_MAILTO}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-4 text-[13px] font-semibold text-[#06070a] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#38d6f5]"
            >
              문의
              <span aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.14] text-white md:hidden"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <>
                    <path d="M3.5 3.5 12.5 12.5" />
                    <path d="M12.5 3.5 3.5 12.5" />
                  </>
                ) : (
                  <>
                    <path d="M2.5 5h11" />
                    <path d="M2.5 11h11" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div className="border-t border-white/[0.08] bg-[#06070a] px-5 py-6 md:hidden">
            <ul className="space-y-4">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block font-display text-[22px] font-semibold text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </header>

      <div
        className={
          phase === 'out'
            ? dir === 'forward'
              ? 'page-out-f'
              : 'page-out-b'
            : phase === 'in'
              ? dir === 'forward'
                ? 'page-in-f'
                : 'page-in-b'
              : undefined
        }
        onAnimationEnd={onPageAnimEnd}
      >
      {view === 'history' ? (
        <HistoryPage />
      ) : (
        <>
      <main id="top">
        <section className="relative flex flex-col justify-between overflow-hidden pb-14 md:min-h-[calc(100svh-4rem)] md:pb-20">
          <div className="relative w-full overflow-hidden">
            {/* Full-bleed blurred ambient backdrop for wide screens (>1600px) */}
            <div
              className="hero-backdrop-mask pointer-events-none absolute inset-0 overflow-hidden"
              aria-hidden="true"
            >
              <img
                src="/banner.jpg?v=3"
                alt=""
                className="h-full w-full scale-125 object-cover opacity-40 blur-[56px] saturate-125"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#06070a] via-transparent to-[#06070a] opacity-75" />
            </div>

            <div className="animate-hero-media relative mx-auto w-full max-w-[1600px]">
              <img
                src="/banner.jpg?v=3"
                alt="이게모임 마스코트와 하늘 도시가 담긴 동아리 키 아트 배너"
                width={1280}
                height={427}
                fetchPriority="high"
                className="hero-banner-mask block h-auto w-full"
              />
            </div>
          </div>

          <div className="relative z-10 mx-auto mt-6 w-full max-w-[1320px] px-5 sm:mt-4 md:-mt-16 md:px-10">
            <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
              <div className="animate-hero-1">
                <h1 className="font-display text-[clamp(38px,5.6vw,78px)] font-bold leading-[1.03] tracking-[-0.035em] text-white">
                  PLAY. CREATE.
                  <br />
                  TOGETHER.
                </h1>
              </div>

              <div className="animate-hero-2 flex flex-col items-start gap-6 lg:pb-2">
                <p className="max-w-md text-[15px] leading-7 text-[#a4b0c2] md:text-[16px]">
                  국민대학교 소프트웨어융합대학 게임개발 동아리{' '}
                  <strong className="font-semibold text-white">이게모임</strong>
                  입니다. 기획, 코드, 아트, 마케팅이 모여 직접 플레이할 수 있는
                  게임을 만듭니다.
                </p>

                <div className="animate-hero-3 flex flex-wrap items-center gap-3">
                  <a
                    href="#activity"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-[14px] font-semibold text-[#06070a] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#38d6f5]"
                  >
                    활동 일정 보기
                    <span aria-hidden="true">↓</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setConferenceView('overview')}
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-white/[0.14] bg-transparent px-5 text-[14px] font-medium text-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:text-white"
                  >
                    컨퍼런스 아카이브
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ActivitySection
          onOpenConference={setConferenceView}
          onOpenReview={() => setReviewOpen(true)}
          onOpenGameJam={() => setGameJamOpen(true)}
        />

        <GamesSection detail={gameDetail} onDetailChange={setGameDetail} />

        <section
          id="crew"
          className="relative border-t border-white/[0.08] py-24 md:py-32"
          aria-labelledby="crew-h"
        >
          <div className="mx-auto max-w-[1320px] px-5 md:px-10">
            <div>
              <p className="font-mono-tech text-[11px] tracking-[0.22em] text-[#38d6f5]">
                03 / CREW
              </p>
              <h2
                id="crew-h"
                className="font-display mt-3 text-[clamp(30px,4vw,52px)] font-semibold leading-[1.08] tracking-[-0.03em] text-white"
              >
                역할
              </h2>
            </div>

            <div className="mt-14 grid border-t border-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
              {tracks.map((track, index) => (
                <article
                  key={track.code}
                  className={`crew-cell flex flex-col justify-between border-b border-white/[0.08] p-7 hover:bg-white/[0.025] md:p-8 ${
                    index > 0 ? 'lg:border-l' : ''
                  } ${index % 2 === 1 ? 'sm:border-l' : ''}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#38d6f5]">
                        {track.role}
                      </span>
                      <span className="font-display text-[36px] font-semibold leading-none tracking-[-0.04em] text-white/[0.12]">
                        {track.code}
                      </span>
                    </div>
                    <h3 className="font-display mt-10 text-[26px] font-semibold leading-none tracking-[-0.025em] text-white">
                      {track.title}
                    </h3>
                    <p className="mt-4 text-[14px] leading-7 text-[#9aa5b8]">
                      {track.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

      </main>

      <footer
        id="contact"
        className="relative overflow-hidden border-t border-white/[0.08] pt-24 pb-10 md:pt-32"
        aria-labelledby="join-h"
      >
        <div
          className="closing-glow pointer-events-none absolute inset-x-0 top-0 h-[420px]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-10">
          <div className="max-w-3xl">
            <p className="font-mono-tech text-[11px] tracking-[0.22em] text-[#38d6f5]">
              04 / JOIN US
            </p>
            <h2
              id="join-h"
              className="font-display mt-4 text-[clamp(34px,5.2vw,68px)] font-bold leading-[1.06] tracking-[-0.035em] text-white"
            >
              학기 초,
              <br />
              함께 만들 사람을 찾습니다.
            </h2>
            <p className="mt-6 max-w-xl text-[16px] leading-8 text-[#a4b0c2]">
              게임 개발을 좋아하기만 하면 됩니다. 기획이든 코드든 그림이든
              홍보든, 한 학기 동안 같이 무언가 남기고 싶은 사람이면 환영해요.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={CONTACT_MAILTO}
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-7 text-[15px] font-semibold text-[#06070a] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#38d6f5]"
              >
                학기 초 모집 문의
                <span aria-hidden="true">↗</span>
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex h-12 items-center gap-2.5 rounded-full border border-white/[0.16] bg-white/[0.03] px-6 font-mono-tech text-[12px] text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:text-white"
              >
                <span>{copied ? '이메일 복사됨 ✓' : CONTACT_EMAIL}</span>
              </button>
            </div>
          </div>

          <div className="mt-20 border-t border-white/[0.08] pt-10">
            <p
              aria-hidden="true"
              className="font-display select-none text-[clamp(48px,13vw,180px)] font-bold leading-[0.86] tracking-[-0.055em] text-white/[0.06]"
            >
              IGEMOIM
            </p>

            <div className="mt-8 flex flex-col gap-4 border-t border-white/[0.08] pt-6 text-[12px] text-[#8b95a7] md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src="/icon-mark.webp"
                  alt=""
                  width={20}
                  height={20}
                  loading="lazy"
                  className="h-5 w-5 object-contain"
                />
                <span className="font-mono-tech text-[11px] tracking-[0.14em] text-white/60">
                  © {new Date().getFullYear()} IGEMOIM / KMU GAME DEV CLUB
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-6">
                <a
                  href={CONTACT_MAILTO}
                  className="font-mono-tech text-[11px] text-white/60 transition-colors hover:text-[#38d6f5]"
                >
                  {CONTACT_EMAIL}
                </a>
                <span>국민대학교 소프트웨어융합대학 게임개발 동아리</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
        </>
      )}
      </div>

      {conferenceView ? (
        <ConferenceModal
          initialView={conferenceView}
          onClose={() => setConferenceView(null)}
        />
      ) : null}

      {reviewOpen ? (
        <ReviewModal onClose={() => setReviewOpen(false)} />
      ) : null}

      {gameJamOpen ? (
        <GameJamModal
          onClose={closeGameJam}
          onOpenEndless={() => {
            closeGameJam()
            setGameDetail('endless')
          }}
        />
      ) : null}
    </div>
  )
}

function HistoryPage() {
  return (
    <main className="mx-auto min-h-[calc(100svh-4rem)] max-w-[1320px] px-5 pt-16 pb-24 md:px-10 md:pt-24">
      <a
        href="#top"
        className="inline-flex items-center font-display text-[22px] font-semibold tracking-[-0.02em] text-[#38d6f5] transition-colors hover:text-white"
      >
        ← 메인
      </a>
      <p className="font-mono-tech mt-10 text-[11px] tracking-[0.22em] text-[#38d6f5]">
        HISTORY
      </p>
      <h1 className="font-display mt-3 text-[clamp(36px,5vw,64px)] font-semibold leading-[1.05] tracking-[-0.03em] text-white">
        연혁
      </h1>
      <ol className="mt-14 max-w-3xl divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {terms.map((term) => (
          <li
            key={term.period}
            className="grid gap-2 py-7 sm:grid-cols-[220px_minmax(0,1fr)] sm:items-baseline sm:gap-10"
          >
            <p className="font-mono-tech text-[13px] tracking-[0.04em] text-[#38d6f5]">
              {term.period}
            </p>
            <div>
              <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-display text-[22px] font-semibold tracking-[-0.03em] text-white">
                  {term.generation}
                </span>
                {term.current ? (
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#38d6f5]">
                    NOW
                  </span>
                ) : null}
              </p>
              <p className="mt-1.5 text-[15px] text-[#8b95a7]">
                회장 {term.name}
                <span className="mx-2 text-white/25">·</span>
                {term.year}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </main>
  )
}

export default App
