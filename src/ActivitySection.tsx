import { useState } from 'react'
import type { ConferenceView } from './ConferenceModal'

const activities = [
  {
    id: 'activity-gamejam',
    code: '01',
    title: 'GAME JAM',
    subtitle: '무박 2일 집중 게임 제작',
    desc: '국민대학교 미래관 자율주행스튜디오에서 같은 주제로 현장에서 팀을 꾸려 플레이할 수 있는 게임을 완성합니다.',
    when: '12.18–12.19',
  },
  {
    id: 'activity-conference',
    code: '02',
    title: 'CONFERENCE',
    subtitle: '정기 밋업 · 발표 · 네트워킹',
    desc: '부원 발표와 데모 시연, 자유 네트워킹으로 개발 경험과 실무 이야기를 나눕니다.',
    when: 'EVERY LAST WEDNESDAY',
  },
  {
    id: 'activity-review',
    code: '03',
    title: 'REVIEW',
    subtitle: '정기 모임 · 발표 · 빌드 피드백',
    desc: '매주 수요일 모여 진행 중인 빌드와 기획을 공유하고, 게임 개발에 관한 발표와 피드백을 나눕니다.',
    when: 'EVERY WEDNESDAY',
  },
] as const

const editions = {
  gamejam: {
    tag: 'GAME JAM ’26 · 12.18–19',
    tabLabel: 'GAME JAM',
    label: "이게모임 게임잼'26",
    date: '2026. 12. 18.(금) – 19.(토) · 무박 2일',
    place: '미래관 자율주행스튜디오 · 신청 마감',
    poster: '/gamejam-poster-2026.webp',
    width: 1080,
    height: 1527,
    alt: "이게모임 게임잼'26 포스터, 12월 18일부터 19일, 국민대학교 미래관 자율주행스튜디오",
    accent: 'volt' as const,
  },
  vol2: {
    tag: 'VOL.02 · ARCHIVE',
    tabLabel: 'VOL.02',
    label: '제2회 밋업',
    date: '2026. 11. 25. (수) 18:00–20:00',
    place: '미래관 611호 · 발표 4건 완료',
    poster: '/meetup-poster-vol2.jpg',
    width: 1080,
    height: 1527,
    alt: '제2회 이게모임 밋업 포스터, 11월 25일 수요일 18시부터 20시, 국민대학교 미래관 611호',
    accent: 'cyan' as const,
  },
  vol1: {
    tag: 'VOL.01 · ARCHIVE',
    tabLabel: 'VOL.01',
    label: '1회 밋업',
    date: '2026. 9. 30. (수) 18:00–20:00',
    place: '발표 5건 · 29명 참여 완료',
    poster: '/meetup-poster.png?v=2',
    width: 724,
    height: 1024,
    alt: '1회 이게모임 밋업 포스터, 9월 30일 수요일 18시부터 20시, 국민대학교 미래관 611호',
    accent: 'cyan' as const,
  },
} as const

type EditionKey = keyof typeof editions

type ActivitySectionProps = {
  onOpenConference: (view: ConferenceView) => void
  onOpenReview: () => void
  onOpenGameJam: () => void
}

export function ActivitySection({
  onOpenConference,
  onOpenReview,
  onOpenGameJam,
}: ActivitySectionProps) {
  return (
    <section
      id="activity"
      className="relative border-t border-white/[0.08] py-24 md:py-32"
      aria-labelledby="activity-h"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div>
          <p className="font-mono-tech text-[11px] tracking-[0.22em] text-[#38d6f5]">
            01 / ACTIVITY
          </p>
          <h2
            id="activity-h"
            className="font-display mt-3 text-[clamp(30px,4vw,52px)] font-semibold leading-[1.08] tracking-[-0.03em] text-white"
          >
            행사
          </h2>
        </div>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {activities.map((item) => (
              <li key={item.id} id={item.id}>
                <button
                  type="button"
                  onClick={() =>
                    item.id === 'activity-gamejam'
                      ? onOpenGameJam()
                      : item.id === 'activity-review'
                        ? onOpenReview()
                        : onOpenConference('overview')
                  }
                  className={`group flex w-full flex-col gap-4 py-8 text-left transition-colors duration-200 md:px-4 ${
                    item.id === 'activity-gamejam'
                      ? 'hover:bg-[#ccff00]/[0.04]'
                      : 'hover:bg-white/[0.025]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono-tech text-[11px] ${
                          item.id === 'activity-gamejam'
                            ? 'text-[#ccff00]'
                            : 'text-[#38d6f5]'
                        }`}
                      >
                        {item.code}
                      </span>
                      <span
                        className={`font-display text-[clamp(24px,2.4vw,34px)] font-semibold tracking-[-0.025em] text-white transition-colors ${
                          item.id === 'activity-gamejam'
                            ? 'group-hover:text-[#ccff00]'
                            : 'group-hover:text-[#38d6f5]'
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-2 border-b pb-1 font-mono-tech text-[11px] tracking-[0.06em] transition-colors group-hover:border-white group-hover:text-white ${
                        item.id === 'activity-gamejam'
                          ? 'border-[#ccff00]/45 text-[#ccff00]'
                          : 'border-[#38d6f5]/45 text-[#38d6f5]'
                      }`}
                    >
                      {item.when}
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
                    </span>
                  </div>
                  <div className="pl-0 md:pl-9">
                    <p className="text-[14px] font-medium text-white/85">
                      {item.subtitle}
                    </p>
                    <p className="mt-1.5 max-w-lg text-[15px] leading-7 text-[#8b95a7]">
                      {item.desc}
                    </p>
                  </div>
                </button>
              </li>
            ))}
          </ul>

          <PosterRotator
            onOpen={(key) =>
              key === 'gamejam' ? onOpenGameJam() : onOpenConference(key)
            }
          />
        </div>
      </div>
    </section>
  )
}

const ORDER = ['gamejam', 'vol2', 'vol1'] as const
const INTERVAL_MS = 6000

function PosterRotator({ onOpen }: { onOpen: (key: EditionKey) => void }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const key = ORDER[index]
  const active = editions[key]
  const isVolt = active.accent === 'volt'
  const accentText = isVolt ? 'text-[#ccff00]' : 'text-[#38d6f5]'

  const next = () => setIndex((i) => (i + 1) % ORDER.length)

  return (
    <div
      id="activity-poster"
      className="flex flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span
          key={key}
          className={`poster-meta-in font-mono-tech text-[11px] tracking-[0.14em] ${accentText}`}
        >
          {active.tag}
        </span>
        <div
          className="inline-flex rounded-full border border-white/[0.1] bg-white/[0.03] p-1"
          role="tablist"
          aria-label="행사 포스터 선택"
        >
          {ORDER.map((k, i) => {
            const isCurrent = i === index
            return (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => setIndex(i)}
                className={`rounded-full px-3 py-1 font-mono-tech text-[11px] transition-colors duration-300 ${
                  isCurrent
                    ? k === 'gamejam'
                      ? 'bg-[#ccff00] font-semibold text-[#06070a]'
                      : 'bg-white text-[#06070a]'
                    : 'text-[#8b95a7] hover:text-white'
                }`}
              >
                {editions[k].tabLabel}
              </button>
            )
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onOpen(key)}
        aria-label={`${active.label} 상세 보기`}
        className={`group relative mx-auto w-full max-w-[360px] overflow-hidden rounded-2xl border border-white/[0.12] bg-[#090c14] text-left transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 lg:mx-0 lg:ml-auto ${
          isVolt
            ? 'hover:border-[#ccff00]/50 hover:shadow-[0_24px_60px_-20px_rgb(204_255_0/0.22)]'
            : 'hover:border-[#38d6f5]/50 hover:shadow-[0_24px_60px_-20px_rgb(56_214_245/0.25)]'
        }`}
      >
        <div className="grid overflow-hidden [&>img]:col-start-1 [&>img]:row-start-1">
          {ORDER.map((k, i) => {
            const e = editions[k]
            const shown = i === index
            return (
              <img
                key={k}
                src={e.poster}
                alt={shown ? e.alt : ''}
                aria-hidden={!shown}
                width={e.width}
                height={e.height}
                loading={i === 0 ? 'eager' : 'lazy'}
                className={`block aspect-[1080/1527] h-auto w-full object-cover transition-[opacity,transform,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  shown
                    ? 'scale-100 opacity-100 blur-0 group-hover:scale-[1.025]'
                    : 'pointer-events-none scale-[1.06] opacity-0 blur-[6px]'
                }`}
              />
            )
          })}
        </div>
        <div className="relative flex items-center justify-between gap-4 border-t border-white/[0.08] bg-[#0b0e16] px-5 py-4">
          <div key={key} className="poster-meta-in min-w-0">
            <p className={`font-mono-tech text-[11px] ${accentText}`}>
              {active.date}
            </p>
            <p className="mt-0.5 truncate text-[14px] text-white/85">
              {active.place}
            </p>
          </div>
          <span
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.14] text-sm text-white transition-all ${
              isVolt
                ? 'group-hover:border-[#ccff00] group-hover:bg-[#ccff00] group-hover:text-[#06070a]'
                : 'group-hover:border-[#38d6f5] group-hover:bg-[#38d6f5] group-hover:text-[#06070a]'
            }`}
          >
            ↗
          </span>
          <span
            key={`p-${index}`}
            aria-hidden="true"
            onAnimationEnd={next}
            style={{
              ['--poster-interval' as string]: `${INTERVAL_MS}ms`,
              animationPlayState: paused ? 'paused' : 'running',
            }}
            className={`poster-progress absolute inset-x-0 top-0 h-px ${isVolt ? 'bg-[#ccff00]' : 'bg-[#38d6f5]'}`}
          />
        </div>
      </button>
    </div>
  )
}
