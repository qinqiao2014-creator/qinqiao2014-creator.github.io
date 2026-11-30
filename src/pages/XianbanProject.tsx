import { ArrowLeft, Guitar, Camera, Music2, Mail, Cpu, Users, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { Footer } from '../sections/Footer';
import { AwardPhotos } from '../components/AwardPhotos';

const SITE_URL = 'https://xianban.yiqipinma.com/';

const photos = {
  zh: [
    { src: '/identity/shougongchuan.jpg', alt: '手工川工作室海报', caption: '手工川工作室 · 创始人手工川 / 品牌合伙人阿早 / 产品弦伴' },
    { src: '/awards/xianban-gesture.jpg', alt: '比一个手势就能弹空气吉他', caption: '比一个手势就能弹，拍一张照片就能写歌' },
    { src: '/awards/xianban-booth.jpg', alt: 'OPC 超级派 · 北京现场展位', caption: 'OPC 超级派 · iCAN2026 全国总决赛 · 北京亦创国际会展中心' },
    { src: '/awards/xianban-partners.jpg', alt: '共创合作伙伴名单', caption: '手工川工作室 · OPC 超级派共创合作伙伴' },
  ],
  en: [
    { src: '/identity/shougongchuan.jpg', alt: 'Lovstudio.AI poster', caption: 'Lovstudio.AI · founder Shougongchuan / brand partner Azao / product String Studio' },
    { src: '/awards/xianban-gesture.jpg', alt: 'Play air guitar with one gesture', caption: 'One gesture to play, one photo to write a song' },
    { src: '/awards/xianban-booth.jpg', alt: 'OPC Super Party Beijing booth', caption: 'OPC Super Party · iCAN2026 Finals · Beijing' },
    { src: '/awards/xianban-partners.jpg', alt: 'Co-creation partners', caption: 'Lovstudio.AI · OPC Super Party co-creation partner' },
  ],
};

const t = {
  zh: {
    back: '返回首页',
    tag: '手工川工作室 · 品牌合伙人阿早',
    title: '弦伴 String Studio',
    subtitle: '一个本地运行的吉他演奏与歌曲创作工作室',
    desc: '不用背指法，比一个手势就能弹空气吉他；想认真弹，还有教学模式。想写歌，拍一张照片，系统识别画面内容生成歌词。整套系统跑在自己的笔记本上，现场不依赖外网。',
    status: '2026.11 · OPC 超级派 · iCAN2026 全国总决赛 · 北京',
    cta: '访问弦伴官网',

    featuresTitle: '它能做什么',
    featuresDesc: '演奏、写歌、听歌、带走——四件事在一台笔记本上完成。',
    features: [
      { icon: 'gesture', title: '空气吉他', desc: '不用背指法，摄像头识别手势就能演奏。简单版几个手势完成一大段，丰富版每段换不同和弦与手势，练的是节奏型。' },
      { icon: 'camera', title: '拍照写歌', desc: '选一个场景——个人故事、企业主题歌或纪念日，拍张照片写几句，也可以直接给关键词。歌词出来还能改。' },
      { icon: 'music', title: '小弦表演', desc: '听歌的时候，IP 形象小弦自己在旁边弹吉他，有几种表演形态。' },
      { icon: 'mail', title: '发邮件带走', desc: '填一个邮箱，附件是这首歌的音频，还有一个回放链接——能下载、能在线听、能转给朋友。' },
    ],

    flowTitle: '现场怎么玩',
    flowDesc: '从坐下到拿到歌，五到八分钟。顺序有讲究：先把生成挂上，再去弹。',
    flowSteps: [
      { n: '01', title: '写歌', desc: '选场景、拍照片、给关键词，歌词出来能改。' },
      { n: '02', title: '生成', desc: '云端编曲，界面显示等候秒数，后台继续跑。' },
      { n: '03', title: '去弹', desc: '切到演奏页随便弹，或跟着和弦教学按。歌不会断。' },
      { n: '04', title: '查收', desc: '在作品页找到刚生成的歌，能听、能存、能发邮箱、能导出。' },
    ],

    archTitle: '本地优先',
    archDesc: '整套系统跑在自己的笔记本上，现场不依赖外网——能开、能弹、能听。云端只负责编曲这一段。',
    archPoints: ['本地手势识别与演奏', '云端编曲与歌词生成', '作品本地库 + 邮件分发'],

    roleTitle: '我的身份',
    roleDesc: '手工川工作室（Lovstudio.AI）品牌合伙人。创始人手工川，产品弦伴。工作室致力于探索超级个体的能力边界与孵化，产品还包括 Yoda「通鉴鸟镇」——全球互联网大赛三等奖。',

    galleryTitle: '现场',
    galleryDesc: 'OPC 超级派 · 北京 · 2026.11.28—29',

    navLabel: '下一个项目',
    navNext: '秘奇迹 · 校园分享',
  },
  en: {
    back: 'Back to home',
    tag: 'Lovstudio.AI · Brand Partner Azao',
    title: 'String Studio',
    subtitle: 'A guitar-performance and songwriting studio that runs locally',
    desc: 'No chords to memorize — a gesture is enough to play air guitar. For serious practice there is a teaching mode. To write a song, take a photo; the system reads the image and writes the lyrics. The whole thing runs on your own laptop, with no internet needed on site.',
    status: '2026.11 · OPC Super Party · iCAN2026 Finals · Beijing',
    cta: 'Visit String Studio',

    featuresTitle: 'What it does',
    featuresDesc: 'Play, write, listen, take it away — four things on one laptop.',
    features: [
      { icon: 'gesture', title: 'Air guitar', desc: 'No chords to memorize — the camera reads your gestures. The simple mode plays a long passage with a few gestures; the rich mode changes chords and gestures per section, training rhythm.' },
      { icon: 'camera', title: 'Write from a photo', desc: 'Pick a scene — a personal story, a company anthem, an anniversary — take a photo and add a few words, or just give keywords. The lyrics are editable.' },
      { icon: 'music', title: 'Xiaoxian performs', desc: 'While you listen, the mascot Xiaoxian plays guitar beside you, with several performance styles.' },
      { icon: 'mail', title: 'Email it home', desc: 'Enter an email address: the song audio arrives as an attachment with a replay link — downloadable, streamable, shareable.' },
    ],

    flowTitle: 'How it works on site',
    flowDesc: 'Five to eight minutes from sitting down to walking away with a song. Order matters: start generation first, then play.',
    flowSteps: [
      { n: '01', title: 'Write', desc: 'Pick a scene, take a photo, give keywords. Edit the lyrics.' },
      { n: '02', title: 'Generate', desc: 'Cloud arrangement shows the countdown and keeps running.' },
      { n: '03', title: 'Play', desc: 'Switch to performance, play freely or follow chord teaching. The song never stops.' },
      { n: '04', title: 'Collect', desc: 'Find the song in your library — listen, save, email, export.' },
    ],

    archTitle: 'Local first',
    archDesc: 'The whole system runs on your own laptop, with no internet on site — you can open it, play it, listen to it. Only arrangement goes to the cloud.',
    archPoints: ['Local gesture recognition and performance', 'Cloud arrangement and lyric generation', 'Local library plus email delivery'],

    roleTitle: 'My role',
    roleDesc: 'Brand partner at Lovstudio.AI. Founder: Shougongchuan. Product: String Studio. The studio explores the boundaries and incubation of solo creators; its products also include Yoda, a winner at the Global Internet Competition.',

    galleryTitle: 'On site',
    galleryDesc: 'OPC Super Party · Beijing · 2026.11.28–29',

    navLabel: 'Next project',
    navNext: 'The Secret Miracle · Campus talks',
  },
};

const iconMap = { gesture: Guitar, camera: Camera, music: Music2, mail: Mail };

export function XianbanProject() {
  const { lang } = useLang();
  const c = t[lang as 'zh' | 'en'] || t.zh;
  const p = photos[lang as 'zh' | 'en'] || photos.zh;

  return (
    <div className="min-h-screen bg-bg-primary animate-fade-in">
      <main className="pt-16 pb-20">
        <div className="max-w-content mx-auto px-5 pt-10">
          <Link to="/" className="inline-flex items-center gap-2 text-text-muted hover:text-[#9bd8cf] transition-colors duration-200 mb-8">
            <ArrowLeft className="w-4 h-4" />
            <span className="font-noto text-sm">{c.back}</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-noto bg-[#f4a261]/12 text-[#f4a261] border border-[#f4a261]/25 mb-4">
            <Users className="w-3.5 h-3.5" />
            {c.tag}
          </span>

          <h1 className="font-serif-lit font-bold text-3xl md:text-5xl text-text-primary mb-3 tracking-tight">{c.title}</h1>
          <p className="font-noto text-lg md:text-xl text-text-secondary mb-4">{c.subtitle}</p>
          <p className="font-noto text-sm text-text-muted mb-6 max-w-2xl leading-relaxed">{c.desc}</p>
          <p className="font-noto text-xs text-text-muted/60 mb-6">{c.status}</p>
          <a
            href={SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded border border-[#6cbcb2]/60 bg-[#6cbcb2]/12 text-text-primary hover:bg-[#6cbcb2]/18 transition-colors duration-200 mb-14"
          >
            <span className="font-noto text-sm">{c.cta}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          {/* Features */}
          <section className="mb-12">
            <h2 className="font-noto font-bold text-xl md:text-2xl text-text-primary mb-2">{c.featuresTitle}</h2>
            <p className="font-noto text-sm text-text-secondary mb-6">{c.featuresDesc}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {c.features.map((f) => {
                const Icon = iconMap[f.icon as keyof typeof iconMap] || Music2;
                return (
                  <div key={f.title} className="p-5 rounded border border-border-custom bg-bg-secondary">
                    <Icon className="w-5 h-5 text-[#9bd8cf] mb-3" />
                    <h3 className="font-noto font-bold text-base text-text-primary mb-2">{f.title}</h3>
                    <p className="font-noto text-sm text-text-secondary leading-relaxed">{f.desc}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Flow */}
          <section className="mb-12">
            <h2 className="font-noto font-bold text-xl md:text-2xl text-text-primary mb-2">{c.flowTitle}</h2>
            <p className="font-noto text-sm text-text-secondary mb-6">{c.flowDesc}</p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              {c.flowSteps.map((s) => (
                <div key={s.n} className="p-5 rounded border border-border-custom bg-bg-secondary">
                  <span className="font-inter text-xs text-[#6cbcb2] mb-2 block">{s.n}</span>
                  <h3 className="font-noto font-bold text-base text-text-primary mb-2">{s.title}</h3>
                  <p className="font-noto text-sm text-text-secondary leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Architecture */}
          <section className="mb-12">
            <h2 className="font-noto font-bold text-xl md:text-2xl text-text-primary mb-2">{c.archTitle}</h2>
            <p className="font-noto text-sm text-text-secondary mb-6">{c.archDesc}</p>
            <div className="flex flex-wrap gap-2">
              {c.archPoints.map((point) => (
                <span key={point} className="inline-flex items-center gap-2 rounded border border-[#6cbcb2]/30 bg-[#6cbcb2]/8 px-3 py-2 font-noto text-xs text-[#9bd8cf]">
                  <Cpu className="w-3.5 h-3.5" />
                  {point}
                </span>
              ))}
            </div>
          </section>

          {/* Role */}
          <section className="mb-12">
            <h2 className="font-noto font-bold text-xl md:text-2xl text-[#f4a261] mb-4">{c.roleTitle}</h2>
            <div className="rounded border border-[#f4a261]/30 bg-[#f4a261]/5 p-5 md:p-8">
              <p className="font-noto text-sm text-text-secondary leading-relaxed">{c.roleDesc}</p>
            </div>
          </section>

          <div className="flex items-center justify-between mb-12">
            <span />
            <Link to="/secret-miracle" className="inline-flex items-center gap-2 text-text-muted hover:text-[#9bd8cf] transition-colors group">
              <span className="font-noto text-sm">{c.navLabel} · {c.navNext}</span>
              <ArrowLeft className="w-4 h-4 rotate-180 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        <AwardPhotos title={c.galleryTitle} desc={c.galleryDesc} photos={p} />
      </main>
      <Footer />
    </div>
  );
}
