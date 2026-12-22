import { useCallback, useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'

type Slot = { time: string; title: string; note: string; key?: boolean }

const timeline: { day: string; date: string; slots: Slot[] }[] = [
  {
    day: 'DAY 01',
    date: '12.18 FRI',
    slots: [
      {
        time: '18:00 – 18:30',
        title: '체크인',
        note: '참가 확인 및 석식(버거) 제공',
      },
      {
        time: '18:30 – 18:40',
        title: '오프닝',
        note: '행사 규칙, 제출 방식 및 현장 팀 합류 절차 안내',
      },
      {
        time: '18:40 – 19:00',
        title: '주제 공개',
        note: '공통 주제 발표 (개발 형식 자유)',
        key: true,
      },
      {
        time: '19:00 – 19:30',
        title: '기획자 스피치',
        note: '1인당 1분 내외 아이디어 발표',
      },
      {
        time: '19:30 – 20:00',
        title: '현장 팀 구성',
        note: '희망 팀 합류, 팀당 최대 3인 (사전 매칭 없음)',
      },
      { time: '20:00 –', title: '개발', note: '팀별 제작 · 야간 휴식 자율' },
    ],
  },
  {
    day: 'DAY 02',
    date: '12.19 SAT',
    slots: [
      { time: '02:00', title: '야식', note: '야식(피자) 제공' },
      {
        time: '09:00 – 09:30',
        title: '조식',
        note: '아침 식사(샌드위치) 제공',
      },
      {
        time: '09:30 – 11:00',
        title: '개발',
        note: '팀별 최종 제작 및 플레이테스트',
      },
      {
        time: '11:00 – 12:00',
        title: '제출',
        note: '실행 확인, 발표 자료 및 업로드 (12:00 마감 · 이후 수정 불가)',
        key: true,
      },
      {
        time: '12:00 – 14:00',
        title: '발표',
        note: '팀당 시연 포함 최대 10분',
      },
      {
        time: '14:00 – 14:30',
        title: '중식 · 심사 집계',
        note: '점심 식사 제공 및 심사위원 최종 집계',
      },
      {
        time: '14:30 – 15:00',
        title: '시상 · 폐회',
        note: '결과 발표, 시상 및 마무리',
        key: true,
      },
    ],
  },
]

const facts = [
  { label: 'TEAM', value: '3인 8팀', sub: '팀당 3인' },
  { label: 'TIME', value: '21시간', sub: '무박 2일' },
  { label: 'JUDGE', value: '양준규 대표님', sub: 'JQK Labs' },
]

const winners = [
  {
    place: '대상',
    title: 'ENDLESS',
    team: '이수연, 전희재, 배시현',
    summary:
      '로딩 바가 끝나지 않는 동안, 남은 퍼센트 안으로 들어가 미니게임을 이어 가는 게임입니다.',
    image: '/games/endless-cover.webp',
    alt: 'ENDLESS 엔딩 화면',
    githubUrl: 'https://github.com/26IgemoimJAM/endless',
    youtubeUrl: 'https://youtu.be/xBQ9yzLiGoY?si=oJZTsln1vL9xbYYV',
    playUrl: 'https://endless-igemoim.vercel.app/',
    opensProject: true,
  },
  {
    place: '최우수상',
    title: 'Fly me to the singularity',
    team: '정희섭, 문휘주, 이승주',
    summary:
      '무너진 특이점 에너지 수확 시설에서, 블랙홀로 뛰어들어 그 힘으로 솟아오르며 탈출하는 게임입니다.',
    image: '/games/fly-cover.webp',
    alt: 'Fly me to the singularity 플레이 화면. 궤도 밖에서 중력건으로 발판을 당기는 장면',
    githubUrl: 'https://github.com/papa0601/gamejam',
    playUrl: 'https://tina445.itch.io/fly-me-from-the-singularity',
    videos: [{ label: '시연', src: '/games/videos/fly.mp4' }],
  },
] as const

const submissions = [
  {
    title: '나의하루',
    members: '김치우, 조현우, 최우찬',
    summary: '캠퍼스에서 하루를 보내는 동안, 제한 시간 안에 세 구간을 통과합니다.',
    image: '/games/day-cover.webp',
    alt: '나의하루 등교 스테이지 화면. 길음역 앞에서 버스를 기다리는 캐릭터',
    githubUrl: 'https://github.com/d00sa/GameJam',
    videos: [
      { label: '01 등교', src: '/games/videos/day-1.mp4' },
      { label: '02 비상쟁취', src: '/games/videos/day-2.mp4' },
      { label: '03 교수님 면담', src: '/games/videos/day-3.mp4' },
    ],
  },
  {
    title: '인간실격',
    members: '경규찬, 권우석, 김혜민',
    summary: '사람을 받지 않는 시설의 비인간 개체 출입 심사를 통과하는 1인칭 게임입니다.',
    image: '/games/human-cover.webp',
    alt: '인간실격 메인 화면. I am Not Human 타이틀이 보이는 시설 입구',
    githubUrl: 'https://github.com/a1paka12/Gamejam',
    videos: [{ label: '시연', src: '/games/videos/human.mp4' }],
  },
  {
    title: 'Wake up Aizathoth',
    members: '최승한, 송윤지, 안제하',
    summary: '네 개의 악기와 법칙으로, 퍼즐을 풀 때마다 음악이 하나씩 멈추는 2D 서사 퍼즐입니다.',
    image: '/games/aizathoth-cover.webp',
    alt: 'Wake up Aizathoth 메인 화면. START 메뉴가 있는 타이틀',
    githubUrl: 'https://github.com/studysnack/wake_up_aizathoth',
    videos: [{ label: '시연', src: '/games/videos/aizathoth.mp4' }],
  },
  {
    title: 'NOA',
    members: '박지은, 고동현, 조인준',
    summary: '사라진 AI NOA의 진실을, 탐색과 증거 수집과 추리로 따라가는 2D 어드벤처입니다.',
    image: '/games/noa-cover.webp',
    alt: 'NOA 메인 화면. START와 QUIT 버튼이 있는 타이틀',
    githubUrl: 'https://github.com/donghyun2-git/Noah',
    youtubeUrl: 'https://youtu.be/WTDW4K8umUA?si=xbWlXWdmvaQKyrqV',
  },
  {
    title: '더블 싱귤러리티',
    members: '김도건, 성도윤, 송윤아',
    summary: '관찰을 시작하며 이야기를 따라가는 팀 이중특이점의 출품작입니다. 브라우저에서 바로 플레이할 수 있습니다.',
    image: '/games/singularity-cover.webp',
    alt: '더블 싱귤래리티 메인 화면. 관찰 시작 메뉴가 있는 타이틀',
    githubUrl: 'https://github.com/AmenoRica/games/tree/main/docs/singularity',
    playUrl: 'https://douketouka.itch.io/singularity',
  },
  {
    title: '회오리 털 복복',
    members: '조현호, 조은진, 최진서',
    summary: '고양이 털을 빗겨, 뒤틀린 장난감 가게를 아침 전에 되돌리는 비주얼 노벨입니다.',
    image: '/games/whirl-cover.webp',
    alt: '회오리 털 복복 메인 화면. 처음부터 메뉴와 고양이 캐릭터',
    githubUrl: 'https://github.com/chohyeonho/2026-jam',
    playUrl: 'https://chohyeonho.itch.io/cyclone-bokbok',
  },
] as const

const stills = [
  {
    src: '/gamejam-2026-still-reveal.webp',
    alt: '주제 공개 때 참가자들이 스크린의 특이점을 보고 있는 모습',
    width: 1350,
    height: 1800,
    aspect: 'aspect-[3/2]',
  },
  {
    src: '/gamejam-2026-still-work.webp',
    alt: '자율주행스튜디오에서 팀별로 게임을 만들고 있는 모습',
    width: 1800,
    height: 1350,
    aspect: 'aspect-[3/2]',
  },
  {
    src: '/gamejam-2026-still-present-1.webp',
    alt: '게임잼 스크린 앞에서 발표하는 세 참가자',
    width: 1600,
    height: 1200,
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/gamejam-2026-still-present-2.webp',
    alt: '게임잼 스크린 앞에 선 세 참가자',
    width: 1600,
    height: 1200,
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/gamejam-2026-still-demo-1.webp',
    alt: '픽셀 아트 게임을 스크린에 띄워 시연하는 발표 현장',
    width: 1600,
    height: 1200,
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/gamejam-2026-still-demo-2.webp',
    alt: '참가자들이 3D 게임 시연을 보고 있는 발표 현장',
    width: 1600,
    height: 1200,
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/gamejam-2026-still-demo-3.webp',
    alt: '참가자들이 퍼즐 게임 시연을 보고 있는 발표 현장',
    width: 1600,
    height: 1200,
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/gamejam-2026-still-demo-4.webp',
    alt: '참가자들이 캐릭터 게임 시연을 보고 있는 발표 현장',
    width: 1600,
    height: 1200,
    aspect: 'aspect-[4/3]',
  },
] as const

const ghostBtn =
  'inline-flex h-9 items-center gap-1.5 rounded-full border border-white/[0.18] bg-white/[0.05] px-3.5 text-[12px] font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] transition-colors hover:border-white/40 hover:bg-white/[0.12]'

const solidBtn =
  'inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-3.5 text-[12px] font-semibold text-[#06070a] transition-colors hover:bg-[#ccff00]'

function JamLink({
  href,
  label,
  tone = 'ghost',
}: {
  href: string
  label: string
  tone?: 'ghost' | 'solid'
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={(event) => event.stopPropagation()}
      className={tone === 'solid' ? solidBtn : ghostBtn}
    >
      {label}
      <span aria-hidden="true">↗</span>
    </a>
  )
}

function JamVideoButton({
  onClick,
  tone = 'solid',
}: {
  onClick: () => void
  tone?: 'ghost' | 'solid'
}) {
  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation()
        onClick()
      }}
      className={tone === 'solid' ? solidBtn : ghostBtn}
    >
      영상
    </button>
  )
}

export function GameJamModal({
  onClose,
  onOpenEndless,
}: {
  onClose: () => void
  onOpenEndless?: () => void
}) {
  const titleId = useId()
  const videoTitleId = useId()
  const [leaving, setLeaving] = useState(false)
  const [video, setVideo] = useState<{
    title: string
    clips: readonly { label: string; src: string }[]
  } | null>(null)
  const [clipIndex, setClipIndex] = useState(0)
  const [videoLeaving, setVideoLeaving] = useState(false)

  const requestClose = useCallback(() => {
    if (leaving) return
    setLeaving(true)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.setTimeout(onClose, reduce ? 0 : 180)
  }, [leaving, onClose])

  const openVideo = (
    title: string,
    clips: readonly { label: string; src: string }[],
  ) => {
    setClipIndex(0)
    setVideoLeaving(false)
    setVideo({ title, clips })
  }

  const requestVideoClose = useCallback(() => {
    if (!video || videoLeaving) return
    setVideoLeaving(true)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.setTimeout(() => {
      setVideo(null)
      setVideoLeaving(false)
    }, reduce ? 0 : 120)
  }, [video, videoLeaving])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (video) {
        requestVideoClose()
        return
      }
      requestClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [requestClose, requestVideoClose, video])

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
      role="presentation"
    >
      <button
        type="button"
        aria-label="게임잼 창 닫기"
        onClick={requestClose}
        className={`absolute inset-0 bg-[#040508]/80 backdrop-blur-md ${leaving ? 'modal-veil-out' : 'modal-veil-in'}`}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative z-10 flex max-h-[min(88svh,860px)] w-full max-w-[1080px] flex-col overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0a0c12] shadow-[0_32px_90px_-20px_rgb(0_0_0/0.85)] ${leaving ? 'modal-panel-out' : 'modal-panel-in'}`}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-white/[0.08] px-5 py-4 md:px-7">
          <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#ccff00]">
            GAME JAM ’26
          </p>
          <button
            type="button"
            onClick={requestClose}
            className="inline-flex min-h-[36px] items-center rounded-full border border-white/[0.1] px-3.5 font-mono-tech text-[11px] tracking-[0.12em] text-white/70 transition-colors hover:border-white/30 hover:text-white"
          >
            CLOSE
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
          <div className="p-5 md:p-8">
            <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_200px] md:items-start">
              <div>
                <h3
                  id={titleId}
                  className="font-display text-[34px] font-semibold leading-none tracking-[-0.03em] text-white md:text-[44px]"
                >
                  이게모임 게임잼'26
                </h3>
                <p className="mt-3 font-mono-tech text-[11px] text-[#8b95a7]">
                  2026. 12. 18.(금) 18:00 – 12. 19.(토) 15:00 · 국민대학교
                  미래관 자율주행스튜디오
                </p>
                <div className="mt-5 max-w-2xl space-y-3 text-[15px] leading-7 text-[#9aa5b8]">
                  <p>
                    같은 주제로 현장에서 팀을 꾸리고, 무박 2일 동안 직접
                    플레이할 수 있는 게임을 완성하는 이게모임 게임잼입니다.
                    2026년 주제는 "특이점"이었습니다.
                  </p>
                  <p>
                    12월 18일 저녁 체크인 뒤 주제가 공개되었고, 기획자 스피치와
                    현장 팀 구성으로 3인 8팀, 모두 24명이 모였습니다. 개발은
                    밤을 넘겨 이어졌고, 다음 날 정오에 제출한 뒤 팀마다 시연과
                    발표를 진행했습니다.
                  </p>
                  <p>
                    심사는 JQK Labs 양준규 대표님이 맡았습니다. 대상은 끝나지
                    않는 로딩 바를 무대로 한 ENDLESS, 최우수상은 블랙홀 시설을
                    탈출하는 Fly me to the singularity입니다. 아래에는 수상작과
                    함께 출품된 나머지 팀의 작업을 모아 두었습니다.
                  </p>
                </div>
              </div>
              <img
                src="/gamejam-poster-2026.webp"
                alt="이게모임 게임잼'26 포스터"
                width={1080}
                height={1527}
                className="hidden w-full rounded-xl border border-white/[0.1] md:block"
              />
            </div>

            <p className="font-mono-tech mt-10 text-[11px] tracking-[0.18em] text-[#ccff00]">
              MATERIALS
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <a
                href="/gamejam-2026-opening.pdf"
                target="_blank"
                rel="noreferrer"
                className="group overflow-hidden rounded-xl border border-white/[0.1] bg-white/[0.02] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ccff00]/50 hover:shadow-[0_18px_40px_-24px_rgb(204_255_0/0.35)]"
              >
                <img
                  src="/gamejam-2026-opening.webp"
                  alt="이게모임 게임잼'26 오프닝 자료 첫 장"
                  width={1920}
                  height={1080}
                  className="aspect-video w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="flex items-end justify-between gap-3 p-4">
                  <div>
                    <p className="text-[15px] font-semibold text-white">
                      오프닝 자료
                    </p>
                    <p className="mt-1 text-[13px] leading-5 text-[#8b95a7]">
                      현장 안내와 제출 QR이 담긴 PDF
                    </p>
                  </div>
                  <span className={solidBtn}>
                    PDF
                    <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </a>
              <button
                type="button"
                onClick={() =>
                  openVideo('주제 공개', [
                    {
                      label: '주제 공개',
                      src: '/games/videos/singularity-reveal.mp4',
                    },
                  ])
                }
                className="group overflow-hidden rounded-xl border border-white/[0.1] bg-white/[0.02] text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ccff00]/50 hover:shadow-[0_18px_40px_-24px_rgb(204_255_0/0.35)]"
              >
                <img
                  src="/games/singularity-reveal.webp"
                  alt="주제 공개 영상 썸네일. 블랙홀과 특이점 타이틀"
                  width={1280}
                  height={720}
                  className="aspect-video w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="flex items-end justify-between gap-3 p-4">
                  <div>
                    <p className="text-[15px] font-semibold text-white">
                      주제 공개
                    </p>
                    <p className="mt-1 text-[13px] leading-5 text-[#8b95a7]">
                      현장에서 상영한 특이점 트레일러
                    </p>
                  </div>
                  <span className={solidBtn}>영상</span>
                </div>
              </button>
            </div>

            <p className="font-mono-tech mt-10 text-[11px] tracking-[0.18em] text-[#ccff00]">
              RESULTS
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {winners.map((winner) => {
                const opensProject =
                  'opensProject' in winner && Boolean(onOpenEndless)
                return (
                  <article
                    key={winner.title}
                    className={`group relative overflow-hidden rounded-xl border border-[#ccff00]/35 bg-white/[0.02] ${
                      opensProject
                        ? 'cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ccff00]/60 hover:shadow-[0_18px_40px_-24px_rgb(204_255_0/0.35)]'
                        : ''
                    }`}
                  >
                    {opensProject ? (
                      <button
                        type="button"
                        onClick={onOpenEndless}
                        aria-label="ENDLESS 프로젝트 상세 보기"
                        className="absolute inset-0 z-0 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ccff00]"
                      />
                    ) : null}
                    <img
                      src={winner.image}
                      alt={winner.alt}
                      width={1280}
                      height={720}
                      className={`relative z-10 aspect-[16/9] w-full object-cover pointer-events-none ${
                        opensProject
                          ? 'transition-transform duration-500 ease-out group-hover:scale-[1.03]'
                          : ''
                      }`}
                    />
                    <div
                      className={`relative z-10 p-4 md:p-5 ${opensProject ? 'pointer-events-none' : ''}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="font-display min-w-0 text-[22px] font-semibold tracking-[-0.02em] text-white">
                          {winner.title}
                        </h4>
                        <span className="mt-0.5 inline-flex shrink-0 items-center rounded-full bg-[#ccff00] px-2.5 py-1 text-[12px] font-semibold tracking-[-0.01em] text-[#06070a]">
                          {winner.place}
                        </span>
                      </div>
                      <p className="mt-1 font-mono-tech text-[11px] text-[#8b95a7]">
                        {winner.team}
                      </p>
                      <p className="mt-3 text-[14px] leading-6 text-[#9aa5b8]">
                        {winner.summary}
                      </p>
                      <div className="pointer-events-auto mt-4 flex flex-wrap gap-2">
                        {'playUrl' in winner ? (
                          <JamLink
                            href={winner.playUrl}
                            label="플레이"
                            tone="solid"
                          />
                        ) : null}
                        {'videos' in winner ? (
                          <JamVideoButton
                            onClick={() => openVideo(winner.title, winner.videos)}
                          />
                        ) : null}
                        {'youtubeUrl' in winner ? (
                          <JamLink
                            href={winner.youtubeUrl}
                            label="YouTube"
                            tone="solid"
                          />
                        ) : null}
                        <JamLink href={winner.githubUrl} label="GitHub" />
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            <ul className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {submissions.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col overflow-hidden rounded-xl border border-white/[0.1] bg-white/[0.02]"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={1280}
                    height={720}
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-[15px] font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 font-mono-tech text-[11px] text-[#8b95a7]">
                      {item.members}
                    </p>
                    <p className="mt-2 flex-1 text-[13px] leading-5 text-[#8b95a7]">
                      {item.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {'playUrl' in item ? (
                        <JamLink
                          href={item.playUrl}
                          label="플레이"
                          tone="solid"
                        />
                      ) : null}
                      {'videos' in item ? (
                        <JamVideoButton
                          onClick={() => openVideo(item.title, item.videos)}
                        />
                      ) : null}
                      {'youtubeUrl' in item ? (
                        <JamLink
                          href={item.youtubeUrl}
                          label="YouTube"
                          tone="solid"
                        />
                      ) : null}
                      <JamLink href={item.githubUrl} label="GitHub" />
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <p className="font-mono-tech mt-12 text-[11px] tracking-[0.18em] text-[#ccff00]">
              TIMELINE
            </p>
            <dl className="mt-4 grid gap-3 sm:grid-cols-3">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-white/[0.09] bg-white/[0.03] px-4 py-3"
                >
                  <dt className="font-mono-tech text-[10px] tracking-[0.16em] text-[#ccff00]">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-[16px] font-semibold text-white">
                    {fact.value}
                  </dd>
                  <dd className="text-[13px] text-[#8b95a7]">{fact.sub}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-10">
              {timeline.map((day) => (
                <section key={day.day} aria-label={`${day.day} ${day.date}`}>
                  <p className="flex items-baseline gap-3">
                    <span className="font-display text-[20px] font-semibold tracking-[-0.02em] text-white">
                      {day.day}
                    </span>
                    <span className="font-mono-tech text-[11px] text-[#8b95a7]">
                      {day.date}
                    </span>
                  </p>
                  <ol className="mt-3 divide-y divide-white/[0.07] border-y border-white/[0.1]">
                    {day.slots.map((slot) => (
                      <li
                        key={slot.time}
                        className="grid grid-cols-[104px_minmax(0,1fr)] gap-x-4 py-3.5"
                      >
                        <span
                          className={`font-mono-tech pt-0.5 text-[11px] ${slot.key ? 'text-[#ccff00]' : 'text-[#8b95a7]'}`}
                        >
                          {slot.time}
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`text-[15px] font-semibold leading-6 ${slot.key ? 'text-[#ccff00]' : 'text-white'}`}
                          >
                            {slot.title}
                          </p>
                          <p className="mt-0.5 text-[13px] leading-5 text-[#8b95a7]">
                            {slot.note}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              ))}
            </div>

            <div className="mt-12 grid gap-3 sm:grid-cols-2">
              {stills.map((still) => (
                <img
                  key={still.src}
                  src={still.src}
                  alt={still.alt}
                  width={still.width}
                  height={still.height}
                  loading="lazy"
                  className={`${still.aspect} w-full rounded-xl border border-white/[0.1] object-cover`}
                />
              ))}
            </div>
          </div>
        </div>

        {video ? (
          <div
            className={`absolute inset-0 z-20 flex items-center justify-center bg-[#040508]/80 p-4 backdrop-blur-sm ${videoLeaving ? 'video-veil-out' : 'video-veil-in'}`}
          >
            <button
              type="button"
              aria-label="영상 닫기"
              onClick={requestVideoClose}
              className="absolute inset-0"
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby={videoTitleId}
              className={`relative z-10 w-full max-w-[860px] overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0a0c12] shadow-[0_32px_90px_-20px_rgb(0_0_0/0.85)] ${videoLeaving ? 'video-panel-out' : 'video-panel-in'}`}
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
                <div>
                  <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#ccff00]">
                    PLAYBACK
                  </p>
                  <h4
                    id={videoTitleId}
                    className="mt-1 text-[16px] font-semibold text-white"
                  >
                    {video.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={requestVideoClose}
                  className="inline-flex min-h-[36px] items-center rounded-full border border-white/[0.1] px-3.5 font-mono-tech text-[11px] tracking-[0.12em] text-white/70 transition-colors hover:border-white/30 hover:text-white"
                >
                  CLOSE
                </button>
              </div>
              {video.clips.length > 1 ? (
                <div className="flex flex-wrap gap-2 border-b border-white/[0.08] px-5 py-3">
                  {video.clips.map((clip, index) => (
                    <button
                      key={clip.src}
                      type="button"
                      onClick={() => setClipIndex(index)}
                      className={`inline-flex h-8 items-center rounded-full px-3 text-[12px] font-medium transition-colors ${
                        index === clipIndex
                          ? 'bg-white text-[#06070a]'
                          : 'border border-white/[0.16] bg-white/[0.04] text-white hover:border-white/40'
                      }`}
                    >
                      {clip.label}
                    </button>
                  ))}
                </div>
              ) : null}
              <video
                key={video.clips[clipIndex]?.src}
                src={video.clips[clipIndex]?.src}
                controls
                autoPlay
                playsInline
                className="aspect-video w-full bg-black"
              >
                이 브라우저는 영상 재생을 지원하지 않습니다.
              </video>
            </div>
          </div>
        ) : null}
      </div>
    </div>,
    document.body,
  )
}
