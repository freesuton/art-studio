// "Forest Meadow Fashion Film": a 12-step project guide for a beginner, from idea to export.
// All copy lives here, in Chinese and English; MeadowFilm.tsx only lays it out.
// Text may use **bold** for a lead-in phrase.
export type Text = { zh: string; en: string }
const tx = (zh: string, en: string): Text => ({ zh, en })

export type PillarId = 'light' | 'image' | 'motion' | 'styling' | 'finish'
export type PhaseId = 'before' | 'day' | 'after'
export type ToolId = 'films' | 'coach' | 'storyboard' | 'tips' | 'actions' | 'camera'
export type CustomId = 'pillars' | 'films' | 'palette' | 'kits' | 'shutter' | 'shotlist' | 'schedule' | 'reflector'

export type Block =
  | { kind: 'text'; body: Text }
  | { kind: 'points'; title: Text; items: Text[]; numbered?: boolean }
  | { kind: 'cards'; title?: Text; items: { title: Text; body: Text }[] }
  | { kind: 'numbers'; items: { num: string; title: Text; body: Text }[] }
  | { kind: 'table'; title?: Text; head: Text[]; rows: Text[][] }
  | { kind: 'compare'; bad: { title: Text; items: Text[] }; good: { title: Text; items: Text[] } }
  | { kind: 'pairs'; title: Text; head: [Text, Text]; rows: [Text, Text][] }
  | { kind: 'segments'; title: Text; tone: 'light' | 'story' | 'edit'; items: { label: Text; span: number; range: Text; note: Text }[] }
  | { kind: 'note'; body: Text }
  | { kind: 'clips'; title: Text; items: { clip?: string; title: Text; body: Text; how: Text[] }[] }
  | { kind: 'tools'; items: { tool: ToolId; note: Text }[] }
  | { kind: 'custom'; id: CustomId }

export type Step = { id: string; phase: PhaseId; title: Text; lead: Text; time: Text; poster: string; pillars: PillarId[]; blocks: Block[]; checklist: Text[] }

// Free Mixkit clips (no attribution required, linked anyway). Files follow one URL pattern.
export const clipSlugs: Record<string, string> = {
  '46656': 'happy-woman-running-thru-a-camomile-field-46656',
  '47673': 'girl-walks-bare-feet-in-golden-field-at-sunset-47673',
  '33320': 'silhouette-of-a-woman-in-a-dress-that-moves-the-33320',
  '49324': 'woman-walks-and-touches-the-tea-plants-in-the-field-49324',
  '47163': 'girl-walking-in-a-wheat-field-at-dusk-47163',
  '21234': 'happy-woman-running-on-the-meadow-21234',
  '962': 'woman-and-a-butterfly-in-a-field-of-lavender-962',
  '28745': 'young-woman-wandering-in-the-forest-28745',
  '15118': 'woman-running-her-hand-over-wheat-15118',
  '4629': 'backlit-woman-walking-at-sunset-4629',
  '2931': 'woman-enjoying-nature-2931',
}
export const clipVideo = (id: string) => `https://assets.mixkit.co/videos/${id}/${id}-720.mp4`
export const clipPoster = (id: string) => `https://assets.mixkit.co/videos/${id}/${id}-thumb-720-0.jpg`
export const clipPage = (id: string) => `https://mixkit.co/free-stock-video/${clipSlugs[id]}/`
export const HERO_CLIP = '46656'

export const phases: Record<PhaseId, { title: Text; span: Text; accent: string }> = {
  before: { title: tx('拍摄前', 'Before the shoot'), span: tx('提前 1–2 周，利用几个晚上', 'One to two weeks ahead, a few evenings'), accent: '#cfe39a' },
  day: { title: tx('拍摄日', 'Shoot day'), span: tx('一个下午，拍到日落', 'One afternoon, through sunset'), accent: '#f4c463' },
  after: { title: tx('拍摄后', 'After the shoot'), span: tx('2–4 个晚上', 'Two to four evenings'), accent: '#c9bbf2' },
}

export const pillars: Record<PillarId, { title: Text; body: Text; steps: number[] }> = {
  light: { title: tx('光线', 'Light'), body: tx('柔和、有方向，大多从人物身后或侧面来。只在日落前两小时拍。这是影响最大的一项，而且不花钱。', 'Soft and directional, mostly from behind or beside her. Shoot only in the last two hours before sunset. It is the biggest lever, and it is free.'), steps: [3, 7, 9] },
  image: { title: tx('画质', 'Picture quality'), body: tx('4K、正确的快门、Log 或平坦色彩、曝光和对焦准确。画面干净，后期才有调色空间。', '4K, the right shutter speed, a log or flat profile, exposure and focus on target. Clean footage is what leaves room to grade.'), steps: [5, 10, 12] },
  motion: { title: tx('运动', 'Movement'), body: tx('平稳、有目的的运镜；头发和裙摆用慢动作。不要变焦，不要晃动的摇镜。', 'Smooth camera moves that have a reason; slow motion for hair and fabric. No zooming, no shaky pans.'), steps: [6, 8, 9] },
  styling: { title: tx('造型', 'Styling'), body: tx('服装、妆发和场景属于同一个色板。衣服要会动，颜色要能从绿色里跳出来。', 'Wardrobe, hair, makeup and location share one palette. Clothes that move, in colours that stand out from green.'), steps: [2, 4] },
  finish: { title: tx('剪辑 · 调色 · 声音', 'Edit, colour & sound'), body: tx('跟着音乐剪，在动作中切；克制的调色；音乐下面铺一层环境声。成片是在这里做出来的。', 'Cut to the music and on movement; a restrained grade; nature sound layered under the song. This is where the film is actually made.'), steps: [11, 12] },
}

// Step 2: three films from the app's Film References, with what to borrow from each.
export const filmPicks: { id: string; copy: Text }[] = [
  { id: 'see-you-at-five', copy: tx('学它的金色自然光：几乎每个镜头都逆光或侧逆光，人物一直在“去某个地方”，而不是站着摆姿势。', 'Borrow its golden natural light: nearly every shot is backlit or side-lit, and she is always going somewhere instead of standing and posing.') },
  { id: 'astr-summer', copy: tx('学它的做法：60 秒、几套造型、没有剧情，只靠逆光、柔光镜和节奏。这是你最容易照着拍的一支。', 'Borrow its method: 60 seconds, a few outfits, no plot, only backlight, a soft filter and rhythm. This is the easiest one to copy shot for shot.') },
  { id: 'chanel-25-dua-lipa', copy: tx('学它的运动：长焦跟拍行走、头发被风吹起、前景有虚化的遮挡，让画面像被偶然撞见。', 'Borrow its movement: a long lens following her walk, hair lifted by wind, and blurred foreground that makes each frame feel caught by chance.') },
]

// Step 4: colours shown on a meadow-green panel, so they are judged against green.
export const palette: { good: { name: Text; hex: string }[]; avoid: { name: Text; hex: string; why: Text }[] } = {
  good: [
    { name: tx('奶油白', 'Cream'), hex: '#f1e6cf' },
    { name: tx('纯白', 'White'), hex: '#fbfaf5' },
    { name: tx('铁锈红', 'Rust'), hex: '#b5532f' },
    { name: tx('灰粉', 'Dusty rose'), hex: '#d9a69a' },
    { name: tx('奶油黄', 'Butter'), hex: '#ecd789' },
    { name: tx('雾蓝', 'Soft blue'), hex: '#9db3cc' },
    { name: tx('黑色', 'Black'), hex: '#1b1b1b' },
  ],
  avoid: [
    { name: tx('草绿', 'Grass green'), hex: '#4f9a3a', why: tx('会融进背景', 'Melts into the background') },
    { name: tx('荧光色', 'Neon'), hex: '#e8ff2a', why: tx('抢走所有注意力', 'Steals all attention') },
    { name: tx('高饱和大红', 'Saturated red'), hex: '#f01616', why: tx('视频里容易溢色、失去细节', 'Bleeds and loses detail on video') },
    { name: tx('细条纹 / 小格子', 'Fine stripes or checks'), hex: 'stripes', why: tx('画面会闪烁（摩尔纹）', 'Shimmers on screen (moiré)') },
  ],
}

export const kits: { starter: Text[]; upgrade: Text[]; phone: Text[] } = {
  starter: [
    tx('**能拍 4K 的微单**，任何品牌近几年的型号都可以', '**A mirrorless camera that shoots 4K**; any brand from the last few years will do'),
    tx('**一支 50mm f/1.8 定焦**：最便宜、提升最大的镜头（APS-C 相机选 35mm f/1.8）', '**One 50mm f/1.8 prime**: the cheapest lens with the biggest effect (on an APS-C camera, pick a 35mm f/1.8)'),
    tx('**可变 ND 滤镜**，口径和镜头一致', '**A variable ND filter** that fits the lens'),
    tx('**电池 2–3 块**，高速存储卡 2 张（V60 或 V90，64GB 以上）', '**Two or three batteries** and two fast cards (V60 or V90, 64GB or larger)'),
    tx('**五合一反光板**，80–110cm', '**A 5-in-1 reflector**, 80–110cm'),
    tx('镜头布和气吹', 'A lens cloth and a blower'),
  ],
  upgrade: [
    tx('**三轴稳定器**：跟拍和推进会平稳很多', '**A 3-axis gimbal**: follow shots and push-ins become far smoother'),
    tx('**35mm 和 85mm f/1.8**（或一支 24–70mm f/2.8）', '**35mm and 85mm f/1.8 primes** (or one 24–70mm f/2.8)'),
    tx('**1/8 黑柔滤镜**：高光带一圈柔和的光晕，马上更像电影', '**A 1/8 black mist filter**: a soft glow around highlights that reads as film at once'),
    tx('**带液压云台的三脚架**，拍固定大景', '**A tripod with a fluid head** for locked-off wides'),
    tx('**蓝牙小音箱**：现场放音乐', '**A small Bluetooth speaker** for music on set'),
    tx('**外接监视器**、指向性麦克风或录音笔（录环境声）', '**An external monitor**, and a shotgun mic or recorder for nature sound'),
  ],
  phone: [
    tx('用 4K、24 或 25 帧；长按屏幕锁定曝光和对焦', 'Use 4K at 24 or 25 fps; long-press the screen to lock exposure and focus'),
    tx('拍人用主摄（1×）和 2–3× 长焦，不要用超广角', 'Use the main (1×) lens and the 2–3× telephoto for people, never the ultra-wide'),
    tx('有 Log 或 ProRes 就打开（iPhone 15 Pro 及以后有 Apple Log）', 'Turn on Log or ProRes if the phone has it (Apple Log on iPhone 15 Pro and later)'),
    tx('配一个手机稳定器和夹式 ND；头发和裙摆用 120 帧慢动作', 'Add a phone gimbal and a clip-on ND; use 120 fps slow motion for hair and fabric'),
  ],
}

// Step 6: the 20-shot plan. `block` is the shooting block of the day (step 7), not story order.
export type PlanShot = { n: number; part: number; block: 'A' | 'B' | 'C' | 'D'; size: Text; lens: string; move: Text; fps: number; action: Text }
export const shotParts: { title: Text; mood: Text; seconds: number }[] = [
  { title: tx('到来', 'Arrive'), mood: tx('安静、开阔，交代地方', 'Quiet and open; show the place'), seconds: 12 },
  { title: tx('漫步', 'Wander'), mood: tx('她开始和环境互动', 'She starts to touch the place'), seconds: 18 },
  { title: tx('细节', 'Details'), mood: tx('服装、配饰、质感', 'Fabric, accessories, texture'), seconds: 18 },
  { title: tx('高潮', 'Peak'), mood: tx('黄金时刻，动作最大', 'Golden hour, the most movement'), seconds: 18 },
  { title: tx('离开', 'Leave'), mood: tx('剪影、远景，慢慢收住', 'Silhouette and wide; let it settle'), seconds: 9 },
]
const s = (n: number, part: number, block: PlanShot['block'], size: Text, lens: string, move: Text, fps: number, action: Text): PlanShot => ({ n, part, block, size, lens, move, fps, action })
export const planShots: PlanShot[] = [
  s(1, 0, 'A', tx('大远景', 'Extreme wide'), '24–35mm', tx('三脚架固定', 'Locked off on a tripod'), 25, tx('空旷的草地，风吹过草。她从远处走进画面，人很小。', 'The empty meadow, wind in the grass. She walks into frame far away, very small.')),
  s(2, 0, 'A', tx('全景', 'Wide'), '35mm', tx('从身后跟拍', 'Follow from behind'), 50, tx('她背对镜头走进高草，手垂在身侧。', 'She walks away from the camera into the tall grass, hands loose at her sides.')),
  s(3, 0, 'B', tx('细节', 'Detail'), '85mm', tx('手持固定', 'Handheld, still'), 100, tx('脚和衣摆扫过草丛。', 'Her feet and the hem of her clothes brushing through the grass.')),
  s(4, 0, 'A', tx('中景', 'Medium'), '50mm', tx('缓慢推近', 'Slow push-in'), 25, tx('她停下，抬头看树，深呼吸。', 'She stops, looks up at the trees and breathes in.')),
  s(5, 1, 'A', tx('中全景', 'Medium wide'), '35mm', tx('横移，前景带草', 'Sideways truck past foreground grass'), 50, tx('沿着林边走，一只手伸出去掠过草尖。', 'She walks along the forest edge, one hand out, skimming the tops of the grass.')),
  s(6, 1, 'B', tx('特写', 'Close-up'), '85mm', tx('固定', 'Still'), 100, tx('手指滑过草尖或野花。', 'Her fingers gliding over the grass tops or wildflowers.')),
  s(7, 1, 'A', tx('中景', 'Medium'), '50mm', tx('半环绕', 'Half arc'), 50, tx('她回头看向肩后，头发甩开。', 'She turns to look back over her shoulder; her hair swings out.')),
  s(8, 1, 'B', tx('侧脸特写', 'Close profile'), '85mm', tx('固定，透过树叶拍', 'Still, shot through leaves'), 50, tx('侧脸，闭眼，脸慢慢仰向光。', 'In profile, eyes closed, her face slowly lifting to the light.')),
  s(9, 1, 'A', tx('全景', 'Wide'), '35mm', tx('三脚架固定', 'Locked off on a tripod'), 25, tx('她在草里坐下，人在画面里很小，背后是森林。', 'She sits down in the grass, small in the frame, the forest behind her.')),
  s(10, 2, 'B', tx('细节', 'Detail'), '85mm', tx('固定', 'Still'), 50, tx('面料的纹理和袖口，光透过布料。', 'Fabric texture and a sleeve, with light coming through the cloth.')),
  s(11, 2, 'B', tx('细节', 'Detail'), '85mm', tx('固定', 'Still'), 100, tx('耳环或项链，头发从前面飘过。', 'An earring or necklace as her hair drifts across it.')),
  s(12, 2, 'B', tx('特写', 'Close-up'), '85mm', tx('缓慢推近', 'Slow push-in'), 50, tx('手在系丝巾、扶帽檐，或拿着一束野花。', 'Her hands tying a scarf, holding a hat brim, or carrying wildflowers.')),
  s(13, 2, 'B', tx('中景', 'Medium'), '50mm', tx('低机位，透过草拍', 'Low angle through the grass'), 50, tx('她躺或坐在草里，抬手挡住阳光。', 'She lies or sits in the grass and lifts a hand to shade her eyes.')),
  s(14, 2, 'B', tx('空镜', 'Cutaway'), '85mm', tx('固定', 'Still'), 50, tx('树梢和叶子间的光斑，没有人。剪辑时用来救场。', 'Treetops and sun flaring through leaves, no model. These save you in the edit.')),
  s(15, 3, 'C', tx('中景', 'Medium'), '50mm', tx('倒退着引导拍', 'Lead her, walking backwards'), 50, tx('她迎着镜头走来，太阳在正后方，头发发光，眼神越过镜头。', 'She walks toward the camera with the sun directly behind, hair glowing, looking past the lens.')),
  s(16, 3, 'C', tx('特写', 'Close-up'), '85mm', tx('手持', 'Handheld'), 100, tx('在逆光里甩头或转头。', 'A hair toss or a turn of the head into the backlight.')),
  s(17, 3, 'C', tx('全景', 'Wide'), '24–35mm', tx('低机位跟拍', 'Low follow'), 50, tx('她在草地上小跑、转一圈，裙摆飞起来。', 'She runs lightly through the meadow and spins once; the dress flies.')),
  s(18, 3, 'C', tx('近景', 'Medium close'), '85mm', tx('固定', 'Still'), 100, tx('笑，然后看一眼镜头。全片唯一一次直视。', 'A laugh, then one glance into the lens. The only direct look in the film.')),
  s(19, 4, 'D', tx('剪影全景', 'Wide silhouette'), '35mm', tx('三脚架固定', 'Locked off on a tripod'), 25, tx('她迎着低垂的太阳走向树林，成为剪影。', 'She walks toward the trees against the low sun, a silhouette.')),
  s(20, 4, 'D', tx('大远景', 'Extreme wide'), '24mm', tx('固定或缓慢后拉', 'Still, or a slow pull-back'), 25, tx('又是这片草地，她已走远。多拍 5 秒，留给片尾字幕。', 'The meadow again, with her gone or tiny. Hold five extra seconds for the end title.')),
]

// Step 7: the day, counted in minutes from sunset.
export const schedule: { offset: number; title: Text; detail: Text; hero?: boolean }[] = [
  { offset: -240, title: tx('出门前最后检查', 'Last check before leaving'), detail: tx('电池满电、存储卡已格式化、服装、镜头清单已离线保存。', 'Batteries full, cards formatted, outfits packed, shot list saved offline.') },
  { offset: -195, title: tx('到达，按顺序走一遍机位', 'Arrive and walk the spots in order'), detail: tx('模特补妆，换第一套造型；确认太阳的位置和勘景时一样。', 'The model touches up and gets into the first outfit; confirm the sun is where it was on your scouting visit.') },
  { offset: -165, title: tx('架机，设参数', 'Set up the camera'), detail: tx('照着参数卡设一遍，装 ND，锁白平衡，拍一条测试并回看。打开音乐。', 'Go down the settings card, fit the ND, lock white balance, shoot one test clip and play it back. Start the music.') },
  { offset: -150, title: tx('A 段：到来与漫步', 'Block A: Arrive and Wander'), detail: tx('镜头 1、2、4、5、7、9。在林边用逆光拍大景和中景。', 'Shots 1, 2, 4, 5, 7 and 9. Wides and mediums in backlight along the forest edge.') },
  { offset: -105, title: tx('B 段：细节与特写', 'Block B: Details and close-ups'), detail: tx('镜头 3、6、8、10–14。加上配饰；光太硬时退到树荫边缘。', 'Shots 3, 6, 8 and 10–14. Add the accessories; if the sun is harsh, step back to the edge of the shade.') },
  { offset: -70, title: tx('休息，换主打造型', 'Break and change into the hero outfit'), detail: tx('喝水、补粉；换一块电池、换一张卡。', 'Water and powder; put in a fresh battery and a fresh card.') },
  { offset: -60, title: tx('C 段：黄金时刻主镜头', 'Block C: Golden-hour hero shots'), detail: tx('镜头 15–18。全片最重要的一小时，每个镜头多拍几条。', 'Shots 15–18. The most important hour of the film; take several goes at each.'), hero: true },
  { offset: -15, title: tx('D 段：剪影与收尾大景', 'Block D: Silhouette and closing wide'), detail: tx('镜头 19、20。太阳贴近地平线时拍。', 'Shots 19 and 20, with the sun right on the horizon.'), hero: true },
  { offset: 10, title: tx('蓝调时刻加拍', 'Blue-hour extras'), detail: tx('补几条空镜，再录 60 秒没有人说话的环境声。', 'A few more cutaways, then 60 seconds of nature sound with nobody talking.') },
  { offset: 30, title: tx('备份，收拾，带走垃圾', 'Back up, pack, leave no trace'), detail: tx('见第 10 步。离开前清点器材。', 'See step 10. Count your gear before you leave.') },
]

export const steps: Step[] = [
  {
    id: 'quality', phase: 'before', poster: '46656', pillars: ['light', 'image', 'motion', 'styling', 'finish'],
    title: tx('“商业质感”到底是什么', 'What “commercial quality” means'),
    lead: tx('在买任何器材、拍任何画面之前，先弄清楚目标。一支片子看起来“高级”，是因为五件事都在掌控之中，不是因为相机贵。', 'Before you buy or shoot anything, know what you are aiming at. A film looks expensive when five things are under control, not when the camera is expensive.'),
    time: tx('阅读 15 分钟', 'A 15-minute read'),
    blocks: [
      { kind: 'custom', id: 'pillars' },
      { kind: 'compare',
        bad: { title: tx('看起来像随手拍', 'Looks like a home video'), items: [
          tx('正午拍摄，光从头顶直射下来', 'Shot at midday, with the sun straight overhead'),
          tx('全自动：亮度忽明忽暗，颜色每个镜头都不一样', 'Everything on auto: brightness pumps and colour shifts from shot to shot'),
          tx('所有镜头都站着、用同一个焦段、从眼睛高度拍', 'Every shot taken standing, at one focal length, from eye height'),
          tx('模特对着镜头摆姿势', 'The model poses at the camera'),
          tx('镜头拖得太长，随便配一首歌', 'Shots run too long, over any song that was to hand'),
        ] },
        good: { title: tx('看起来像品牌片', 'Looks like a brand film'), items: [
          tx('日落前两小时，逆光或侧逆光', 'The last two hours before sunset, in back or side light'),
          tx('参数全部锁定，镜头之间亮度和颜色一致', 'Settings locked, so brightness and colour match across shots'),
          tx('远景、中景、特写交替，机位有高有低', 'Wide, medium and close shots alternate, from high and low angles'),
          tx('模特在做动作：走、转身、触碰', 'The model is doing something: walking, turning, touching'),
          tx('在动作中切换，节奏跟着音乐走', 'Cuts land on movement and follow the music'),
        ] } },
      { kind: 'numbers', items: [
        { num: '60–90s', title: tx('成片长度', 'Finished length'), body: tx('够讲完一种情绪，也适合社交平台。', 'Long enough for one feeling, short enough for social media.') },
        { num: '20', title: tx('个镜头', 'Shots'), body: tx('每个 2–5 秒，分成五段。第 6 步给你完整清单。', 'Two to five seconds each, in five parts. Step 6 gives you the full list.') },
        { num: '1', title: tx('个下午', 'Afternoon'), body: tx('一位模特、一个地点、一首歌，1–2 个人就能完成。', 'One model, one location, one song. One or two people can do it.') },
      ] },
      { kind: 'note', body: tx('**实话：**第一支片子不会和香奈儿一样，但照着这 12 步做，它会明显高于一般新手作品。重要性排序是：光线 > 造型 > 运动 > 相机。钱和精力也按这个顺序花。', '**Honestly:** your first film will not match Chanel, but following these 12 steps will put it well above typical beginner work. In order of importance: light, styling, movement, camera. Spend your money and effort in that order.') },
    ],
    checklist: [
      tx('我能说出决定质感的五件事', 'I can name the five things that decide the look'),
      tx('确定了成片长度（60–90 秒）', 'I have set the finished length (60–90 seconds)'),
      tx('确定了画幅：16:9 横版为主，另剪一条 9:16 竖版', 'I have set the format: 16:9 as the main film, plus a 9:16 vertical cut'),
      tx('选好了拍摄日期和一个备用日期', 'I have picked a shoot date and a backup date'),
    ],
  },
  {
    id: 'idea', phase: 'before', poster: '33320', pillars: ['styling'],
    title: tx('创意与参考', 'Idea & references'),
    lead: tx('时尚短片不需要剧情，它需要一种情绪，从第一个镜头保持到最后一个。', 'A fashion film does not need a plot. It needs one feeling, held from the first shot to the last.'),
    time: tx('1–2 个晚上', 'One or two evenings'),
    blocks: [
      { kind: 'points', numbered: true, title: tx('先写下这四行', 'Write these four lines first'), items: [
        tx('**一句话：**例如“一个女人在森林边的草地上，独自度过一个缓慢的金色下午。”', '**One sentence:** for example, “A woman spends a slow golden afternoon alone in a meadow at the edge of a forest.”'),
        tx('**三个情绪词：**例如 安静、温暖、自由。之后每个决定都拿它们来检验。', '**Three mood words:** for example quiet, warm, free. Test every later decision against them.'),
        tx('**三到四个颜色：**草地的绿、阳光的金，再加服装的一到两个颜色（见第 4 步）。', '**Three or four colours:** the green of the meadow, the gold of the light, plus one or two for the wardrobe (see step 4).'),
        tx('**一首歌：**现在就选。歌的速度决定了走路的速度、运镜的速度和剪辑的节奏。', '**One song:** choose it now. Its tempo sets the pace of her walk, your camera moves and the edit.'),
      ] },
      { kind: 'custom', id: 'films' },
      { kind: 'points', numbered: true, title: tx('怎样看参考片（每支 15 分钟）', 'How to study a reference (15 minutes each)'), items: [
        tx('正常看一遍，只记感受。', 'Watch it once normally and note only how it feels.'),
        tx('关掉声音再看一遍，数一数有多少个镜头、每个大概几秒。', 'Watch again with the sound off. Count the shots and roughly how long each one lasts.'),
        tx('截下 6–10 个你最喜欢的画面。', 'Screenshot the six to ten frames you like most.'),
        tx('给每张截图写三件事：光从哪里来、景别是什么、她在做什么。', 'For each frame write three things: where the light comes from, the shot size, and what she is doing.'),
      ] },
      { kind: 'note', body: tx('**情绪板：**凑 12–20 张图，光线、动作、服装、细节各四张左右。拍摄前发给模特，她看一眼就知道你要什么，比任何解释都快。', '**Moodboard:** collect 12–20 images, about four each for light, action, wardrobe and detail. Send it to the model before the day; one look tells her what you want faster than any explanation.') },
      { kind: 'tools', items: [{ tool: 'films', note: tx('全部样片，可以直接在卡片里播放', 'Every reference film, playable right in its card') }] },
    ],
    checklist: [
      tx('写好了一句话创意', 'The one-sentence idea is written'),
      tx('定了三个情绪词', 'Three mood words are chosen'),
      tx('定了色板', 'The palette is chosen'),
      tx('选好了音乐，并确认可以商用（见第 11 步）', 'The song is chosen and cleared for commercial use (see step 11)'),
      tx('看了三支参考片并截图', 'Three reference films are studied and screenshotted'),
      tx('情绪板已发给模特', 'The moodboard is sent to the model'),
    ],
  },
  {
    id: 'scout', phase: 'before', poster: '28745', pillars: ['light'],
    title: tx('勘景', 'Location scouting'),
    lead: tx('场地替你完成一半的工作。一定要在计划拍摄的同一个时间去看。', 'The location does half the work for you. Visit it at the exact time of day you plan to shoot.'),
    time: tx('半天', 'Half a day'),
    blocks: [
      { kind: 'cards', title: tx('好的草地长什么样', 'What a good meadow looks like'), items: [
        { title: tx('背后有树林', 'A forest edge behind'), body: tx('深色的树做背景，逆光里的头发和裙边才会发亮，画面也有了纵深。', 'Dark trees behind her make backlit hair and fabric glow, and give the frame depth.') },
        { title: tx('草到膝盖或更高', 'Grass to the knee or higher'), body: tx('可以当前景透过去拍，也能遮住杂乱的地面。有野花更好。', 'It becomes foreground to shoot through and hides messy ground. Wildflowers are a bonus.') },
        { title: tx('西边开阔', 'Open to the west'), body: tx('低角度的夕阳要能照进来。西边有山或高树，黄金时刻会提前结束。', 'The low sun has to reach the meadow. A hill or tall trees to the west end golden hour early.') },
        { title: tx('背景干净', 'A clean background'), body: tx('没有电线、汽车、房子、标牌和颜色鲜艳的东西。', 'No power lines, cars, buildings, signs or brightly coloured objects.') },
        { title: tx('有后退的空间', 'Room to back up'), body: tx('能退开 20–30 米，才能用 85mm 拍全身，把背景压近。', 'You need 20–30 metres to shoot full-length on an 85mm and pull the background close.') },
        { title: tx('安静、好到达', 'Quiet and easy to reach'), body: tx('离停车点近（你要搬器材），路人少。', 'Close to parking, since you carry the gear, and with few passers-by.') },
      ] },
      { kind: 'segments', tone: 'light', title: tx('一天里的光', 'Light through the day'), items: [
        { label: tx('正午', 'Midday'), span: 3, range: tx('日落前 3 小时以上', 'More than 3 h before sunset'), note: tx('顶光，眼窝发黑。不拍人，用来搬器材和化妆。', 'Overhead light and dark eye sockets. Do not film people; carry gear and do makeup.') },
        { label: tx('下午', 'Afternoon'), span: 4, range: tx('日落前 3–1 小时', '3 to 1 h before sunset'), note: tx('在林边逆光拍大景、中景和细节。', 'Backlit wides, mediums and details along the forest edge.') },
        { label: tx('黄金时刻', 'Golden hour'), span: 3, range: tx('日落前最后 1 小时', 'The last hour before sunset'), note: tx('全片最美的光，只留给主镜头。', 'The best light of the day. Keep it for the hero shots.') },
        { label: tx('蓝调时刻', 'Blue hour'), span: 1, range: tx('日落后 20 分钟', '20 min after sunset'), note: tx('剪影、空镜、环境声。', 'Silhouettes, cutaways and nature sound.') },
      ] },
      { kind: 'points', title: tx('勘景时要做的事', 'On the scouting visit'), items: [
        tx('用太阳轨迹 App 查日落的时间和方向（巧摄 PlanIt、Sun Seeker、PhotoPills，或免费的 SunCalc.org）。', 'Check the time and direction of sunset with a sun app (PhotoPills, Sun Seeker, Sun Surveyor, or the free SunCalc.org).'),
        tx('站到模特要站的位置，看太阳在哪里、影子朝哪边。', 'Stand where the model will stand and note where the sun is and which way shadows fall.'),
        tx('用手机拍下 5–6 个点：开阔草地、林边、小路、高草丛、一棵低枝的树、林子里的一块光斑。', 'Photograph five or six spots on your phone: open meadow, forest edge, a path, tall grass, a tree with low branches, a patch of light in the woods.'),
        tx('把这些照片交给 AI 拍摄教练，它会给每个点建议镜头和参数。', 'Give those photos to the AI photo coach; it suggests shots and settings for each spot.'),
        tx('在地图上标出每个点和拍摄顺序，顺便看看地面：有没有积水、坑洼。', 'Mark each spot and the shooting order on a map, and check the ground for water and holes.'),
      ] },
      { kind: 'points', title: tx('许可与安全', 'Permission and safety'), items: [
        tx('**公园：**小团队拍摄一般没问题，但先查规定；商业拍摄和无人机常常需要许可。', '**Parks:** a small crew is usually fine, but check the rules; commercial shoots and drones often need a permit.'),
        tx('**私人土地：**先征得主人同意。', '**Private land:** ask the owner first.'),
        tx('**蜱虫和蚊虫：**工作人员穿长裤长袜，带驱虫喷雾，结束后互相检查。', '**Ticks and insects:** crew in long trousers and socks, bring repellent, and check each other afterwards.'),
        tx('**随身带：**水、防晒、小急救包、一块毯子，以及给模特换装用的遮挡。', '**Bring:** water, sunscreen, a small first-aid kit, a blanket, and some cover for the model to change behind.'),
        tx('**天气：**薄云反而好拍（光很柔）；大雨不行，所以要有备用日期。', '**Weather:** thin cloud is good (soft light); heavy rain is not, which is why you have a backup date.'),
      ] },
      { kind: 'tools', items: [{ tool: 'coach', note: tx('上传勘景照片，得到 3–5 个具体镜头', 'Upload a scouting photo and get 3–5 specific shots') }] },
    ],
    checklist: [
      tx('在计划拍摄的时间去过现场', 'I visited at the time I plan to shoot'),
      tx('记下了日落时间和太阳方向', 'Sunset time and sun direction are noted'),
      tx('拍了 5–6 个机位的照片并排好顺序', 'Five or six spots are photographed and put in order'),
      tx('背景里没有电线、车和房子', 'The background has no power lines, cars or buildings'),
      tx('确认了拍摄许可', 'Permission is checked'),
      tx('准备了驱虫、水和急救包', 'Repellent, water and a first-aid kit are ready'),
    ],
  },
  {
    id: 'wardrobe', phase: 'before', poster: '47673', pillars: ['styling'],
    title: tx('服装与妆发', 'Wardrobe, hair & makeup'),
    lead: tx('在屏幕上，衣服占了画面的一半。挑衣服看两点：动起来好不好看，颜色放在绿色里好不好看。', 'On screen the outfit is half the picture. Choose clothes for how they move and for how their colour sits against green.'),
    time: tx('提前一周准备', 'Start a week ahead'),
    blocks: [
      { kind: 'custom', id: 'palette' },
      { kind: 'cards', title: tx('面料', 'Fabric'), items: [
        { title: tx('会飘的', 'Fabric that flows'), body: tx('雪纺、真丝、缎面、薄棉、亚麻。有风就动，薄料在逆光里会透光发亮。', 'Chiffon, silk, satin, light cotton, linen. It moves in any breeze, and thin cloth glows when backlit.') },
        { title: tx('有质感的', 'Fabric with texture'), body: tx('针织、蕾丝、粗亚麻。特写镜头里很好看。', 'Knit, lace, heavy linen. These look rich in close-ups.') },
        { title: tx('要避开的', 'Fabric to avoid'), body: tx('硬挺发亮的化纤、容易起深褶的料子、大 logo。', 'Stiff, shiny synthetics, anything that creases deeply, and large logos.') },
      ] },
      { kind: 'points', numbered: true, title: tx('三套造型就够了', 'Three looks are plenty'), items: [
        tx('**主打造型：**奶油色或白色的长裙，留给黄金时刻的大景和运动镜头。', '**The hero look:** a long cream or white dress, kept for the golden-hour wides and movement shots.'),
        tx('**对比造型：**有结构的一套，比如宽松西装或针织配长裤，颜色用铁锈红或黑色。拍到来、漫步和中景。', '**The contrast look:** something structured, such as an oversized blazer or knit with trousers, in rust or black. For the arrival, the wander and medium shots.'),
        tx('**配饰：**帽子、丝巾、首饰、包、靴子或赤脚。特写镜头靠它们。', '**Accessories:** a hat, scarf, jewellery, a bag, boots or bare feet. The close-ups depend on these.'),
      ] },
      { kind: 'points', title: tx('妆发', 'Hair and makeup'), items: [
        tx('头发披着或松松地扎，让风能吹动。带梳子、发夹和少量定型喷雾。', 'Hair down or loosely tied so the wind can move it. Bring a brush, clips and a little hairspray.'),
        tx('自然妆，底妆要哑光：4K 画面里油光看起来像出汗。', 'Natural makeup with a matte base: in 4K, shine reads as sweat.'),
        tx('眉毛和唇色比日常稍重一点，Log 画面会把一切拍得偏淡。', 'Brows and lips slightly stronger than everyday, because log footage flattens everything.'),
        tx('指甲干净、颜色中性：手会出现在很多特写里。', 'Clean nails in a neutral colour: her hands will be in many close-ups.'),
        tx('前一晚把衣服熨好挂起来。带粘毛器、别针和夹子（从背后把松的地方夹紧）。', 'Steam the clothes the night before and hang them. Bring a lint roller, safety pins and clips to tighten loose fabric from behind.'),
      ] },
      { kind: 'note', body: tx('**先试拍：**提前用手机在公园里拍一下这几套衣服。颜色和透明度在镜头里和肉眼看到的不一样，浅色薄料下面要穿肤色内衣。', '**Test first:** film the outfits on your phone in a park beforehand. Colour and transparency look different on camera than to the eye, and thin pale fabric needs skin-tone underwear beneath it.') },
    ],
    checklist: [
      tx('选好了 2–3 套造型，颜色都在色板里', 'Two or three looks are chosen, all inside the palette'),
      tx('没有 logo、细条纹和荧光色', 'No logos, fine stripes or neon'),
      tx('衣服已熨好，装进防尘袋', 'Clothes are steamed and in a garment bag'),
      tx('和模特确认了妆发方案', 'The hair and makeup plan is agreed with the model'),
      tx('备好了别针、夹子、粘毛器、散粉和吸油纸', 'Pins, clips, a lint roller, powder and blotting paper are packed'),
      tx('备好了道具：帽子、丝巾、花或一本书', 'Props are packed: a hat, a scarf, flowers or a book'),
    ],
  },
  {
    id: 'settings', phase: 'before', poster: '962', pillars: ['image'],
    title: tx('器材与视频参数', 'Gear & video settings'),
    lead: tx('目标：干净、流畅、能调色的素材。这是“看起来贵”的技术那一半。', 'The goal: clean, smooth footage that can be graded. This is the technical half of looking expensive.'),
    time: tx('一次 30 分钟的练习', 'One 30-minute practice session'),
    blocks: [
      { kind: 'custom', id: 'kits' },
      { kind: 'table', title: tx('参数卡', 'The settings card'), head: [tx('项目', 'Setting'), tx('怎么设', 'Use'), tx('为什么', 'Why')], rows: [
        [tx('分辨率', 'Resolution'), tx('4K（UHD）', '4K (UHD)'), tx('后期可以裁切和重新构图，在手机上看也更锐。', 'Leaves room to crop and reframe, and looks sharper even on a phone.')],
        [tx('帧率', 'Frame rate'), tx('正常镜头 25（或 24）；慢动作 50/60；头发和裙摆 100/120', '25 (or 24) for normal shots; 50/60 for slow motion; 100/120 for hair and fabric'), tx('放慢的动作是时尚片“梦幻感”的来源。', 'Slowed movement is where the dreamy feel of a fashion film comes from.')],
        [tx('快门', 'Shutter'), tx('帧率的两倍：25 帧用 1/50，50 帧用 1/100', 'Double the frame rate: 1/50 at 25 fps, 1/100 at 50 fps'), tx('动态模糊自然。快门太快，动作会一卡一卡，显得廉价。', 'Gives natural motion blur. A faster shutter makes movement stutter and look cheap.')],
        [tx('光圈', 'Aperture'), tx('拍人 f/2–f/2.8；大景 f/4–f/5.6', 'f/2–f/2.8 for people; f/4–f/5.6 for wide landscapes'), tx('背景柔和，脸上又足够清楚。', 'A soft background with enough sharpness across her face.')],
        [tx('ND 滤镜', 'ND filter'), tx('可变 ND，减 2–5 档', 'A variable ND, 2–5 stops'), tx('白天要同时保住 1/50 快门和大光圈，只能靠它。**这是新手最常漏掉的一件事。**', 'In daylight it is the only way to keep both a 1/50 shutter and a wide aperture. **This is the thing beginners most often skip.**')],
        [tx('感光度', 'ISO'), tx('相机的原生 ISO（普通模式多为 100，Log 模式多为 640–800）', 'The camera’s base ISO (usually 100, or 640–800 in log)'), tx('噪点最少。', 'The least noise.')],
        [tx('色彩模式', 'Picture profile'), tx('10-bit Log（S-Log3、V-Log、C-Log、F-Log、N-Log）。只有 8-bit 的相机改用平坦模式', '10-bit log (S-Log3, V-Log, C-Log, F-Log, N-Log). On an 8-bit camera use a flat profile instead'), tx('保住天空的高光，把调色留到后期。', 'Holds the highlights in the sky and leaves the colour for later.')],
        [tx('白平衡', 'White balance'), tx('手动 5600K 左右，不要用自动', 'Manual, around 5600K; never auto'), tx('自动白平衡每个镜头都在变，颜色对不上。', 'Auto white balance drifts between shots, so colours will not match.')],
        [tx('曝光', 'Exposure'), tx('看斑马纹和直方图。Log 下比正常亮约 1 档，皮肤和天空都不能过曝', 'Use zebras and the histogram. In log, expose about 1 stop brighter, never clipping skin or sky'), tx('偏亮的 Log 素材很干净；欠曝的 Log 提亮后全是噪点。', 'Bright log footage cleans up well; underexposed log turns noisy when lifted.')],
        [tx('对焦', 'Focus'), tx('运动镜头用人脸 / 眼部自动对焦，细节镜头用手动', 'Face or eye autofocus for movement, manual for details'), tx('跑焦是镜头作废最常见的原因。', 'Missed focus is the most common reason a shot gets thrown away.')],
      ] },
      { kind: 'custom', id: 'shutter' },
      { kind: 'points', title: tx('每种镜头用哪个焦段', 'Which lens for which shot'), items: [
        tx('**24–35mm：**交代环境的大景，和稳定器跟拍。', '**24–35mm:** wide shots that show the place, and gimbal follows.'),
        tx('**50mm：**中景，最接近人眼的自然视角。', '**50mm:** medium shots, the most natural view.'),
        tx('**85mm：**人像和细节。把背景拉近、虚化，前景的草变成柔和的色块。', '**85mm:** portraits and details. It pulls the background close and blurs it, and turns foreground grass into soft colour.'),
        tx('APS-C 相机要乘以 1.5：一支 35mm 镜头拍出来像 50mm。', 'On an APS-C camera multiply by 1.5: a 35mm lens behaves like a 50mm.'),
      ] },
      { kind: 'note', body: tx('**拍摄日之前一定要练一次：**去公园，把参数卡从头设一遍，拍朋友走路，回家在电脑上看。重点练两件事：转 ND 来调亮度（而不是动快门），以及在正常和慢动作之间切换。把两套参数存进自定义模式（比如 C1 = 25 帧，C2 = 100 帧），现场一拨就到位。', '**Practise once before the shoot day:** go to a park, set everything on the card from top to bottom, film a friend walking, then watch it on a computer. Practise two things: turning the ND to control brightness (instead of touching the shutter), and switching between normal and slow motion. Save both set-ups to custom modes (say C1 = 25 fps, C2 = 100 fps) so one turn of the dial gets you there on set.') },
    ],
    checklist: [
      tx('ND 滤镜已装在镜头上', 'The ND filter is on the lens'),
      tx('快门 = 帧率的两倍', 'Shutter is double the frame rate'),
      tx('白平衡锁定在 5600K 左右', 'White balance is locked near 5600K'),
      tx('Log 或平坦模式已打开', 'Log or the flat profile is on'),
      tx('斑马纹已打开', 'Zebras are on'),
      tx('自定义模式已存好：C1 正常、C2 慢动作', 'Custom modes are saved: C1 normal, C2 slow motion'),
      tx('存储卡已在相机里格式化，电池全部充满', 'Cards are formatted in the camera and all batteries are charged'),
      tx('练习时拍的素材已在电脑上看过', 'I have watched my practice footage on a computer'),
    ],
  },
  {
    id: 'shots', phase: 'before', poster: '21234', pillars: ['motion'],
    title: tx('镜头清单与分镜', 'Shot list & storyboard'),
    lead: tx('把每个镜头提前写在纸上。这样到了现场，你只需要想两件事：光和模特。', 'Plan every shot on paper, so that on the day you only have to think about two things: the light and the model.'),
    time: tx('一个晚上', 'One evening'),
    blocks: [
      { kind: 'segments', tone: 'story', title: tx('五段结构（约 75 秒）', 'Five parts (about 75 seconds)'), items: shotParts.map((part, index) => ({ label: part.title, span: part.seconds, range: tx(`约 ${part.seconds} 秒 · ${planShots.filter((shot) => shot.part === index).length} 个镜头`, `About ${part.seconds} s · ${planShots.filter((shot) => shot.part === index).length} shots`), note: part.mood })) },
      { kind: 'custom', id: 'shotlist' },
      { kind: 'points', title: tx('覆盖规则', 'The coverage rule'), items: [
        tx('每个动作拍五种：**全景、中景、特写、细节、空镜**。有了这五种，怎么剪都接得上。', 'Film every action five ways: **wide, medium, close-up, detail, cutaway**. With all five, any edit will cut together.'),
        tx('每条至少录 10 秒。动作开始前和结束后各多录 3 秒，留给剪辑。', 'Record at least 10 seconds per take, with 3 extra seconds before and after the action for the edit.'),
        tx('重要的动作，正常速度和慢动作各拍一遍。', 'Shoot important actions once at normal speed and once in slow motion.'),
      ] },
      { kind: 'points', title: tx('让剪辑顺畅的三条规则', 'Three rules for a smooth edit'), items: [
        tx('相邻两个镜头的景别要不同：全景后面接特写，不要全景接全景。', 'Neighbouring shots differ in size: follow a wide with a close-up, never a wide with a wide.'),
        tx('同一段里，她在画面中朝同一个方向走（比如一直从左往右）。', 'Within one part she moves the same way across the screen, for example always left to right.'),
        tx('每个镜头里都有一点运动：人在动、镜头在动，或者风在动。', 'Every shot has some movement: hers, the camera’s, or the wind’s.'),
      ] },
      { kind: 'tools', items: [
        { tool: 'storyboard', note: tx('20 个镜头、五段结构，每格都有画面示意', '20 shots in five parts, with a drawn frame for each') },
        { tool: 'camera', note: tx('每种运镜的 3D 预演和做法', '3D previews of each camera move and how to do it') },
      ] },
    ],
    checklist: [
      tx('镜头清单已保存到手机（离线可看）', 'The shot list is saved on my phone for offline use'),
      tx('每个镜头都有景别、焦段、运镜和帧率', 'Every shot has a size, a lens, a move and a frame rate'),
      tx('镜头已按机位和光线分成 A–D 四段', 'Shots are grouped into blocks A–D by spot and light'),
      tx('标出了留给黄金时刻的主镜头', 'The hero shots for golden hour are marked'),
      tx('模特看过分镜', 'The model has seen the storyboard'),
    ],
  },
  {
    id: 'day', phase: 'day', poster: '47163', pillars: ['light'],
    title: tx('拍摄日时间表与通告单', 'Timeline & call sheet'),
    lead: tx('所有安排都从日落时间往回倒推。最好的光在最后，而且一分钟也延长不了。', 'Everything is scheduled backwards from sunset. The best light comes last, and it cannot be extended by a minute.'),
    time: tx('拍摄前一天', 'The day before'),
    blocks: [
      { kind: 'custom', id: 'schedule' },
      { kind: 'note', body: tx('**拍摄顺序不等于故事顺序。**按光线和造型来拍：同一个机位、同一套衣服的镜头一口气拍完。上面每一段都写了对应的镜头编号。', '**Shooting order is not story order.** Shoot by light and outfit: finish every shot at one spot in one outfit before moving on. Each block above lists its shot numbers.') },
      { kind: 'points', title: tx('通告单（前一天发给所有人）', 'The call sheet (send it to everyone the day before)'), items: [
        tx('日期、集合时间、日落时间、天气预报', 'Date, meeting time, sunset time and the forecast'),
        tx('地点的地图定位和停车位置', 'A map pin for the location and where to park'),
        tx('造型清单和先后顺序', 'The list of looks, in order'),
        tx('谁带什么', 'Who brings what'),
        tx('所有人的电话', 'Everyone’s phone number'),
        tx('最近的洗手间和可以避雨的地方', 'The nearest toilet and somewhere to shelter'),
        tx('备用日期', 'The backup date'),
      ] },
    ],
    checklist: [
      tx('通告单已发出', 'The call sheet is sent'),
      tx('相机、镜头、ND 滤镜', 'Camera, lenses and the ND filter'),
      tx('电池 3 块全部满电，存储卡 2 张已格式化', 'Three charged batteries and two formatted cards'),
      tx('稳定器已调平、充满电；三脚架', 'The gimbal is balanced and charged; the tripod'),
      tx('反光板', 'The reflector'),
      tx('音箱，歌单已下载到本地', 'The speaker, with the playlist downloaded'),
      tx('服装、鞋、配饰和道具', 'Outfits, shoes, accessories and props'),
      tx('妆发包、别针、夹子', 'The hair and makeup kit, pins and clips'),
      tx('毯子、水、零食、驱虫、防晒、急救包', 'A blanket, water, snacks, repellent, sunscreen and first aid'),
      tx('充电宝、镜头布', 'A power bank and a lens cloth'),
      tx('备份用的电脑或移动硬盘', 'A laptop or a portable drive for the backup'),
    ],
  },
  {
    id: 'direct', phase: 'day', poster: '15118', pillars: ['motion', 'styling'],
    title: tx('引导没有经验的模特', 'Directing someone who isn’t a model'),
    lead: tx('僵硬的摆拍是时尚视频显得业余的头号原因。不要让她摆姿势，给她一件事去做。', 'Stiff posing is the main thing that makes fashion video look amateur. Do not ask for poses. Give her something to do.'),
    time: tx('拍摄现场', 'On set'),
    blocks: [
      { kind: 'pairs', title: tx('把指令换成动作', 'Turn instructions into actions'), head: [tx('不要说', 'Instead of'), tx('改成说', 'Say')], rows: [
        [tx('“自然一点。”', '“Look natural.”'), tx('“走向那棵树，走到一半，回头从左肩看过来。”', '“Walk to that tree and, halfway there, look back over your left shoulder.”')],
        [tx('“摆个姿势。”', '“Pose.”'), tx('“手慢慢掠过草尖，一直走。”', '“Run your hand slowly along the top of the grass and keep walking.”')],
        [tx('“笑一下。”', '“Smile.”'), tx('“闭上眼睛，感受一下太阳，再慢慢睁开。”', '“Close your eyes, feel the sun, then open them slowly.”')],
        [tx('“优雅一点。”', '“Be elegant.”'), tx('“再慢一半，像在水里一样。”', '“Half that speed, as if you were under water.”')],
        [tx('“手放自然点。”', '“Relax your hands.”'), tx('“把头发别到耳后。”“一只手提起裙摆。”', '“Tuck your hair behind your ear.” “Gather the dress in one hand.”')],
      ] },
      { kind: 'cards', title: tx('十个屡试不爽的动作', 'Ten actions that always work'), items: [
        { title: tx('走远，再回头', 'Walk away, glance back'), body: tx('背对镜头走，数到五回头。', 'Walk away from the camera and look back on a count of five.') },
        { title: tx('慢慢转身', 'A slow turn'), body: tx('头先转，身体再跟上，裙摆会自己画一个圈。', 'The head turns first and the body follows; the dress draws its own circle.') },
        { title: tx('手掠过草尖', 'Hand through the grass'), body: tx('边走边做，手指放松张开。', 'While walking, fingers loose and open.') },
        { title: tx('拨头发', 'Hair'), body: tx('别到耳后，或者甩一下头。', 'A tuck behind the ear, or one toss of the head.') },
        { title: tx('摘一朵花', 'Pick a flower'), body: tx('蹲下、摘、闻，三个镜头都有了。', 'Crouch, pick, smell: that is three shots already.') },
        { title: tx('仰头闭眼', 'Face to the sky'), body: tx('对着光的方向，呼一口气。', 'Toward the light, with one long breath out.') },
        { title: tx('坐进草里', 'Sit into the grass'), body: tx('慢慢坐下，整理一下裙子。', 'Sit down slowly and arrange the dress.') },
        { title: tx('整理衣服', 'Adjust the clothes'), body: tx('袖口、领子、帽檐。手有事做，人就放松。', 'A sleeve, a collar, a hat brim. Busy hands relax the whole body.') },
        { title: tx('转一圈', 'One spin'), body: tx('只转一圈，结束时看向远处。', 'Only one, ending with a look into the distance.') },
        { title: tx('迎面走来', 'Walk toward the camera'), body: tx('眼睛看镜头旁边，不看镜头。', 'Looking just past the lens, not into it.') },
      ] },
      { kind: 'points', title: tx('现场的习惯', 'Habits on set'), items: [
        tx('用音箱放她喜欢的歌，节奏和成片的音乐接近。', 'Play music she likes on the speaker, at a tempo close to the film’s song.'),
        tx('拍到好的一条，马上给她看回放。信心上来得很快。', 'After a good take, show her the playback straight away. Confidence builds fast.'),
        tx('只说肯定的话：“这个很好，再多一点”，不说“不对”。', 'Direct with positives: “that’s lovely, more of that”, never “no”.'),
        tx('自己先把动作做一遍给她看。', 'Show her the movement yourself first.'),
        tx('动作之间不要停机，最好的瞬间常常出现在两个动作中间。', 'Keep rolling between actions; the best moments often happen in between.'),
        tx('每个动作拍三遍：正常、更慢、“再来一条随便玩”。', 'Film each action three times: normal, slower, and “one more just for fun”.'),
      ] },
      { kind: 'points', title: tx('不靠脸也能拍得美', 'Beauty that does not depend on the face'), items: [
        tx('背影、侧脸、手、逆光里的头发、风里的衣料、大环境里的小人影、剪影、透过前景拍。', 'Back views, profiles, hands, backlit hair, fabric in the wind, a small figure in a big landscape, silhouettes, and shots through foreground.'),
        tx('这些镜头对新手模特最友好，也恰好是品牌片最常用的。', 'These are the kindest shots for a first-time model, and they happen to be the ones brand films use most.'),
      ] },
      { kind: 'tools', items: [
        { tool: 'actions', note: tx('真实动作参考片段，每段都有可以直接说的引导语', 'Real action clips, each with a line you can say out loud') },
        { tool: 'tips', note: tx('构图、光线和“不靠脸的美”的现场速查', 'On-set tips for composition, light and beauty without the face') },
      ] },
    ],
    checklist: [
      tx('提前和模特过了一遍这十个动作', 'I went through the ten actions with the model beforehand'),
      tx('歌单已下载到本地', 'The playlist is downloaded'),
      tx('每个动作我都能用一句话说清楚', 'I can give each direction in one sentence'),
      tx('至少给她看了两次回放', 'I showed her playback at least twice'),
      tx('关键动作都拍了三遍', 'Key actions were filmed three times'),
    ],
  },
  {
    id: 'technique', phase: 'day', poster: '49324', pillars: ['light', 'motion', 'image'],
    title: tx('现场拍摄技巧', 'Shooting technique'),
    lead: tx('这支片子里几乎所有镜头，都靠下面六个技巧撑起来。', 'Six techniques carry almost every shot in this film.'),
    time: tx('拍摄现场', 'On set'),
    blocks: [
      { kind: 'clips', title: tx('六个技巧', 'The six techniques'), items: [
        { clip: '47163', title: tx('逆光与轮廓光', 'Backlight and rim light'), body: tx('让太阳在她身后，头发和衣服的边缘会被勾出一圈光。', 'Put the sun behind her and it draws a line of light around her hair and clothes.'), how: [
          tx('太阳放在她身后偏一侧，刚好在画面外，或者被她的头、树干挡住。', 'Keep the sun behind her and to one side, just out of frame or hidden by her head or a tree trunk.'),
          tx('按脸来曝光：脸要看得清，背景亮一些没关系，但不能死白。', 'Expose for her face: it must read clearly; the background can run bright but not pure white.'),
          tx('镜头前有光晕发灰时，用手或遮光罩挡一下镜头上方。', 'If flare turns the picture grey, shade the top of the lens with your hand or the hood.'),
        ] },
        { title: tx('用反光板补脸', 'Fill her face with a reflector'), body: tx('逆光时脸在阴影里，把光弹回去一点。', 'In backlight her face is in shadow; bounce a little light back into it.'), how: [
          tx('用白色那一面，离她 1–2 米，放在胸口高度，朝着太阳。', 'Use the white side, 1–2 metres from her at chest height, facing the sun.'),
          tx('银色面在阳光下太刺眼；金色面只在日落时用。', 'The silver side is too harsh in sunlight; use the gold side only at sunset.'),
          tx('没有助手：把反光板靠在包上，或者让她站在浅色地面旁边。', 'No assistant: lean it against a bag, or stand her beside pale ground.'),
        ] },
        { clip: '962', title: tx('透过前景拍', 'Shoot through foreground'), body: tx('让草、叶子或花挡在镜头边缘。画面一有层次，马上像电影。', 'Let grass, leaves or flowers sit at the edge of the lens. Depth is what makes a frame look like cinema.'), how: [
          tx('用 85mm、f/2–f/2.8，前景离镜头 5–20 厘米。', 'Use 85mm at f/2–f/2.8, with the foreground 5–20cm from the lens.'),
          tx('前景只占画面的一个角或一条边，虚成一团颜色。', 'The foreground covers only a corner or an edge, blurred into soft colour.'),
          tx('自己用手拿一枝草在镜头前也可以。', 'Holding a stem of grass in front of the lens yourself works too.'),
        ] },
        { clip: '33320', title: tx('头发和衣料用慢动作', 'Slow motion for hair and fabric'), body: tx('把两三秒的瞬间拉长：甩头、转圈、奔跑。', 'It stretches a two-second moment: a hair toss, a spin, a run.'), how: [
          tx('100 或 120 帧，快门 1/200–1/250。', 'Shoot 100 or 120 fps with the shutter at 1/200–1/250.'),
          tx('高帧率需要更多光：把 ND 转亮一些。', 'High frame rates need more light, so turn the ND brighter.'),
          tx('只用在几个瞬间上。全片都是慢动作，反而没有重点。', 'Use it for a few moments only. A film that is all slow motion has no peak.'),
        ] },
        { clip: '49324', title: tx('稳定器只做四种运动', 'Four gimbal moves, no more'), body: tx('从身后跟、在前面倒退引导、带前景的横移、缓慢推近。', 'Follow behind, lead from in front walking backwards, truck sideways past foreground, and a slow push-in.'), how: [
          tx('膝盖微弯，脚跟先着地，比你觉得该有的速度再慢一半。', 'Bend your knees, land on your heels, and move at half the speed that feels right.'),
          tx('每条走 10 秒。倒退走时让同伴扶着你。', 'Walk for 10 seconds per take. When walking backwards, have someone guide you.'),
          tx('没有稳定器：站定、手肘夹紧，用 50 帧拍再放慢，抖动会小很多。', 'No gimbal: stand still with elbows tucked in and shoot at 50 fps, then slow it down; the shake nearly disappears.'),
        ] },
        { clip: '47673', title: tx('细节镜头', 'Detail shots'), body: tx('手、面料、首饰、踩在草里的脚。它们让一支片子显得“完整”。', 'Hands, fabric, jewellery, feet in the grass. These are what make a film feel finished.'), how: [
          tx('85mm、f/2.8，每条稳稳地拍 5–8 秒。', 'Use 85mm at f/2.8 and hold each one steady for 5–8 seconds.'),
          tx('每换一个机位，就补两个细节和一个空镜。', 'At every new spot, add two details and one cutaway.'),
          tx('至少拍够十个。剪辑时你会感谢自己。', 'Get at least ten. You will thank yourself in the edit.'),
        ] },
      ] },
      { kind: 'custom', id: 'reflector' },
      { kind: 'points', numbered: true, title: tx('每条拍完，花 10 秒检查', 'After every take, a 10-second check'), items: [
        tx('**焦点：**回放时放大看眼睛。', '**Focus:** zoom in on her eyes in playback.'),
        tx('**曝光：**看斑马纹，皮肤没有过曝。', '**Exposure:** check the zebras; her skin is not clipped.'),
        tx('**画面：**地平线是平的，边缘没有杂物。', '**Frame:** the horizon is level and nothing ugly sits at the edges.'),
        tx('**再来一条：**“很好，再来一条，更慢一点。”', '**One more:** “Lovely. One more, a little slower.”'),
      ] },
      { kind: 'pairs', title: tx('光变了怎么办', 'When the light changes'), head: [tx('情况', 'What happens'), tx('做法', 'What to do')], rows: [
        [tx('太阳还太硬', 'The sun is still harsh'), tx('让她站到树荫边缘，背后是明亮的草地；或者只拍逆光。', 'Stand her at the edge of the shade with the bright meadow behind, or shoot backlight only.')],
        [tx('太阳躲进云里', 'The sun goes behind cloud'), tx('改拍特写和细节。柔光最适合拍皮肤。', 'Switch to close-ups and details. Soft light is the kindest to skin.')],
        [tx('只剩最后十分钟', 'Ten minutes of sun left'), tx('只拍剪影和大景。', 'Shoot silhouettes and wides only.')],
        [tx('天越来越暗', 'The light is fading'), tx('先把 ND 转到最亮再取下，然后开大光圈，最后才提高 ISO。', 'First turn the ND to its brightest and take it off, then open the aperture, and only then raise the ISO.')],
      ] },
      { kind: 'tools', items: [
        { tool: 'coach', note: tx('在现场拍一张照片，让 AI 告诉你这个机位怎么拍', 'Take a photo on the spot and let the AI tell you how to shoot from there') },
        { tool: 'camera', note: tx('跟拍、横移、环绕的具体做法', 'How to do follows, trucks and arcs') },
      ] },
    ],
    checklist: [
      tx('每个主镜头都有两条满意的', 'Every hero shot has two takes I am happy with'),
      tx('至少有五个慢动作瞬间', 'There are at least five slow-motion moments'),
      tx('拍了十个以上的细节和空镜', 'I shot ten or more details and cutaways'),
      tx('放大检查过主镜头的焦点', 'I checked focus on the hero shots, zoomed in'),
      tx('录了 60 秒没人说话的环境声', 'I recorded 60 seconds of nature sound with nobody talking'),
      tx('拍了一条没有人的大景，留给片名', 'I shot one empty wide for the title'),
    ],
  },
  {
    id: 'backup', phase: 'day', poster: '4629', pillars: ['image'],
    title: tx('保护素材', 'Protect your footage'),
    lead: tx('素材在只有一份的时候，等于还不存在。丢一张卡，就要把整天重拍一遍。', 'Footage that exists in only one place does not really exist yet. Losing one card means reshooting the whole day.'),
    time: tx('当晚 30 分钟', '30 minutes that night'),
    blocks: [
      { kind: 'numbers', items: [
        { num: '3', title: tx('份拷贝', 'Copies'), body: tx('原始卡之外，再拷两份。', 'Two more copies besides the original card.') },
        { num: '2', title: tx('种存储', 'Kinds of storage'), body: tx('比如电脑硬盘加一块移动硬盘。', 'For example, the laptop’s drive and a portable drive.') },
        { num: '1', title: tx('份在别处', 'Copy somewhere else'), body: tx('网盘，或者放在另一个地方的硬盘。', 'Cloud storage, or a drive kept in another place.') },
      ] },
      { kind: 'points', numbered: true, title: tx('当晚就做', 'Do this the same night'), items: [
        tx('把整张卡的文件夹原样拷到电脑，命名如 2026-05-18_草地短片/Card01。', 'Copy each card’s whole folder to the computer as it is, named like 2026-05-18_MeadowFilm/Card01.'),
        tx('再拷一份到移动硬盘。', 'Copy it again to a portable drive.'),
        tx('核对：文件数量和总大小一致，再随机打开几条看看。', 'Verify: the file count and total size match, then open a few clips at random.'),
        tx('两份都核对完之前，不要格式化存储卡。最好等片子做完再格式化。', 'Do not format the cards until both copies are verified. Better still, wait until the film is finished.'),
        tx('一周内把第三份传到网盘或放到别处。', 'Within the week, put the third copy in the cloud or in another place.'),
      ] },
      { kind: 'points', title: tx('开始剪辑前先整理', 'Organise before you edit'), items: [
        tx('建五个文件夹：01_素材、02_声音、03_音乐、04_工程、05_导出。', 'Make five folders: 01_Footage, 02_Audio, 03_Music, 04_Project, 05_Exports.'),
        tx('把所有素材完整看一遍，给喜欢的打上星标。之后只从星标里挑。', 'Watch everything once and star the takes you like. After that, choose only from the starred ones.'),
        tx('不要改相机文件夹里的文件名。', 'Do not rename files inside the camera’s folders.'),
      ] },
      { kind: 'note', body: tx('**现场的小习惯：**每拍完一段换一张卡（比如 A、B 段用一张，黄金时刻用另一张），这样一张卡出问题也不会全军覆没。拍满的卡放进单独的口袋，标签朝内。', '**A habit for the day:** change cards between blocks (one for blocks A and B, another for golden hour), so a single failed card cannot take everything. Keep full cards in a separate pocket with the label facing in.') },
    ],
    checklist: [
      tx('睡觉前已有两份拷贝，并且核对过', 'Two verified copies exist before I go to sleep'),
      tx('存储卡保持未格式化', 'The cards are still unformatted'),
      tx('一周内完成了第三份异地备份', 'The third, off-site copy is done within the week'),
      tx('建好了工程文件夹', 'The project folders are made'),
      tx('看完了全部素材并打了星标', 'I have watched all the footage and starred my selects'),
    ],
  },
  {
    id: 'edit', phase: 'after', poster: '2931', pillars: ['finish'],
    title: tx('剪辑、调色与声音', 'Edit, colour & sound'),
    lead: tx('片子是在这一步做出来的。同样的素材，剪得不好是家庭录像，剪得好就是品牌片。', 'The film is made at this step. The same footage becomes a home video in a poor edit and a brand film in a good one.'),
    time: tx('2–4 个晚上', 'Two to four evenings'),
    blocks: [
      { kind: 'cards', title: tx('用什么软件', 'Which software'), items: [
        { title: tx('DaVinci Resolve（达芬奇）', 'DaVinci Resolve'), body: tx('免费，调色工具最强。推荐用它，下面的步骤也以它为例。', 'Free, with the best colour tools. Recommended; the steps below use it as the example.') },
        { title: tx('剪映专业版 / CapCut', 'CapCut'), body: tx('最容易上手，做社交平台的竖版够用，调色能力弱一些。', 'The easiest to learn and fine for vertical social cuts, with weaker colour tools.') },
        { title: tx('Final Cut Pro / Premiere Pro', 'Final Cut Pro / Premiere Pro'), body: tx('已经在用就继续用，流程是一样的。', 'If you already use one, keep using it; the process is the same.') },
      ] },
      { kind: 'segments', tone: 'edit', title: tx('75 秒的节奏', 'The rhythm of 75 seconds'), items: [
        { label: tx('开场', 'Opening'), span: 8, range: tx('0–8 秒', '0–8 s'), note: tx('一个大景加片名，镜头长 4–5 秒。', 'One wide with the title; shots of 4–5 seconds.') },
        { label: tx('铺垫', 'Build'), span: 20, range: tx('8–28 秒', '8–28 s'), note: tx('到来与漫步，每个镜头 3–4 秒。', 'Arrive and Wander; 3–4 seconds per shot.') },
        { label: tx('细节', 'Details'), span: 20, range: tx('28–48 秒', '28–48 s'), note: tx('特写快切，每个 1.5–2.5 秒。', 'Quick close-ups of 1.5–2.5 seconds each.') },
        { label: tx('高潮', 'Peak'), span: 18, range: tx('48–66 秒', '48–66 s'), note: tx('音乐最强处，慢动作主镜头。', 'The strongest part of the song, with the slow-motion hero shots.') },
        { label: tx('收尾', 'Close'), span: 9, range: tx('66–75 秒', '66–75 s'), note: tx('剪影、远景、片尾字幕。', 'Silhouette, wide, end title.') },
      ] },
      { kind: 'points', numbered: true, title: tx('按这个顺序剪', 'Edit in this order'), items: [
        tx('新建 4K、25 帧的时间线，和拍摄时一致。', 'Create a 4K, 25 fps timeline that matches how you shot.'),
        tx('**先放音乐**，标出重拍和段落变化的位置。', '**Lay the music first** and mark the strong beats and section changes.'),
        tx('把星标素材按五段顺序排上去。第一版会是成片的两倍长，这很正常。', 'Place your starred takes in the five-part order. The first pass will be twice the final length, which is normal.'),
        tx('**在动作中切：**动作开始之后进，动作结束之前出。', '**Cut on movement:** come in after the action has started and leave before it ends.'),
        tx('切点对上音乐的拍子，但不是每一拍都切。每次切换都换一个景别。', 'Land cuts on the beat, though not on every beat. Change shot size at every cut.'),
        tx('狠心修剪：犹豫要不要留的，就剪短。多数镜头在 1.5–4 秒之间。', 'Trim hard: if you hesitate over a shot, shorten it. Most shots last 1.5–4 seconds.'),
        tx('慢动作要把 50 或 100 帧的素材“解释为 25 帧”，不要把 25 帧的素材硬拉慢。', 'For slow motion, interpret the 50 or 100 fps clips as 25 fps. Never stretch footage that was shot at 25.'),
        tx('只用硬切，最多加两三个叠化。不要用花哨的转场。', 'Use straight cuts, with two or three dissolves at most. No flashy transitions.'),
        tx('片名和片尾最后加：字小、细、周围多留空。', 'Add the title and end card last: small, thin type with plenty of space around it.'),
      ] },
      { kind: 'points', title: tx('音乐必须有授权', 'The music must be licensed'), items: [
        tx('**订阅曲库：**Artlist、Epidemic Sound、Musicbed。', '**Subscription libraries:** Artlist, Epidemic Sound, Musicbed.'),
        tx('**免费：**YouTube 音频库、Pixabay Music。下载前看清楚授权条款。', '**Free:** the YouTube Audio Library and Pixabay Music. Read the licence terms before you download.'),
        tx('流行歌曲不能商用，发到平台上还可能被静音或下架。剪映和抖音曲库里的歌通常也只限平台内使用，不等于商用授权。', 'Chart songs cannot be used commercially and may be muted or taken down on social platforms. Songs inside an app’s own music library are usually licensed for that platform only, which is not a commercial licence.'),
        tx('选每分钟 80–110 拍、有起伏的歌：前面安静，中后段推上去。', 'Choose a song at 80–110 beats per minute that builds: quiet at the start, rising toward the back half.'),
      ] },
      { kind: 'points', numbered: true, title: tx('调色，按顺序来', 'Colour, in this order'), items: [
        tx('**转换：**用相机厂商的官方 LUT 或达芬奇的“色彩空间转换”，把 Log 转成 Rec.709。不要对着灰蒙蒙的 Log 画面凭感觉调。', '**Convert:** turn log into Rec.709 with the camera maker’s LUT or Resolve’s Color Space Transform. Do not grade the grey log picture by eye.'),
        tx('**统一：**逐个镜头调曝光和白平衡，让相邻的镜头看起来是同一时间拍的。', '**Match:** adjust exposure and white balance shot by shot until neighbours look as if they were filmed at the same moment.'),
        tx('**肤色优先：**打开矢量示波器，让皮肤落在肤色线附近。皮肤要健康，不发橙、不发绿。', '**Skin first:** open the vectorscope and bring skin onto the skin-tone line. It should look healthy, neither orange nor green.'),
        tx('**压住绿色：**把绿色的色相往黄和橄榄色偏一点，饱和度降 10–25%。数码味很重的鲜绿，是业余素材最明显的标志。', '**Tame the greens:** shift green slightly toward yellow and olive and lower its saturation by 10–25%. Bright digital green is the clearest sign of amateur footage.'),
        tx('**加风格：**一条柔和的 S 形曲线，高光稍微偏暖。', '**Add the look:** a gentle S-curve and slightly warm highlights.'),
        tx('**收尾：**很轻的胶片颗粒、一点高光光晕、轻微暗角。', '**Finish:** very light film grain, a touch of glow on highlights, a slight vignette.'),
      ] },
      { kind: 'note', body: tx('**调色的分寸：**如果观众注意到了调色，那就是调过头了。调完隔一晚再看；再把调色整体强度降到 70% 对比一下，通常 70% 那一版更好。', '**How far to go:** if a viewer notices the grade, it is too strong. Look again after a night’s sleep, then compare with the whole grade at 70% strength; the 70% version usually wins.') },
      { kind: 'points', title: tx('声音：被忽略的三成', 'Sound: the 30% people forget'), items: [
        tx('在音乐下面铺一层现场录的环境声：风、鸟、草。音量很低，但一去掉就会觉得画面是“假”的。', 'Under the music, lay the nature sound you recorded: wind, birds, grass. Keep it very low; take it away and the picture feels fake.'),
        tx('给特写配细节声：衣料摩擦、踩在草上的脚步、手掠过草。', 'Give close-ups their own small sounds: fabric rustling, footsteps in grass, a hand through the stems.'),
        tx('音效来源：自己录的，freesound.org（看清授权），或订阅曲库里的音效。', 'Sources: your own recordings, freesound.org (check each licence), or the effects in a subscription library.'),
        tx('音乐开头淡入、结尾淡出。整体响度做到 −14 LUFS 左右，峰值不超过 −1 dB。', 'Fade the music in and out. Aim for about −14 LUFS overall, with peaks below −1 dB.'),
      ] },
    ],
    checklist: [
      tx('音乐有授权，并且是第一个放上时间线的', 'The music is licensed and was the first thing on the timeline'),
      tx('成片不超过 90 秒', 'The cut is no longer than 90 seconds'),
      tx('每个切点都换了景别或角度', 'Every cut changes shot size or angle'),
      tx('Log 素材做了正确的转换', 'The log footage is converted properly'),
      tx('镜头之间肤色一致', 'Skin tones match from shot to shot'),
      tx('绿色已经压住', 'The greens are tamed'),
      tx('铺了环境声，并加了三个以上的细节声', 'Nature sound is layered in, with three or more detail sounds'),
      tx('在手机和大屏幕上各看了一遍', 'I watched it on a phone and on a large screen'),
      tx('隔了一晚又看了一遍', 'I watched it again after a night’s sleep'),
    ],
  },
  {
    id: 'deliver', phase: 'after', poster: '46656', pillars: ['image', 'finish'],
    title: tx('导出、交付与终检', 'Export, delivery & final check'),
    lead: tx('最后一步：导出正确的文件，剪出社交平台版本，然后用一张清单诚实地给自己打分。', 'The last step: export the right files, cut the social versions, and then grade yourself honestly against one list.'),
    time: tx('一个晚上', 'One evening'),
    blocks: [
      { kind: 'table', title: tx('导出设置', 'Export settings'), head: [tx('版本', 'Version'), tx('画面', 'Picture'), tx('编码与码率', 'Codec and bitrate'), tx('用途', 'For')], rows: [
        [tx('4K 母版', '4K master'), tx('3840×2160，25 帧（和时间线一致）', '3840×2160 at 25 fps (same as the timeline)'), tx('H.264，45–60 Mbps；或 H.265，25–40 Mbps。音频 AAC 320 kbps、48 kHz', 'H.264 at 45–60 Mbps, or H.265 at 25–40 Mbps. Audio AAC 320 kbps, 48 kHz'), tx('YouTube、Vimeo、B 站、作品集', 'YouTube, Vimeo and your portfolio')],
        [tx('竖版 9:16', 'Vertical 9:16'), tx('1080×1920，25 帧', '1080×1920 at 25 fps'), tx('H.264，12–20 Mbps', 'H.264 at 12–20 Mbps'), tx('抖音、小红书、Reels、TikTok', 'Reels, TikTok and Shorts')],
        [tx('竖版 4:5', 'Portrait 4:5'), tx('1080×1350，25 帧', '1080×1350 at 25 fps'), tx('H.264，10–15 Mbps', 'H.264 at 10–15 Mbps'), tx('Instagram 和小红书的信息流', 'The Instagram feed')],
        [tx('存档', 'Archive'), tx('3840×2160，25 帧', '3840×2160 at 25 fps'), tx('ProRes 422 HQ 或 DNxHR HQ（文件很大）', 'ProRes 422 HQ or DNxHR HQ (very large files)'), tx('以后重新剪辑或调色', 'Re-editing or regrading later')],
      ] },
      { kind: 'points', title: tx('社交平台版本', 'The social cuts'), items: [
        tx('**重新构图，不是简单裁切：**竖版里优先用她在画面中间的镜头，必要时换成更近的那一条。', '**Reframe, do not just crop:** for vertical, prefer shots where she is centred, and swap in a closer take when needed.'),
        tx('**剪一条 15–30 秒的短版，**第一个镜头就用最好看的。前两秒决定别人会不会划走。', '**Cut a 15–30 second version** that opens on your best shot. The first two seconds decide whether people scroll past.'),
        tx('文字避开画面顶部 15% 和底部 20%，那里会被平台的按钮挡住。', 'Keep text out of the top 15% and the bottom 20% of the frame, where the platform’s buttons sit.'),
        tx('即使别人多半用 1080p 看，也上传 4K：平台给 4K 视频的压缩质量更好。', 'Upload in 4K even if most people watch in 1080p: platforms give 4K uploads better compression.'),
        tx('在 Instagram 的设置里打开“以最高画质上传”。', 'In Instagram’s settings, turn on “Upload at highest quality”.'),
      ] },
      { kind: 'points', title: tx('新手最常犯的十个错', 'The ten most common beginner mistakes'), numbered: true, items: [
        tx('在正午拍摄。', 'Shooting at midday.'),
        tx('用自动曝光和自动白平衡。', 'Using auto exposure and auto white balance.'),
        tx('不用 ND，快门太快，动作发卡。', 'No ND, so the shutter is too fast and movement stutters.'),
        tx('所有镜头都从眼睛高度、用同一个焦段拍。', 'Every shot from eye height at one focal length.'),
        tx('让模特摆姿势，而不是做动作。', 'Asking for poses instead of actions.'),
        tx('每个镜头都用慢动作。', 'Slow motion on every shot.'),
        tx('细节和空镜拍得不够。', 'Too few details and cutaways.'),
        tx('调色过重：青橙色调、死黑、过度锐化。', 'Over-grading: teal and orange, crushed blacks, too much sharpening.'),
        tx('用了没有授权的音乐。', 'Unlicensed music.'),
        tx('片子太长。剪到 60–75 秒。', 'Too long. Cut it to 60–75 seconds.'),
      ] },
      { kind: 'points', title: tx('发布前的权利确认', 'Rights to settle before you publish'), items: [
        tx('**模特肖像授权：**一份签字的简单授权书，写明用在哪些平台、用多久。', '**Model release:** a short signed form that says which platforms the film may appear on and for how long.'),
        tx('**音乐授权：**保存好授权证明或订单截图。', '**Music licence:** keep the licence certificate or the order receipt.'),
        tx('**署名：**在片尾或文案里写上模特和所有帮忙的人。发布前先给模特看一遍。', '**Credits:** name the model and everyone who helped, in the end card or the caption. Show the model the film before it goes out.'),
      ] },
      { kind: 'note', body: tx('**然后，再拍一支。**第二支会比第一支好一倍：你已经知道哪一步花的时间最值。', '**Then make another one.** The second film will be twice as good, because you now know which step repays the time.') },
    ],
    checklist: [
      tx('**光线** · 大多数镜头是逆光或侧光，没有平淡的正午画面', '**Light** · Most shots are back or side lit; none look flat and midday'),
      tx('**光线** · 主镜头里皮肤和天空都没有过曝', '**Light** · Skin and sky are not blown out in the hero shots'),
      tx('**画质** · 每个特写的焦点都在眼睛上', '**Picture** · Focus is on the eyes in every close-up'),
      tx('**画质** · 运动自然不卡顿（快门规则守住了）', '**Picture** · Movement is natural with no stutter (the shutter rule held)'),
      tx('**画质** · 镜头之间颜色一致，肤色健康，绿色不刺眼', '**Picture** · Colour matches between shots; skin is healthy and greens are calm'),
      tx('**运动** · 所有运动镜头都平稳，抖的已经剪掉', '**Movement** · Every moving shot is smooth; shaky ones are cut'),
      tx('**运动** · 慢动作流畅，没有硬拉出来的卡顿', '**Movement** · Slow motion is smooth, with nothing stretched'),
      tx('**造型** · 衣服平整、没有 logo，颜色都在色板里', '**Styling** · Clothes are crease-free, without logos, and inside the palette'),
      tx('**造型** · 同一段里妆发前后一致', '**Styling** · Hair and makeup stay consistent within each part'),
      tx('**剪辑** · 没有哪个镜头超过 5 秒还没变化', '**Edit** · No shot runs past 5 seconds without change'),
      tx('**剪辑** · 切点跟着音乐，景别有变化', '**Edit** · Cuts follow the music and shot sizes vary'),
      tx('**剪辑** · 有清楚的开头、高潮和结尾', '**Edit** · There is a clear opening, peak and ending'),
      tx('**声音** · 音乐有授权，铺了环境声，没有爆音', '**Sound** · Music is licensed, nature sound is layered, nothing clips'),
      tx('**交付** · 导出了 4K 母版和竖版，并完整看过导出的文件', '**Delivery** · The 4K master and the vertical cut are exported and watched all the way through'),
      tx('**交付** · 片名和署名没有错字，模特已同意发布', '**Delivery** · Titles and credits are spelled correctly, and the model has approved'),
    ],
  },
]

export const toolLabels: Record<ToolId, Text> = {
  films: tx('样片库', 'Film References'),
  coach: tx('AI 拍摄教练', 'AI photo coach'),
  storyboard: tx('秋日午后分镜模板', 'Autumn storyboard template'),
  tips: tx('现场指南', 'On-set guide'),
  actions: tx('人物动作参考库', 'Action reference clips'),
  camera: tx('运镜参考库', 'Camera movement library'),
}
