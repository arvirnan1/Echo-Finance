import { useId } from 'react'

type Point = {
  label: string
  value: number
}

type Series = {
  name: string
  tone: keyof typeof chartTones
  points: Point[]
}

type Segment = {
  label: string
  value: number
  toneClass: string
}

const chartTones = {
  emerald: {
    stroke: '#25d3ae',
    fillStart: 'rgba(37, 211, 174, 0.42)',
    fillEnd: 'rgba(37, 211, 174, 0.02)',
  },
  cyan: {
    stroke: '#4da7ff',
    fillStart: 'rgba(77, 167, 255, 0.38)',
    fillEnd: 'rgba(77, 167, 255, 0.02)',
  },
  amber: {
    stroke: '#f5b04d',
    fillStart: 'rgba(245, 176, 77, 0.4)',
    fillEnd: 'rgba(245, 176, 77, 0.02)',
  },
  rose: {
    stroke: '#f43f5e',
    fillStart: 'rgba(244, 63, 94, 0.35)',
    fillEnd: 'rgba(244, 63, 94, 0.02)',
  },
} as const

function buildPath(points: { x: number; y: number }[]) {
  return points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
    .join(' ')
}

function scalePoints(
  points: Point[],
  width: number,
  height: number,
  padding: number,
  maxValue: number,
  minValue: number,
) {
  const usableHeight = height - padding * 2
  const usableWidth = width - padding * 2

  return points.map((point, index) => {
    const x = padding + (usableWidth / Math.max(points.length - 1, 1)) * index
    const scaledValue = (point.value - minValue) / Math.max(maxValue - minValue, 1)
    const y = height - padding - scaledValue * usableHeight

    return { x, y }
  })
}

export function TrendChart({
  data,
  tone = 'emerald',
  compareData,
  compareLabel,
}: {
  data: Point[]
  tone?: keyof typeof chartTones
  compareData?: Point[]
  compareLabel?: string
}) {
  const gradientId = useId().replace(/:/g, '')
  const compareGradientId = useId().replace(/:/g, '')
  const width = 480
  const height = 240
  const padding = 20

  const allValues = [
    ...data.map((item) => item.value),
    ...(compareData?.map((item) => item.value) ?? []),
  ]
  const maxValue = Math.max(...allValues, 1)
  const minValue = Math.min(...allValues, 0)

  const points = scalePoints(data, width, height, padding, maxValue, minValue)
  const linePath = buildPath(points)
  const areaPath = `${linePath} L ${points.at(-1)?.x ?? padding} ${height - padding} L ${points[0]?.x ?? padding} ${height - padding} Z`
  const toneConfig = chartTones[tone]

  const comparePoints = compareData ? scalePoints(compareData, width, height, padding, maxValue, minValue) : null
  const compareLinePath = comparePoints ? buildPath(comparePoints) : null
  const compareAreaPath = comparePoints
    ? `${compareLinePath} L ${comparePoints.at(-1)?.x ?? padding} ${height - padding} L ${comparePoints[0]?.x ?? padding} ${height - padding} Z`
    : null
  const compareToneConfig = chartTones['cyan']

  return (
    <div className="overflow-hidden rounded-[1.6rem] border border-[color:var(--line)] bg-[linear-gradient(180deg,rgba(255,255,255,0.8),rgba(242,245,250,0.56))] p-4">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-48 w-full">
        <defs>
          <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={toneConfig.fillStart} />
            <stop offset="100%" stopColor={toneConfig.fillEnd} />
          </linearGradient>
          {comparePoints && (
            <linearGradient id={compareGradientId} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={compareToneConfig.fillStart} />
              <stop offset="100%" stopColor={compareToneConfig.fillEnd} />
            </linearGradient>
          )}
        </defs>

        {[0.25, 0.5, 0.75].map((step) => (
          <line
            key={step}
            x1={padding}
            x2={width - padding}
            y1={padding + (height - padding * 2) * step}
            y2={padding + (height - padding * 2) * step}
            stroke="rgba(7, 17, 30, 0.08)"
            strokeDasharray="5 6"
          />
        ))}

        {compareAreaPath && <path d={compareAreaPath} fill={`url(#${compareGradientId})`} />}
        {compareLinePath && (
          <path
            d={compareLinePath}
            fill="none"
            stroke={compareToneConfig.stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
            strokeDasharray="6 4"
          />
        )}

        <path d={areaPath} fill={`url(#${gradientId})`} />
        <path
          d={linePath}
          fill="none"
          stroke={toneConfig.stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="4"
        />

        {points.map((point, index) => (
          <circle key={data[index].label} cx={point.x} cy={point.y} r="4.5" fill={toneConfig.stroke} />
        ))}
        {comparePoints &&
          comparePoints.map((point, index) => (
            <circle
              key={`compare-${compareData![index].label}`}
              cx={point.x}
              cy={point.y}
              r="3.5"
              fill={compareToneConfig.stroke}
            />
          ))}
      </svg>

      {(compareData || data.length > 0) && (
        <div className="mt-4 flex flex-wrap gap-4 gap-y-3">
          {compareData && compareLabel && (
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ background: compareToneConfig.stroke }} />
              <p className="text-xs font-medium text-[color:var(--muted)]">{compareLabel}</p>
            </div>
          )}
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full" style={{ background: toneConfig.stroke }} />
            <p className="text-xs font-medium text-[color:var(--muted)]">Current</p>
          </div>
        </div>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {data.slice(-4).map((point) => (
          <div key={point.label}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
              {point.label}
            </p>
            <p className="mt-1 text-sm text-[color:var(--ink)]">{point.value.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export function SegmentBar({ segments }: { segments: Segment[] }) {
  const total = Math.max(
    segments.reduce((sum, segment) => sum + Math.max(segment.value, 0), 0),
    1,
  )

  return (
    <div className="space-y-4">
      <div className="flex h-4 overflow-hidden rounded-full bg-[color:var(--line)]">
        {segments.map((segment) => (
          <div
            key={segment.label}
            className={segment.toneClass}
            style={{ width: `${(Math.max(segment.value, 0) / total) * 100}%` }}
          />
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {segments.map((segment) => (
          <div key={segment.label} className="rounded-[1.15rem] border border-[color:var(--line)] bg-white/50 p-3">
            <div className="flex items-center gap-2">
              <span className={`h-3 w-3 rounded-full ${segment.toneClass}`} />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
                {segment.label}
              </p>
            </div>
            <p className="mt-2 text-lg text-[color:var(--ink-strong)]">{segment.value.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
