import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Aperture, ArrowLeft, ArrowRight, Camera, Check, Clock, ExternalLink, Play, RotateCcw, Scissors, Shirt, Smartphone, Sun, Wind, X } from 'lucide-react'
import { filmReferences } from './filmReferences'
import { HERO_CLIP, clipPage, clipPoster, clipVideo, filmPicks, kits, palette, phases, pillars, planShots, schedule, shotParts, steps, toolLabels } from './meadowFilmData'
import type { Block, PillarId, PhaseId, PlanShot, Step, Text, ToolId } from './meadowFilmData'
import './workspace.css'
import './meadowFilm.css'

type Language = 'zh' | 'en'

// Ticks and tool choices are kept on this device so the guide can be followed over several days.
const STORE_KEY = 'art-studio-meadow-film'
type Saved = { checks: Record<string, boolean>; shots: Record<number, boolean>; sunset: string; base: number }
const emptySaved: Saved = { checks: {}, shots: {}, sunset: '18:30', base: 25 }
function loadSaved(): Saved {
  try { return { ...emptySaved, ...JSON.parse(localStorage.getItem(STORE_KEY) || '{}') } } catch { return emptySaved }
}
// These two mirror the keys App.tsx uses to remember which part of the home page is open.
const VIEW_STATE_KEY = 'short-film-guide-view-state-v2'
const TEMPLATE_KEY = 'short-film-guide-template'
const toolViews: Record<Exclude<ToolId, 'coach'>, { stage: string; conceptArea?: string; prepareArea?: string; guideView?: string }> = {
  films: { stage: 'samples' },
  storyboard: { stage: 'concept', conceptArea: 'template' },
  tips: { stage: 'prepare', prepareArea: 'field', guideView: 'tips' },
  actions: { stage: 'prepare', prepareArea: 'field', guideView: 'actions' },
  camera: { stage: 'prepare', prepareArea: 'camera' },
}

const pillarIcons: Record<PillarId, typeof Sun> = { light: Sun, image: Camera, motion: Wind, styling: Shirt, finish: Scissors }
const rich = (text: string): ReactNode => text.split('**').map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : part)
const pad = (n: number) => String(n).padStart(2, '0')
const stepDone = (saved: Saved, index: number) => steps[index].checklist.filter((_, item) => saved.checks[`${steps[index].id}:${item}`]).length

// A muted looping clip that only plays while it is on screen.
function LoopClip({ id, label, className }: { id: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const video = ref.current
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => { /* the poster stays */ })
      else video.pause()
    }, { threshold: 0.3 })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])
  return <video ref={ref} className={className} src={clipVideo(id)} poster={clipPoster(id)} muted loop playsInline preload="none" aria-label={label} />
}

function Segments({ block, t }: { block: Extract<Block, { kind: 'segments' }>; t: (text: Text) => string }) {
  return <section className={`mf-segments tone-${block.tone}`}>
    <h3>{t(block.title)}</h3>
    <div className="mf-segments-bar" aria-hidden="true">{block.items.map((item, index) => <span key={index} style={{ flexGrow: item.span }}>{index + 1}</span>)}</div>
    <ol>{block.items.map((item, index) => <li key={index}><span className="mf-segments-dot">{index + 1}</span><div><strong>{t(item.label)}</strong><small>{t(item.range)}</small><p>{t(item.note)}</p></div></li>)}</ol>
  </section>
}

function ShutterTool({ base, onBase, t }: { base: number; onBase: (fps: number) => void; t: (text: Text) => string }) {
  const [level, setLevel] = useState(0)
  const options = base === 25 ? [25, 50, 100] : [base, 60, 120]
  const fps = options[level]
  const shutter: Record<number, string> = { 24: '1/50', 25: '1/50', 30: '1/60', 50: '1/100', 60: '1/125', 100: '1/200', 120: '1/250' }
  const speed = Math.round((base / fps) * 100)
  const stretched = Math.round((3 * fps / base) * 10) / 10
  const uses: Text[] = [
    { zh: '走路、停顿、看风景，所有正常速度的镜头。', en: 'Walking, pausing, looking around: every shot at normal speed.' },
    { zh: '转身、裙摆、手掠过草。轻微的慢动作，也能掩盖手持的抖动。', en: 'Turns, the dress, a hand through grass. A gentle slow motion that also hides handheld shake.' },
    { zh: '甩头发、奔跑、转圈。只用在几个瞬间上。', en: 'Hair tosses, running, spinning. Keep it for a few moments only.' },
  ]
  const light: Text[] = [
    { zh: '曝光以这一档为基准。', en: 'Set your exposure at this speed first.' },
    { zh: '比正常帧率少约 1 档光：把 ND 转亮一档。', en: 'About 1 stop less light than normal speed: turn the ND one stop brighter.' },
    { zh: '比正常帧率少约 2 档光：把 ND 转亮两档。', en: 'About 2 stops less light than normal speed: turn the ND two stops brighter.' },
  ]
  return <section className="mf-tool">
    <header><h3>{t({ zh: '快门计算器', en: 'Shutter calculator' })}</h3><p>{t({ zh: '选好帧率，照着面板里的数字设。', en: 'Pick a frame rate, then set what the panel shows.' })}</p></header>
    <div className="mf-tool-grid">
      <div className="mf-tool-controls">
        <div><span>{t({ zh: '成片帧率', en: 'Film frame rate' })}</span><div className="mf-seg" role="group">{[24, 25, 30].map((value) => <button key={value} aria-pressed={base === value} onClick={() => onBase(value)}>{value}</button>)}</div></div>
        <div><span>{t({ zh: '这个镜头用', en: 'This shot at' })}</span><div className="mf-seg" role="group">{options.map((value, index) => <button key={value} aria-pressed={level === index} onClick={() => setLevel(index)}>{value} fps</button>)}</div></div>
        <p>{t(uses[level])}</p>
      </div>
      <div className="mf-readout" aria-live="polite">
        <div><small>{t({ zh: '快门', en: 'Shutter' })}</small><strong>{shutter[fps]}</strong></div>
        <div><small>{t({ zh: '播放速度', en: 'Plays at' })}</small><strong>{speed}%</strong></div>
        <div><small>{t({ zh: '3 秒的动作变成', en: '3 s of action lasts' })}</small><strong>{stretched} s</strong></div>
        <p>{t(light[level])}</p>
      </div>
    </div>
  </section>
}

function ShotList({ done, onToggle, t }: { done: Record<number, boolean>; onToggle: (n: number) => void; t: (text: Text) => string }) {
  const [block, setBlock] = useState<'all' | PlanShot['block']>('all')
  const count = planShots.filter((shot) => done[shot.n]).length
  const visible = planShots.filter((shot) => block === 'all' || shot.block === block)
  return <section className="mf-shots">
    <header>
      <div><h3>{t({ zh: '20 个镜头', en: 'The 20 shots' })}</h3><p>{t({ zh: '拍摄当天，拍完一个勾一个。A–D 是当天的拍摄段落（见第 7 步）。', en: 'On the day, tick each shot as you get it. A–D are the shooting blocks of the day (see step 7).' })}</p></div>
      <span className="mf-count">{count}<small>/20</small></span>
    </header>
    <div className="mf-seg" role="group" aria-label={t({ zh: '按拍摄段落筛选', en: 'Filter by shooting block' })}>
      {(['all', 'A', 'B', 'C', 'D'] as const).map((value) => <button key={value} aria-pressed={block === value} onClick={() => setBlock(value)}>{value === 'all' ? t({ zh: '全部', en: 'All' }) : t({ zh: `${value} 段`, en: `Block ${value}` })}</button>)}
    </div>
    {shotParts.map((part, index) => {
      const shots = visible.filter((shot) => shot.part === index)
      if (!shots.length) return null
      return <div className="mf-shot-part" key={index}>
        <h4><span>{pad(index + 1)}</span>{t(part.title)}<small>{t(part.mood)}</small></h4>
        <ul>{shots.map((shot) => <li key={shot.n} className={done[shot.n] ? 'done' : ''}>
          <button className="mf-tick" aria-pressed={!!done[shot.n]} onClick={() => onToggle(shot.n)} aria-label={t({ zh: `镜头 ${shot.n} 已拍`, en: `Shot ${shot.n} done` })}>{done[shot.n] ? <Check size={15} strokeWidth={3} /> : shot.n}</button>
          <div className="mf-shot-main"><strong>{t(shot.size)}</strong><p>{t(shot.action)}</p></div>
          <dl>
            <div><dt>{t({ zh: '焦段', en: 'Lens' })}</dt><dd>{shot.lens}</dd></div>
            <div><dt>{t({ zh: '运镜', en: 'Move' })}</dt><dd>{t(shot.move)}</dd></div>
            <div><dt>{t({ zh: '帧率', en: 'Rate' })}</dt><dd>{shot.fps} fps</dd></div>
          </dl>
          <span className={`mf-block-tag block-${shot.block}`}>{shot.block}</span>
        </li>)}</ul>
      </div>
    })}
  </section>
}

function Schedule({ sunset, onSunset, t }: { sunset: string; onSunset: (value: string) => void; t: (text: Text) => string }) {
  const [hours, minutes] = sunset.split(':').map(Number)
  const base = (Number.isFinite(hours) ? hours : 18) * 60 + (Number.isFinite(minutes) ? minutes : 30)
  const clock = (offset: number) => { const total = ((base + offset) % 1440 + 1440) % 1440; return `${pad(Math.floor(total / 60))}:${pad(total % 60)}` }
  return <section className="mf-schedule">
    <header>
      <div><h3>{t({ zh: '从日落往回排的时间表', en: 'The day, counted back from sunset' })}</h3><p>{t({ zh: '填入拍摄当天的日落时间，整张表会跟着变。', en: 'Enter the sunset time for your shoot day and the whole table follows.' })}</p></div>
      <label><span>{t({ zh: '日落时间', en: 'Sunset' })}</span><input type="time" value={sunset} onChange={(event) => event.target.value && onSunset(event.target.value)} /></label>
    </header>
    <ol>{schedule.map((row, index) => <li key={index} className={row.hero ? 'hero' : ''}>
      <time>{clock(row.offset)}</time>
      <span className="mf-schedule-offset">{row.offset < 0 ? `−${Math.floor(-row.offset / 60)}:${pad(-row.offset % 60)}` : `+0:${pad(row.offset)}`}</span>
      <div><strong>{t(row.title)}</strong><p>{t(row.detail)}</p></div>
    </li>)}</ol>
    <p className="mf-schedule-sun"><Sun size={15} /> {t({ zh: `日落 ${clock(0)}`, en: `Sunset at ${clock(0)}` })}</p>
  </section>
}

// Top view of the backlit set-up: sun behind the model, reflector bouncing light back into her face.
function ReflectorDiagram({ t }: { t: (text: Text) => string }) {
  return <figure className="mf-diagram">
    <svg viewBox="0 0 560 250" role="img" aria-label={t({ zh: '逆光站位俯视图：太阳在模特身后，反光板在相机一侧把光弹回她脸上', en: 'Top view of the backlit set-up: the sun behind the model, a reflector beside the camera bouncing light back onto her face' })}>
      <defs><radialGradient id="mf-sun-glow"><stop offset="0" stopColor="#ffd98a" stopOpacity=".9" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient></defs>
      <circle cx="470" cy="48" r="74" fill="url(#mf-sun-glow)" />
      <circle cx="470" cy="48" r="17" fill="#f0b95a" />
      <path d="M452 62 L318 122" className="ray" />
      <path d="M462 70 L404 196" className="ray" />
      <path d="M392 198 L318 138" className="ray bounce" />
      <circle cx="300" cy="130" r="20" className="model" />
      <path d="M300 110 a20 20 0 0 1 17 10" className="rim" />
      <rect x="92" y="172" width="46" height="30" rx="6" className="camera" /><rect x="138" y="180" width="16" height="14" rx="3" className="camera" />
      <path d="M158 184 L276 138" className="sight" />
      <path d="M368 214 L428 186" className="board" />
      <text x="470" y="100" textAnchor="middle">{t({ zh: '太阳（低）', en: 'Low sun' })}</text>
      <text x="300" y="176" textAnchor="middle">{t({ zh: '模特', en: 'Model' })}</text>
      <text x="115" y="224" textAnchor="middle">{t({ zh: '相机', en: 'Camera' })}</text>
      <text x="404" y="236" textAnchor="middle">{t({ zh: '反光板（白面）', en: 'Reflector, white side' })}</text>
      <text x="238" y="112" textAnchor="middle" className="hint">{t({ zh: '头发被勾出亮边', en: 'Hair gets a bright edge' })}</text>
    </svg>
    <figcaption>{t({ zh: '俯视图：太阳在她身后偏一侧，你在阴影这一面拍，反光板把光弹回她脸上。', en: 'Seen from above: the sun sits behind her and to one side, you shoot from the shadow side, and the reflector bounces light back onto her face.' })}</figcaption>
  </figure>
}

export default function MeadowFilm({ language, setLanguage }: { language: Language; setLanguage: (language: Language) => void }) {
  const navigate = useNavigate()
  const params = useParams()
  const t = (text: Text) => text[language]
  const tt = (zh: string, en: string) => language === 'en' ? en : zh
  const stepNumber = Number(params.step)
  const current: Step | undefined = Number.isInteger(stepNumber) ? steps[stepNumber - 1] : undefined

  const [saved, setSaved] = useState<Saved>(loadSaved)
  const update = (change: (prev: Saved) => Saved) => setSaved((prev) => {
    const next = change(prev)
    try { localStorage.setItem(STORE_KEY, JSON.stringify(next)) } catch { /* progress lasts for this visit only */ }
    return next
  })
  const toggleCheck = (key: string) => update((prev) => ({ ...prev, checks: { ...prev.checks, [key]: !prev.checks[key] } }))

  const stepperRef = useRef<HTMLOListElement>(null)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    stepperRef.current?.querySelector('[aria-current="step"]')?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'instant' })
  }, [params.step])
  useEffect(() => { if (params.step && !current) navigate('/meadow-film', { replace: true }) }, [params.step, current, navigate])

  const openTool = (tool: ToolId) => {
    if (tool === 'coach') { navigate('/coach'); return }
    const view = toolViews[tool]
    try {
      const prev = JSON.parse(sessionStorage.getItem(VIEW_STATE_KEY) || '{}')
      sessionStorage.setItem(VIEW_STATE_KEY, JSON.stringify({ ...prev, ...view }))
      if (tool === 'storyboard') sessionStorage.setItem(TEMPLATE_KEY, 'autumn')
    } catch { /* the home page opens on its default view */ }
    navigate('/', { state: { stage: view.stage } })
  }

  const completed = steps.filter((step, index) => stepDone(saved, index) === step.checklist.length).length
  const anyProgress = Object.values(saved.checks).some(Boolean)
  const nextOpen = Math.max(0, steps.findIndex((step, index) => stepDone(saved, index) < step.checklist.length))
  const phaseStyle = (phase: PhaseId) => ({ '--mf-accent': phases[phase].accent }) as CSSProperties

  const renderBlock = (block: Block, key: number): ReactNode => {
    switch (block.kind) {
      case 'text': return <p className="mf-text" key={key}>{rich(t(block.body))}</p>
      case 'points': {
        const List = block.numbered ? 'ol' : 'ul'
        return <section className="mf-points" key={key}><h3>{t(block.title)}</h3><List>{block.items.map((item, index) => <li key={index}>{rich(t(item))}</li>)}</List></section>
      }
      case 'cards': return <section className="mf-cards" key={key}>{block.title && <h3>{t(block.title)}</h3>}<ul>{block.items.map((item, index) => <li key={index}><span>{pad(index + 1)}</span><strong>{t(item.title)}</strong><p>{t(item.body)}</p></li>)}</ul></section>
      case 'numbers': return <ul className="mf-numbers" key={key}>{block.items.map((item, index) => <li key={index}><b>{item.num}</b><strong>{t(item.title)}</strong><p>{t(item.body)}</p></li>)}</ul>
      case 'table': return <section className="mf-table" key={key}>
        {block.title && <h3>{t(block.title)}</h3>}
        <div><table>
          <thead><tr>{block.head.map((cell, index) => <th key={index} scope="col">{t(cell)}</th>)}</tr></thead>
          <tbody>{block.rows.map((row, index) => <tr key={index}>{row.map((cell, column) => column === 0 ? <th key={column} scope="row">{t(cell)}</th> : <td key={column} data-label={t(block.head[column])}>{rich(t(cell))}</td>)}</tr>)}</tbody>
        </table></div>
      </section>
      case 'compare': return <section className="mf-compare" key={key}>
        <div className="bad"><h3><X size={15} strokeWidth={3} /> {t(block.bad.title)}</h3><ul>{block.bad.items.map((item, index) => <li key={index}>{t(item)}</li>)}</ul></div>
        <div className="good"><h3><Check size={15} strokeWidth={3} /> {t(block.good.title)}</h3><ul>{block.good.items.map((item, index) => <li key={index}>{t(item)}</li>)}</ul></div>
      </section>
      case 'pairs': return <section className="mf-pairs" key={key}>
        <h3>{t(block.title)}</h3>
        <ul>{block.rows.map(([from, to], index) => <li key={index}><div><small>{t(block.head[0])}</small><p>{t(from)}</p></div><ArrowRight size={16} aria-hidden="true" /><div><small>{t(block.head[1])}</small><p>{t(to)}</p></div></li>)}</ul>
      </section>
      case 'segments': return <Segments key={key} block={block} t={t} />
      case 'note': return <aside className="mf-note" key={key}><span>{tt('导演笔记', 'Director’s note')}</span><p>{rich(t(block.body))}</p></aside>
      case 'clips': return <section className="mf-clips" key={key}>
        <h3>{t(block.title)}</h3>
        <ul>{block.items.map((item, index) => <li key={index}>
          {item.clip
            ? <div className="mf-clip-frame"><LoopClip id={item.clip} label={t(item.title)} /><a href={clipPage(item.clip)} target="_blank" rel="noopener noreferrer">Mixkit <ExternalLink size={10} /></a></div>
            : <div className="mf-clip-frame empty"><Sun size={26} /><span>{tt('见下方俯视图', 'See the top view below')}</span></div>}
          <div className="mf-clip-copy"><span>{pad(index + 1)}</span><strong>{t(item.title)}</strong><p>{t(item.body)}</p><ol>{item.how.map((line, n) => <li key={n}>{t(line)}</li>)}</ol></div>
        </li>)}</ul>
      </section>
      case 'tools': return <section className="mf-tools" key={key}>
        <h3>{tt('手册里的相关工具', 'Tools in this guide that help here')}</h3>
        <ul>{block.items.map((item) => <li key={item.tool}><button onClick={() => openTool(item.tool)}><span><strong>{t(toolLabels[item.tool])}</strong><small>{t(item.note)}</small></span><ArrowRight size={17} /></button></li>)}</ul>
      </section>
      case 'custom': switch (block.id) {
        case 'pillars': return <ul className="mf-pillars" key={key}>{(Object.keys(pillars) as PillarId[]).map((id, index) => {
          const Icon = pillarIcons[id]
          return <li key={id}><span className="mf-pillar-icon"><Icon size={19} /></span><small>{pad(index + 1)}</small><strong>{t(pillars[id].title)}</strong><p>{t(pillars[id].body)}</p>
            <div>{pillars[id].steps.map((n) => <button key={n} onClick={() => navigate(`/meadow-film/${n}`)}>{tt(`第 ${n} 步`, `Step ${n}`)}</button>)}</div></li>
        })}</ul>
        case 'films': return <section className="mf-films" key={key}>
          <h3>{tt('三支值得照着学的片子', 'Three films worth copying')}</h3>
          <ul>{filmPicks.map((pick) => {
            const film = filmReferences.find((item) => item.id === pick.id)
            if (!film) return null
            return <li key={pick.id}><a href={film.url} target="_blank" rel="noopener noreferrer">
              <span className="mf-film-thumb" style={{ backgroundImage: `url(${film.thumbnailUrl})` }}><i><Play size={16} fill="currentColor" /></i></span>
              <span className="mf-film-copy"><small>{film.source} · {film.year}</small><strong>{film.title}</strong><span>{t(pick.copy)}</span></span>
            </a></li>
          })}</ul>
        </section>
        case 'palette': return <section className="mf-palette" key={key}>
          <div className="mf-palette-good">
            <h3>{tt('在绿色里好看的颜色', 'Colours that work against green')}</h3>
            <ul>{palette.good.map((item) => <li key={item.hex}><i style={{ background: item.hex }} /><span>{t(item.name)}</span></li>)}</ul>
          </div>
          <div className="mf-palette-avoid">
            <h3>{tt('要避开的', 'Avoid')}</h3>
            <ul>{palette.avoid.map((item) => <li key={item.hex}><i className={item.hex === 'stripes' ? 'stripes' : ''} style={item.hex === 'stripes' ? undefined : { background: item.hex }} /><span><strong>{t(item.name)}</strong>{t(item.why)}</span></li>)}</ul>
          </div>
        </section>
        case 'kits': return <section className="mf-kits" key={key}>
          <div><small>{tt('入门', 'STARTER')}</small><h3>{tt('有这些就能拍', 'Enough to make this film')}</h3><ul>{kits.starter.map((item, index) => <li key={index}>{rich(t(item))}</li>)}</ul></div>
          <div className="upgrade"><small>{tt('升级', 'UPGRADE')}</small><h3>{tt('有预算再加', 'Add when the budget allows')}</h3><ul>{kits.upgrade.map((item, index) => <li key={index}>{rich(t(item))}</li>)}</ul></div>
          <div className="phone"><small><Smartphone size={13} /> {tt('只有手机', 'PHONE ONLY')}</small><h3>{tt('用手机也可以拍', 'A phone can make this film too')}</h3><ul>{kits.phone.map((item, index) => <li key={index}>{rich(t(item))}</li>)}</ul></div>
        </section>
        case 'shutter': return <ShutterTool key={key} base={saved.base} onBase={(fps) => update((prev) => ({ ...prev, base: fps }))} t={t} />
        case 'shotlist': return <ShotList key={key} done={saved.shots} onToggle={(n) => update((prev) => ({ ...prev, shots: { ...prev.shots, [n]: !prev.shots[n] } }))} t={t} />
        case 'schedule': return <Schedule key={key} sunset={saved.sunset} onSunset={(value) => update((prev) => ({ ...prev, sunset: value }))} t={t} />
        case 'reflector': return <ReflectorDiagram key={key} t={t} />
      }
    }
  }

  const topbar = <nav className="ws-topbar mf-topbar">
    <button className="ws-home" onClick={() => navigate('/')}><ArrowLeft size={16} /> {tt('返回手册', 'Back to guide')}</button>
    <span className="ws-topbar-title">{tt('短片现场手册 · 森林草地时尚短片', 'Short Film Field Guide · Forest Meadow Fashion Film')}</span>
    <div className="ws-lang" role="group" aria-label="Language">
      <button aria-pressed={language === 'zh'} onClick={() => setLanguage('zh')}>中文</button>
      <button aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>English</button>
    </div>
  </nav>

  if (current) {
    const index = stepNumber - 1
    const done = stepDone(saved, index)
    const total = current.checklist.length
    const previous = steps[index - 1]
    const following = steps[index + 1]
    return <div className="ws-page mf-page" style={phaseStyle(current.phase)}>
      {topbar}
      <div className="mf-stepper">
        <button onClick={() => navigate('/meadow-film')}><ArrowLeft size={14} /> {tt('总览', 'Overview')}</button>
        <ol ref={stepperRef}>{steps.map((step, n) => {
          const complete = stepDone(saved, n) === step.checklist.length
          return <li key={step.id}><button className={complete ? 'done' : ''} aria-current={n === index ? 'step' : undefined} onClick={() => navigate(`/meadow-film/${n + 1}`)} title={t(step.title)} aria-label={`${tt('第', 'Step ')}${n + 1}${tt(' 步：', ': ')}${t(step.title)}`}>{complete && n !== index ? <Check size={13} strokeWidth={3} /> : pad(n + 1)}</button></li>
        })}</ol>
      </div>
      <article className="mf-chapter">
        <header className="mf-chapter-head">
          <div className="mf-chapter-art" style={{ backgroundImage: `url(${clipPoster(current.poster)})` }} aria-hidden="true" />
          <span className="mf-chapter-num" aria-hidden="true">{pad(stepNumber)}</span>
          <div className="mf-chapter-copy">
            <p className="mf-eyebrow"><i />{t(phases[current.phase].title)} · {tt(`第 ${stepNumber} 步，共 12 步`, `Step ${stepNumber} of 12`)}</p>
            <h1>{t(current.title)}</h1>
            <p className="mf-lead">{t(current.lead)}</p>
            <div className="mf-chapter-meta">
              <span><Clock size={13} /> {t(current.time)}</span>
              {current.pillars.map((id) => { const Icon = pillarIcons[id]; return <span key={id}><Icon size={13} /> {t(pillars[id].title)}</span> })}
            </div>
          </div>
        </header>
        <div className="mf-body">{current.blocks.map(renderBlock)}</div>
        <section className={`mf-checklist ${done === total ? 'complete' : ''}`}>
          <header>
            <div><p className="mf-eyebrow"><i />{stepNumber === 12 ? tt('终检清单', 'FINAL CHECK') : tt('本步清单', 'CHECKLIST')}</p><h2>{stepNumber === 12 ? tt('这支片子够“商业”吗？', 'Does it look commercial?') : tt('做完这些，再进入下一步', 'Finish these before the next step')}</h2></div>
            <span className="mf-count">{done}<small>/{total}</small></span>
          </header>
          <div className="mf-meter" aria-hidden="true"><i style={{ width: `${(done / total) * 100}%` }} /></div>
          <ul>{current.checklist.map((item, n) => {
            const key = `${current.id}:${n}`
            return <li key={key}><label><input type="checkbox" checked={!!saved.checks[key]} onChange={() => toggleCheck(key)} /><span className="mf-box"><Check size={14} strokeWidth={3.2} /></span><span>{rich(t(item))}</span></label></li>
          })}</ul>
          {done === total && <p className="mf-complete"><Check size={16} strokeWidth={3} /> {following ? tt('这一步完成了。继续下一步。', 'This step is done. On to the next.') : tt('全部完成。去发布你的片子吧。', 'Everything is done. Go and publish your film.')}</p>}
        </section>
        <nav className="mf-pager">
          {previous ? <button onClick={() => navigate(`/meadow-film/${index}`)}><ArrowLeft size={17} /><span><small>{tt('上一步', 'Previous')}</small><strong>{t(previous.title)}</strong></span></button> : <button onClick={() => navigate('/meadow-film')}><ArrowLeft size={17} /><span><small>{tt('返回', 'Back')}</small><strong>{tt('总览', 'Overview')}</strong></span></button>}
          {following ? <button className="next" onClick={() => navigate(`/meadow-film/${index + 2}`)}><span><small>{tt(`下一步 · ${pad(index + 2)}`, `Next · ${pad(index + 2)}`)}</small><strong>{t(following.title)}</strong></span><ArrowRight size={17} /></button> : <button className="next" onClick={() => navigate('/meadow-film')}><span><small>{tt('完成', 'Finished')}</small><strong>{tt('回到总览', 'Back to the overview')}</strong></span><ArrowRight size={17} /></button>}
        </nav>
      </article>
    </div>
  }

  return <div className="ws-page mf-page">
    {topbar}
    <header className="mf-hero">
      <LoopClip id={HERO_CLIP} className="mf-hero-video" label={tt('女人在逆光的花田里奔跑', 'A woman running through a backlit field of flowers')} />
      <div className="mf-hero-shade" />
      <div className="mf-hud" aria-hidden="true">
        <i className="tl" /><i className="tr" /><i className="bl" /><i className="br" />
        <span className="mf-hud-rec"><b />REC</span>
        <span className="mf-hud-specs">4K · 25p · 1/50 · f/2.8 · ND · 5600K · LOG</span>
        <span className="mf-hud-tc">00:01:15:00</span>
      </div>
      <div className="mf-hero-copy">
        <p className="mf-eyebrow"><i />{tt('项目指南 · 12 步', 'PROJECT GUIDE · 12 STEPS')}</p>
        <h1>{language === 'en' ? <>Forest Meadow <em>Fashion Film</em></> : <>森林草地<em>时尚短片</em></>}</h1>
        <p>{tt('从零到成片。一位模特、一片草地、一个下午的光，照着这 12 步，拍出一支有商业质感的 60–90 秒短片。', 'From zero to a finished film. One model, one meadow and one afternoon of light: follow these 12 steps to a 60–90 second film with a commercial finish.')}</p>
        <ul className="mf-hero-facts">
          <li><strong>60–90s</strong>{tt('成片', 'finished film')}</li>
          <li><strong>20</strong>{tt('个镜头', 'shots')}</li>
          <li><strong>4K</strong>{tt('母版 + 竖版', 'master + vertical')}</li>
          <li><strong>1–2</strong>{tt('人团队', 'person crew')}</li>
        </ul>
        <div className="mf-hero-actions">
          <button onClick={() => navigate(`/meadow-film/${nextOpen + 1}`)}>{anyProgress ? tt(`继续第 ${nextOpen + 1} 步`, `Continue with step ${nextOpen + 1}`) : tt('从第 1 步开始', 'Start with step 1')} <ArrowRight size={17} /></button>
          <span>{tt(`已完成 ${completed} / 12 步`, `${completed} of 12 steps done`)}</span>
        </div>
      </div>
      <a className="mf-hero-credit" href={clipPage(HERO_CLIP)} target="_blank" rel="noopener noreferrer">{tt('画面来自 Mixkit', 'Footage from Mixkit')} <ExternalLink size={10} /></a>
    </header>

    <main className="mf-road">
      <div className="mf-road-head">
        <div><p className="mf-eyebrow"><i />{tt('路线图', 'THE ROADMAP')}</p><h2>{tt('三个阶段，十二步', 'Three phases, twelve steps')}</h2></div>
        <p>{tt('每一步都以一张清单结束。全部勾完，这一步就算完成；进度保存在这台设备上。', 'Every step ends in a checklist. Tick everything and the step is done; your progress is saved on this device.')}</p>
      </div>
      {(Object.keys(phases) as PhaseId[]).map((phase, phaseIndex) => <section className="mf-phase" key={phase} style={phaseStyle(phase)}>
        <header><span>{pad(phaseIndex + 1)}</span><h3>{t(phases[phase].title)}</h3><p>{t(phases[phase].span)}</p></header>
        <ul>{steps.map((step, index) => {
          if (step.phase !== phase) return null
          const done = stepDone(saved, index)
          const total = step.checklist.length
          return <li key={step.id}><button className={`mf-card ${done === total ? 'done' : ''}`} onClick={() => navigate(`/meadow-film/${index + 1}`)}>
            <span className="mf-card-art" style={{ backgroundImage: `url(${clipPoster(step.poster)})` }}><b>{pad(index + 1)}</b></span>
            <span className="mf-card-copy">
              <strong>{t(step.title)}</strong>
              <small>{t(step.lead)}</small>
              <span className="mf-card-foot">
                <span><Clock size={12} /> {t(step.time)}</span>
                <span className="mf-card-progress">{done === total ? <><Check size={12} strokeWidth={3} /> {tt('完成', 'Done')}</> : `${done}/${total}`}</span>
              </span>
              <span className="mf-meter" aria-hidden="true"><i style={{ width: `${(done / total) * 100}%` }} /></span>
            </span>
          </button></li>
        })}</ul>
      </section>)}

      <section className="mf-tools wide">
        <h3>{tt('一路上会用到的工具', 'Tools you will use along the way')}</h3>
        <ul>{(['coach', 'storyboard', 'actions', 'camera', 'tips', 'films'] as ToolId[]).map((tool) => <li key={tool}><button onClick={() => openTool(tool)}><span><strong>{t(toolLabels[tool])}</strong></span>{tool === 'coach' ? <Aperture size={17} /> : <ArrowRight size={17} />}</button></li>)}</ul>
      </section>
      {anyProgress && <button className="mf-reset" onClick={() => { if (window.confirm(tt('清空这份指南的全部进度？', 'Clear all progress in this guide?'))) update((prev) => ({ ...prev, checks: {}, shots: {} })) }}><RotateCcw size={13} /> {tt('清空进度', 'Clear progress')}</button>}
    </main>
  </div>
}
