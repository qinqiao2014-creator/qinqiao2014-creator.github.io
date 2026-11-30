import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Users,
  Award,
  Guitar,
  Camera,
  Music2,
  Mail,
  Cpu,
  ExternalLink,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { Footer } from '../sections/Footer';

const SITE_URL = 'https://xianban.yiqipinma.com/';

const talkGallery = [
  { src: '/talks/nanshen-01.jpg', zh: '南京审计大学 · 上架前，先过四关', en: 'Nanjing Audit University · Four gates before shipping' },
  { src: '/talks/nannong-02.jpg', zh: '南京农业大学 · 区区三万天，试试又能怎', en: 'Nanjing Agricultural University · Thirty thousand days' },
  { src: '/talks/jinchuang-01.jpg', zh: '星丛 Club · 我是谁？我在哪？我去哪？', en: 'Xingcong Club · Who am I, where am I, where am I going' },
  { src: '/talks/jinshen.jpg', zh: '金审学院 · 讲完之后的合影', en: 'Jin Shen College · After the talk' },
  { src: '/talks/nannong-04.jpg', zh: '南农计协 · 我不是先学会技术才开始做项目', en: 'NAU Computing Club · I did not learn first, then start' },
  { src: '/talks/nanshen-02.jpg', zh: '南京审计大学 · 文科生如何成为 AI 工程师', en: 'Nanjing Audit University · From arts student to AI engineer' },
  { src: '/talks/jinchuang-02.jpg', zh: '星丛 Club · 围坐交流', en: 'Xingcong Club · In conversation' },
  { src: '/talks/nannong-03.jpg', zh: '南京农业大学 · 满座的教室', en: 'Nanjing Agricultural University · A full room' },
  { src: '/talks/nannong-01.jpg', zh: '南京农业大学 · 校园行', en: 'Nanjing Agricultural University · Campus tour' },
  { src: '/talks/nanshi-roadshow.jpg', zh: '南京师范大学 · 作品路演', en: 'Nanjing Normal University · Project pitch' },
  { src: '/talks/nanshi-group.jpg', zh: '南京师范大学 · 工作坊', en: 'Nanjing Normal University · Workshop' },
  { src: '/talks/nanshi-selfie.jpg', zh: '南京师范大学 · 教育间', en: 'Nanjing Normal University · Education Space' },
  { src: '/talks/nanshi-building.jpg', zh: '南京师范大学 · 田家炳教育书院', en: 'Nanjing Normal University · Tian Jiabing Building' },
  { src: '/talks/nanshen-guest.jpg', zh: '南审 · 与手工川一起', en: 'Nanjing Audit University · With Shougongchuan' },
];

const productGallery = [
  { src: '/identity/shougongchuan.jpg', zh: '手工川工作室 · 创始人手工川 / 品牌合伙人阿早 / 产品弦伴', en: 'Lovstudio.AI · founder Shougongchuan / brand partner Azao / product String Studio' },
  { src: '/awards/xianban-gesture.jpg', zh: '比一个手势就能弹，拍一张照片就能写歌', en: 'One gesture to play, one photo to write a song' },
  { src: '/awards/xianban-booth.jpg', zh: 'OPC 超级派 · iCAN2026 全国总决赛 · 北京亦创国际会展中心', en: 'OPC Super Party · iCAN2026 Finals · Beijing' },
  { src: '/awards/opc-openshow.jpg', zh: '北京 OPC 超级派 · Open Show', en: 'Beijing OPC Super Party · Open Show' },
  { src: '/awards/opc-selfie.jpg', zh: '北京 OPC 超级派 · iCAN2026 全国总决赛', en: 'Beijing OPC Super Party · iCAN2026 Finals' },
  { src: '/awards/xianban-partners.jpg', zh: '手工川工作室 · OPC 超级派共创合作伙伴', en: 'Lovstudio.AI · OPC Super Party co-creation partner' },
];

const iconMap = { gesture: Guitar, camera: Camera, music: Music2, mail: Mail };

const t = {
  zh: {
    back: '返回首页',
    kicker: 'VI · 两个身份',
    title: '秘奇迹',
    subtitle: '把走过的路，讲给还没走的人；把想做的事，做成真实存在的东西。',
    desc: '博尔赫斯写过一个被判死刑的剧作家：行刑的一瞬，上帝在他脑内拉出整整一年，让他把想写的写完。分享也是这样——把从项目里趟出来的方法，挤进一个正在关闭的窗口，交出去。',
    roleIntro: '两个让我把想法落地的身份。',
    yiqipinma: {
      name: '一起拼码 · 主理人',
      desc: '这些分享之后，被问得最多的一句是「我有个想法，找谁一起做」。一起拼码想做的就是让想法找得到人——先定结果，再倒推路径，陪你把问题拆开。',
      intro: '2026 年，带着这套方法走进高校与社群：南京审计大学、南京大学 AI 产业课、南京农业大学、南京师范大学、金审学院、锦创书城……讲同一件事——不是先学会再开始，是边做边校准。',
      methodTitle: '反向传播学习法',
      method: '从终点往回拆，而不是从序章读下去。先定结果，卡在哪一步就只补那一步，做出来看看，再用反馈进入下一轮。名字借自神经网络的误差回传——有了结果作参照，试错才有方向。',
      steps: ['我要交付什么', '卡在哪一步', '只补那一步', '做出来看看'],
      galleryTitle: '分享现场',
      galleryDesc: '2026 · 高校与社群分享',
      footerNote: '反向传播学习法是一起拼码的核心方法。',
    },
    lovstudio: {
      name: '手工川工作室 · 品牌合伙人',
      desc: '手工川工作室（Lovstudio.AI）致力于探索超级个体的能力边界与孵化。除了弦伴，工作室也持续尝试把 AI 能力做成普通人能直接使用、现场能跑起来的产品。',
      productTag: 'AI互动玩法 · 本地运行',
      productTitle: '弦伴 String Studio',
      productSubtitle: '一个本地运行的吉他演奏与歌曲创作工作室',
      productDesc: '不用背指法，比一个手势就能弹空气吉他；想认真弹，还有教学模式。想写歌，拍一张照片，系统识别画面内容生成歌词。整套系统跑在自己的笔记本上，现场不依赖外网。',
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
      galleryTitle: '弦伴现场',
      galleryDesc: 'OPC 超级派 · 北京 · 2026.11.28—29',
    },
  },
  en: {
    back: 'Back to home',
    kicker: 'VI · Two roles',
    title: 'The Secret Miracle',
    subtitle: 'Telling the road I walked to those who have not walked it yet; building the things I imagined into reality.',
    desc: 'Borges wrote of a playwright sentenced to death: in the instant of execution, God stretched a whole year inside his head so he could finish what he had to write. Sharing is like that — taking a method carved out of real projects and handing it over before the window closes.',
    roleIntro: 'Two roles that turn ideas into things that exist.',
    yiqipinma: {
      name: 'Yiqi Pinma · Founder',
      desc: 'After these talks, the question I heard most was: "I have an idea — who do I build it with?" Yiqi Pinma exists so ideas can find people — fix the result, work backward, and let someone help you break the problem down.',
      intro: 'In 2026 I took this method into universities and communities: Nanjing Audit University, Nanjing University AI Industry Course, Nanjing Agricultural University, Nanjing Normal University, Jin Shen College, Jinchuang Bookstore... Always the same point — you do not learn first and start later; you calibrate as you build.',
      methodTitle: 'Backpropagation Learning',
      method: 'Work backward from the finish line, instead of reading from chapter one. Fix the result first, patch only the step where you are stuck, ship it, then let feedback drive the next round. The name borrows from error backpropagation in neural networks — with an outcome as reference, trial and error finally has a direction.',
      steps: ['What will I deliver', 'Where am I stuck', 'Patch only that step', 'Ship and see'],
      galleryTitle: 'Talks on site',
      galleryDesc: '2026 · Universities and communities',
      footerNote: 'Backpropagation Learning is the core method of Yiqi Pinma.',
    },
    lovstudio: {
      name: 'Lovstudio.AI · Brand Partner',
      desc: 'Lovstudio.AI explores the boundaries and incubation of solo creators. Alongside String Studio, the studio keeps turning AI capabilities into products that ordinary people can use directly and that can run live on site.',
      productTag: 'AI Interaction · Local First',
      productTitle: 'String Studio',
      productSubtitle: 'A guitar-performance and songwriting studio that runs locally',
      productDesc: 'No chords to memorize — a gesture is enough to play air guitar. For serious practice there is a teaching mode. To write a song, take a photo; the system reads the image and writes the lyrics. The whole thing runs on your own laptop, with no internet needed on site.',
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
      galleryTitle: 'String Studio on site',
      galleryDesc: 'OPC Super Party · Beijing · 2026.11.28–29',
    },
  },
};

export function SecretMiracle() {
  const { lang } = useLang();
  const c = t[lang as 'zh' | 'en'] || t.zh;

  return (
    <div className="min-h-screen bg-bg-primary animate-fade-in">
      <main className="pt-16 pb-20">
        <div className="max-w-content mx-auto px-5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-text-muted hover:text-[#9bd8cf] transition-colors duration-200 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-noto text-sm">{c.back}</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-noto bg-[#0f8b8d]/12 text-[#0f8b8d] border border-[#0f8b8d]/25 mb-4">
            <Award className="w-3.5 h-3.5" />
            {c.kicker}
          </span>

          <h1 className="font-serif-lit font-bold text-3xl md:text-5xl text-text-primary mb-3 tracking-tight">
            {c.title}
          </h1>
          <p className="font-noto text-lg md:text-xl text-text-secondary mb-4">{c.subtitle}</p>
          <p className="font-noto text-sm text-text-muted mb-6 max-w-3xl leading-relaxed">{c.desc}</p>
          <p className="font-noto text-sm text-[#f4a261] mb-14">{c.roleIntro}</p>

          {/* Identity 01: Yiqi Pinma */}
          <section id="yiqipinma" className="mb-24">
            <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-6 mb-10">
              <div className="rounded border border-[#f4a261]/30 bg-[#f4a261]/5 overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden bg-black/30">
                  <img
                    src="/identity/yqpinma.jpg"
                    alt={lang === 'en' ? 'Yiqi Pinma talk' : '一起拼码分享现场'}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: 'center 30%' }}
                  />
                </div>
              </div>
              <div>
                <span className="font-inter text-xs text-[#f4a261] tracking-widest">IDENTITY 01</span>
                <h2 className="font-serif-lit font-bold text-2xl md:text-3xl text-text-primary mt-2 mb-4">{c.yiqipinma.name}</h2>
                <p className="font-noto text-sm md:text-base text-text-secondary leading-relaxed mb-4">{c.yiqipinma.desc}</p>
                <p className="font-noto text-sm text-text-muted leading-relaxed">{c.yiqipinma.intro}</p>
              </div>
            </div>

            <div className="rounded border border-border-custom bg-bg-secondary/60 p-5 md:p-8 mb-12">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-[#9bd8cf]" />
                <h3 className="font-noto font-bold text-lg text-[#9bd8cf]">{c.yiqipinma.methodTitle}</h3>
              </div>
              <p className="font-noto text-sm text-text-secondary leading-relaxed mb-6">{c.yiqipinma.method}</p>
              <div className="flex flex-wrap items-center gap-2">
                {c.yiqipinma.steps.map((step, i) => (
                  <span key={step} className="inline-flex items-center gap-2">
                    <span className="inline-flex items-center rounded border border-[#6cbcb2]/40 bg-[#6cbcb2]/10 px-3 py-1.5 font-noto text-xs text-[#9bd8cf]">
                      {step}
                    </span>
                    {i < c.yiqipinma.steps.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-text-muted" />}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-6">
              <h3 className="font-serif-lit font-bold text-2xl text-text-primary">{c.yiqipinma.galleryTitle}</h3>
              <span className="font-noto text-xs text-text-muted">{c.yiqipinma.galleryDesc}</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {talkGallery.map((photo) => (
                <figure key={photo.src} className="group rounded border border-border-custom bg-bg-secondary/50 overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={photo.src}
                      alt={lang === 'en' ? photo.en : photo.zh}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="px-3 py-2 font-noto text-xs text-text-secondary leading-snug border-t border-border-custom/60">
                    {lang === 'en' ? photo.en : photo.zh}
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="font-noto text-xs text-text-muted/70 mt-5">{c.yiqipinma.footerNote}</p>
          </section>

          {/* Identity 02: Lovstudio.AI */}
          <section id="lovstudio" className="pt-16 border-t border-border-custom">
            <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-6 mb-12">
              <div className="rounded border border-[#f4a261]/30 bg-[#f4a261]/5 overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden bg-black/30">
                  <img
                    src="/identity/shougongchuan.jpg"
                    alt={lang === 'en' ? 'Lovstudio.AI poster' : '手工川工作室海报'}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: 'center 78%' }}
                  />
                </div>
              </div>
              <div>
                <span className="font-inter text-xs text-[#f4a261] tracking-widest">IDENTITY 02</span>
                <h2 className="font-serif-lit font-bold text-2xl md:text-3xl text-text-primary mt-2 mb-4">{c.lovstudio.name}</h2>
                <p className="font-noto text-sm md:text-base text-text-secondary leading-relaxed">{c.lovstudio.desc}</p>
              </div>
            </div>

            <div className="rounded border border-[#6cbcb2]/30 bg-bg-secondary/40 p-5 md:p-8 mb-12">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-noto bg-[#f4a261]/12 text-[#f4a261] border border-[#f4a261]/25 mb-4">
                <Users className="w-3.5 h-3.5" />
                {c.lovstudio.productTag}
              </span>
              <h3 className="font-serif-lit font-bold text-3xl md:text-4xl text-text-primary mb-2">{c.lovstudio.productTitle}</h3>
              <p className="font-noto text-lg text-text-secondary mb-4">{c.lovstudio.productSubtitle}</p>
              <p className="font-noto text-sm text-text-muted mb-5 max-w-3xl leading-relaxed">{c.lovstudio.productDesc}</p>
              <p className="font-noto text-xs text-text-muted/60 mb-6">{c.lovstudio.status}</p>
              <a
                href={SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded border border-[#6cbcb2]/60 bg-[#6cbcb2]/12 text-text-primary hover:bg-[#6cbcb2]/18 transition-colors duration-200"
              >
                <span className="font-noto text-sm">{c.lovstudio.cta}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <section className="mb-12">
              <h4 className="font-noto font-bold text-xl md:text-2xl text-text-primary mb-2">{c.lovstudio.featuresTitle}</h4>
              <p className="font-noto text-sm text-text-secondary mb-6">{c.lovstudio.featuresDesc}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {c.lovstudio.features.map((f) => {
                  const Icon = iconMap[f.icon as keyof typeof iconMap] || Music2;
                  return (
                    <div key={f.title} className="p-5 rounded border border-border-custom bg-bg-secondary">
                      <Icon className="w-5 h-5 text-[#9bd8cf] mb-3" />
                      <h5 className="font-noto font-bold text-base text-text-primary mb-2">{f.title}</h5>
                      <p className="font-noto text-sm text-text-secondary leading-relaxed">{f.desc}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="mb-12">
              <h4 className="font-noto font-bold text-xl md:text-2xl text-text-primary mb-2">{c.lovstudio.flowTitle}</h4>
              <p className="font-noto text-sm text-text-secondary mb-6">{c.lovstudio.flowDesc}</p>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                {c.lovstudio.flowSteps.map((s) => (
                  <div key={s.n} className="p-5 rounded border border-border-custom bg-bg-secondary">
                    <span className="font-inter text-xs text-[#6cbcb2] mb-2 block">{s.n}</span>
                    <h5 className="font-noto font-bold text-base text-text-primary mb-2">{s.title}</h5>
                    <p className="font-noto text-sm text-text-secondary leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-14">
              <h4 className="font-noto font-bold text-xl md:text-2xl text-text-primary mb-2">{c.lovstudio.archTitle}</h4>
              <p className="font-noto text-sm text-text-secondary mb-6">{c.lovstudio.archDesc}</p>
              <div className="flex flex-wrap gap-2">
                {c.lovstudio.archPoints.map((point) => (
                  <span key={point} className="inline-flex items-center gap-2 rounded border border-[#6cbcb2]/30 bg-[#6cbcb2]/8 px-3 py-2 font-noto text-xs text-[#9bd8cf]">
                    <Cpu className="w-3.5 h-3.5" />
                    {point}
                  </span>
                ))}
              </div>
            </section>

            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-6">
              <h4 className="font-serif-lit font-bold text-2xl text-text-primary">{c.lovstudio.galleryTitle}</h4>
              <span className="font-noto text-xs text-text-muted">{c.lovstudio.galleryDesc}</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {productGallery.map((photo) => (
                <figure key={photo.src} className="group rounded border border-border-custom bg-bg-secondary/50 overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={photo.src}
                      alt={lang === 'en' ? photo.en : photo.zh}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="px-3 py-2 font-noto text-xs text-text-secondary leading-snug border-t border-border-custom/60">
                    {lang === 'en' ? photo.en : photo.zh}
                  </figcaption>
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
