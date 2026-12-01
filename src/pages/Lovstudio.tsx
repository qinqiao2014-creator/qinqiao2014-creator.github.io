import {
  ArrowLeft,
  Users,
  Guitar,
  Camera,
  Music2,
  Mail,
  Cpu,
  ExternalLink,
  Play,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { Footer } from '../sections/Footer';

const SITE_URL = 'https://xianban.yiqipinma.com/';
const LOVSTUDIO_URL = 'https://lovstudio.ai/';
const BILIBILI_VIDEO = 'https://www.bilibili.com/video/BV1cB1czKEFY/';

const gallery = [
  { src: '/identity/shougongchuan.jpg', zh: '手工川工作室 · 创始人手工川 / 品牌合伙人阿早 / 产品弦伴', en: 'Lovstudio.AI · founder Shougongchuan / brand partner Azao / product String Studio' },
  { src: '/awards/xianban-gesture.jpg', zh: '比一个手势就能弹，拍一张照片就能写歌', en: 'One gesture to play, one photo to write a song' },
  { src: '/awards/opc-album-mainstage.jpg', zh: '北京 OPC 超级派 · 主舞台相册', en: 'Beijing OPC Super Party · Main Stage album' },
  { src: '/awards/opc-album-opc.jpg', zh: '北京 OPC 超级派 · OPC 相册', en: 'Beijing OPC Super Party · OPC album' },
  { src: '/awards/opc-openshow.jpg', zh: '北京 OPC 超级派 · Open Show', en: 'Beijing OPC Super Party · Open Show' },
  { src: '/awards/opc-selfie.jpg', zh: '北京 OPC 超级派 · iCAN2026 全国总决赛', en: 'Beijing OPC Super Party · iCAN2026 Finals' },
];

const iconMap = { gesture: Guitar, camera: Camera, music: Music2, mail: Mail };

const t = {
  zh: {
    back: '返回首页',
    kicker: '秘奇迹 · 手工川工作室',
    title: '手工川工作室 · 品牌合伙人',
    subtitle: '把 AI 能力做成普通人能直接使用的产品。',
    desc: '手工川，手工川工作室创始人，全国 OPC 先锋人物。手工川工作室（Lovstudio.AI）专注于内容创作与效率工具，提供 Skill、AI 创造营、百日陪跑、企业 AI 落地咨询等解决方案；也持续把 AI 能力做成普通人能直接使用、现场能跑起来的产品。',
    ctaStudio: '访问手工川工作室官网',
    productTag: 'AI互动玩法 · 本地运行',
    productTitle: '弦伴 String Studio',
    productSubtitle: '一个本地运行的吉他演奏与歌曲创作工作室',
    productDesc: '不用背指法，比一个手势就能弹空气吉他；想认真弹，还有教学模式。想写歌，拍一张照片，系统识别画面内容生成歌词。整套系统跑在自己的笔记本上，现场不依赖外网。',
    status: '2026.11 · OPC 超级派 · iCAN2026 全国总决赛 · 北京',
    cta: '访问弦伴官网',
    ctaVideo: '观看 B 站作品介绍',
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
    galleryTitle: '弦伴现场',
    galleryDesc: 'OPC 超级派 · 北京 · 2026.11.28—29',
  },
  en: {
    back: 'Back to home',
    kicker: 'The Secret Miracle · Lovstudio.AI',
    title: 'Lovstudio.AI · Brand Partner',
    subtitle: 'Turning AI capabilities into products people can use directly.',
    desc: 'Shougongchuan is the founder of Lovstudio.AI and a national OPC pioneer. The studio focuses on content creation and productivity tools, offering skills, AI creation camps, 100-day coaching, and enterprise AI consulting, while turning AI capabilities into products people can use directly and run live on site.',
    ctaStudio: 'Visit Lovstudio.AI',
    productTag: 'AI Interaction · Local First',
    productTitle: 'String Studio',
    productSubtitle: 'A guitar-performance and songwriting studio that runs locally',
    productDesc: 'No chords to memorize — a gesture is enough to play air guitar. For serious practice there is a teaching mode. To write a song, take a photo; the system reads the image and writes the lyrics. The whole thing runs on your own laptop, with no internet needed on site.',
    status: '2026.11 · OPC Super Party · iCAN2026 Finals · Beijing',
    cta: 'Visit String Studio',
    ctaVideo: 'Watch on Bilibili',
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
    galleryTitle: 'String Studio on site',
    galleryDesc: 'OPC Super Party · Beijing · 2026.11.28–29',
  },
};

export function Lovstudio() {
  const { lang } = useLang();
  const c = t[lang as 'zh' | 'en'] || t.zh;

  return (
    <div className="min-h-screen bg-bg-primary animate-fade-in">
      <main className="pt-16 pb-20">
        <div className="max-w-content mx-auto px-5">
          <Link to="/" className="inline-flex items-center gap-2 text-text-muted hover:text-[#9bd8cf] transition-colors duration-200 mb-8">
            <ArrowLeft className="w-4 h-4" />
            <span className="font-noto text-sm">{c.back}</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-noto bg-[#f4a261]/12 text-[#f4a261] border border-[#f4a261]/25 mb-4">
            <Users className="w-3.5 h-3.5" />
            {c.kicker}
          </span>
          <h1 className="font-serif-lit font-bold text-3xl md:text-5xl text-text-primary mb-3 tracking-tight">{c.title}</h1>
          <p className="font-noto text-lg md:text-xl text-text-secondary mb-5">{c.subtitle}</p>

          <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-6 mb-14">
            <div className="overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden bg-black/30">
                <img src="/identity/shougongchuan.jpg" alt={lang === 'en' ? 'Lovstudio.AI poster' : '手工川工作室海报'} className="w-full h-full object-cover" style={{ objectPosition: 'center 78%' }} />
              </div>
            </div>
            <div className="flex flex-col items-start gap-4">
              <p className="font-noto text-sm md:text-base text-text-secondary leading-relaxed">{c.desc}</p>
              <a href={LOVSTUDIO_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded border border-[#f4a261]/50 bg-[#f4a261]/8 text-text-primary hover:bg-[#f4a261]/14 transition-colors duration-200">
                <span className="font-noto text-sm">{c.ctaStudio}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#f4a261]" />
              </a>
            </div>
          </div>

          <section className="mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-noto bg-[#f4a261]/12 text-[#f4a261] border border-[#f4a261]/25 mb-4">
              <Users className="w-3.5 h-3.5" />
              {c.productTag}
            </span>
            <h2 className="font-serif-lit font-bold text-3xl md:text-4xl text-text-primary mb-2">{c.productTitle}</h2>
            <p className="font-noto text-lg text-text-secondary mb-4">{c.productSubtitle}</p>
            <p className="font-noto text-sm text-text-muted mb-5 max-w-3xl leading-relaxed">{c.productDesc}</p>
            <p className="font-noto text-xs text-text-muted/60 mb-6">{c.status}</p>
            <div className="flex flex-wrap gap-3">
              <a href={SITE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded border border-[#6cbcb2]/60 bg-[#6cbcb2]/12 text-text-primary hover:bg-[#6cbcb2]/18 transition-colors duration-200">
                <span className="font-noto text-sm">{c.cta}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a href={BILIBILI_VIDEO} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded border border-[#f4a261]/50 bg-[#f4a261]/8 text-text-primary hover:bg-[#f4a261]/14 transition-colors duration-200">
                <Play className="w-3.5 h-3.5 text-[#f4a261]" />
                <span className="font-noto text-sm">{c.ctaVideo}</span>
              </a>
            </div>
          </section>

          <section className="mb-12">
            <h3 className="font-noto font-bold text-xl md:text-2xl text-text-primary mb-2">{c.featuresTitle}</h3>
            <p className="font-noto text-sm text-text-secondary mb-6">{c.featuresDesc}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {c.features.map((f) => {
                const Icon = iconMap[f.icon as keyof typeof iconMap] || Music2;
                return (
                  <div key={f.title} className="p-5 rounded border border-border-custom bg-bg-secondary">
                    <Icon className="w-5 h-5 text-[#9bd8cf] mb-3" />
                    <h4 className="font-noto font-bold text-base text-text-primary mb-2">{f.title}</h4>
                    <p className="font-noto text-sm text-text-secondary leading-relaxed">{f.desc}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="mb-12">
            <h3 className="font-noto font-bold text-xl md:text-2xl text-text-primary mb-2">{c.flowTitle}</h3>
            <p className="font-noto text-sm text-text-secondary mb-6">{c.flowDesc}</p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              {c.flowSteps.map((s) => (
                <div key={s.n} className="p-5 rounded border border-border-custom bg-bg-secondary">
                  <span className="font-inter text-xs text-[#6cbcb2] mb-2 block">{s.n}</span>
                  <h4 className="font-noto font-bold text-base text-text-primary mb-2">{s.title}</h4>
                  <p className="font-noto text-sm text-text-secondary leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-14">
            <h3 className="font-noto font-bold text-xl md:text-2xl text-text-primary mb-2">{c.archTitle}</h3>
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

          <section>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-6">
              <h3 className="font-serif-lit font-bold text-2xl text-text-primary">{c.galleryTitle}</h3>
              <span className="font-noto text-xs text-text-muted">{c.galleryDesc}</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {gallery.map((photo) => (
                <figure key={photo.src} className="group rounded border border-border-custom bg-bg-secondary/50 overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={photo.src} alt={lang === 'en' ? photo.en : photo.zh} loading="lazy" className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]" />
                  </div>
                  <figcaption className="px-3 py-2 font-noto text-xs text-text-secondary leading-snug border-t border-border-custom/60">{lang === 'en' ? photo.en : photo.zh}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
