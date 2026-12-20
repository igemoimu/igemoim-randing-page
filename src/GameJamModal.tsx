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
    place: '1등',
    title: 'ENDLESS',
    team: '이수연, 전희재, 배시현',
    summary:
      '로딩 바가 끝나지 않는 동안, 남은 퍼센트 안으로 들어가 미니게임을 이어 가는 게임입니다.',
    image: '/games/endless-cover.webp',
    alt: 'ENDLESS 엔딩 화면',
    githubUrl: 'https://github.com/26IgemoimJAM/endless',
    youtubeUrl: 'https://youtu.be/xBQ9yzLiGoY?si=oJZTsln1vL9xbYYV',
  },
  {
    place: '2등',
    title: 'Fly me to the singularity',
    team: '정희섭, 문휘주, 이승주',
    summary:
      '무너진 특이점 에너지 수확 시설에서, 블랙홀로 뛰어들어 그 힘으로 솟아오르며 탈출하는 게임입니다.',
    image: '/games/fly-cover.webp',
    alt: 'Fly me to the singularity 플레이 화면. 조각 합치기 안내',
    githubUrl: 'https://github.com/papa0601/gamejam',
  },
] as const

const submissions = [
  {
    title: 'ENDLESS',
    members: '이수연, 전희재, 배시현',
    summary: '끝나지 않는 로딩 바 안으로 들어가 미니게임을 이어 갑니다.',
    githubUrl: 'https://github.com/26IgemoimJAM/endless',
    youtubeUrl: 'https://youtu.be/xBQ9yzLiGoY?si=oJZTsln1vL9xbYYV',
  },
  {
    title: 'Fly me to the singularity',
    members: '정희섭, 문휘주, 이승주',
    summary: '점프, 펜로즈 과정, 중력건으로 블랙홀 시설을 빠져나갑니다.',
    githubUrl: 'https://github.com/papa0601/gamejam',
  },
  {
    title: '나의하루',
    members: '김치우, 조현우, 최우찬',
    summary: '캠퍼스에서 하루를 보내는 동안, 제한 시간 안에 세 구간을 통과합니다.',
    githubUrl: 'https://github.com/d00sa/GameJam',
  },
  {
    title: '인간실격',
    members: '규찬, 권우석, 혜민',
    summary: '사람을 받지 않는 시설의 비인간 개체 출입 심사를 통과하는 1인칭 게임입니다.',
    githubUrl: 'https://github.com/a1paka12/Gamejam',
  },
  {
    title: 'Wake up Aizathoth',
    members: '최승한, 송윤지, 안제하',
    summary: '네 개의 악기와 법칙으로, 퍼즐을 풀 때마다 음악이 하나씩 멈추는 2D 서사 퍼즐입니다.',
    githubUrl: 'https://github.com/studysnack/wake_up_aizathoth',
  },
  {
    title: 'NOA',
    members: '박지은, 고동현, 조인준',
    summary: '사라진 AI NOA의 진실을, 탐색과 증거 수집과 추리로 따라가는 2D 어드벤처입니다.',
    githubUrl: 'https://github.com/donghyun2-git/Noah',
  },
  {
    title: '더블 싱귤러리티',
    members: '김도건, 성도윤, 송윤아',
    summary: '팀 이중특이점의 출품작입니다. 브라우저에서 바로 플레이할 수 있습니다.',
    githubUrl: 'https://github.com/AmenoRica/games/tree/main/docs/singularity',
    playUrl: 'https://games.ameno.cc/singularity',
  },
  {
    title: '회오리 털 복복',
    members: '조현호, 조은진, 최진서',
    summary: '고양이 털을 빗겨, 뒤틀린 장난감 가게를 아침 전에 되돌리는 비주얼 노벨입니다.',
    githubUrl: 'https://github.com/chohyeonho/2026-jam',
  },
] as const

export function GameJamModal({ onClose }: { onClose: () => void }) {
  const titleId = useId()
  const [leaving, setLeaving] = useState(false)

  const requestClose = useCallback(() => {
    if (leaving) return
    setLeaving(true)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.setTimeout(onClose, reduce ? 0 : 180)
  }, [leaving, onClose])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') requestClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [requestClose])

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
        className={`relative z-10 flex max-h-[min(88svh,860px)] w-full max-w-[980px] flex-col overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0a0c12] shadow-[0_32px_90px_-20px_rgb(0_0_0/0.85)] ${leaving ? 'modal-panel-out' : 'modal-panel-in'}`}
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4 md:px-7">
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

        <div className="overflow-y-auto overflow-x-hidden">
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
                <p className="mt-5 max-w-2xl text-[15px] leading-7 text-[#9aa5b8]">
                  같은 주제로 현장에서 팀을 꾸리고, 무박 2일 동안 직접 플레이할
                  수 있는 게임을 완성합니다.
                  <br />
                  "특이점"이라는 주제로 개최되었습니다.
                </p>
              </div>
              <img
                src="/gamejam-poster-2026.webp"
                alt="이게모임 게임잼'26 포스터"
                width={1080}
                height={1527}
                className="hidden w-full rounded-xl border border-white/[0.1] md:block"
              />
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <img
                src="/gamejam-2026-still-reveal.webp"
                alt="주제 공개 때 참가자들이 스크린의 특이점을 보고 있는 모습"
                width={1350}
                height={1800}
                className="aspect-[3/2] w-full rounded-xl border border-white/[0.1] object-cover"
              />
              <img
                src="/gamejam-2026-still-work.webp"
                alt="자율주행스튜디오에서 팀별로 게임을 만들고 있는 모습"
                width={1800}
                height={1350}
                className="aspect-[3/2] w-full rounded-xl border border-white/[0.1] object-cover"
              />
            </div>

            <dl className="mt-8 grid gap-3 sm:grid-cols-3">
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

            <p className="font-mono-tech mt-10 text-[11px] tracking-[0.18em] text-[#ccff00]">
              TIMELINE
            </p>
            <div className="mt-4 grid gap-8 lg:grid-cols-2 lg:gap-10">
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

            <p className="font-mono-tech mt-12 text-[11px] tracking-[0.18em] text-[#ccff00]">
              RESULTS
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {winners.map((winner) => (
                <article
                  key={winner.title}
                  className="overflow-hidden rounded-xl border border-white/[0.1] bg-white/[0.02]"
                >
                  <img
                    src={winner.image}
                    alt={winner.alt}
                    width={1280}
                    height={720}
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <div className="p-4 md:p-5">
                    <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[#ccff00]">
                      {winner.place}
                    </p>
                    <h4 className="font-display mt-1.5 text-[22px] font-semibold tracking-[-0.02em] text-white">
                      {winner.title}
                    </h4>
                    <p className="mt-1 font-mono-tech text-[11px] text-[#8b95a7]">
                      {winner.team}
                    </p>
                    <p className="mt-3 text-[14px] leading-6 text-[#9aa5b8]">
                      {winner.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 font-mono-tech text-[11px]">
                      <a
                        href={winner.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-white/70 transition-colors hover:text-white"
                      >
                        GitHub ↗
                      </a>
                      {'youtubeUrl' in winner ? (
                        <a
                          href={winner.youtubeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#ccff00] transition-colors hover:text-white"
                        >
                          YouTube ↗
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="font-mono-tech mt-12 text-[11px] tracking-[0.18em] text-[#ccff00]">
              SUBMISSIONS
            </p>
            <ul className="mt-4 divide-y divide-white/[0.07] border-y border-white/[0.1]">
              {submissions.map((item) => (
                <li
                  key={item.title}
                  className="grid gap-3 py-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center"
                >
                  <div className="min-w-0">
                    <p className="text-[15px] font-semibold text-white">
                      {item.title}
                      <span className="ml-2 font-mono-tech text-[11px] font-normal text-[#8b95a7]">
                        {item.members}
                      </span>
                    </p>
                    <p className="mt-1 text-[13px] leading-5 text-[#8b95a7]">
                      {item.summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono-tech text-[11px]">
                    {'playUrl' in item ? (
                      <a
                        href={item.playUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#ccff00] transition-colors hover:text-white"
                      >
                        플레이 ↗
                      </a>
                    ) : null}
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-white/70 transition-colors hover:text-white"
                    >
                      GitHub ↗
                    </a>
                    {'youtubeUrl' in item ? (
                      <a
                        href={item.youtubeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#ccff00] transition-colors hover:text-white"
                      >
                        YouTube ↗
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
