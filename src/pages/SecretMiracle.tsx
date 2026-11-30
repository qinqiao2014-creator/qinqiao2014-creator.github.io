import { ArrowLeft, ArrowRight, Sparkles, Users, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { Footer } from '../sections/Footer';

const gallery = [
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

const t = {
  zh: {
    back: '返回首页',
    kicker: 'VI · 分享',
    title: '秘奇迹',
    subtitle: '把走过的路，讲给还没走的人。',
    desc: '博尔赫斯写过一个被判死刑的剧作家：行刑的那一瞬，上帝在他脑内拉出整整一年，让他把想写的写完。分享也是这样——把从项目里趟出来的方法，挤进一个正在关闭的窗口，交出去。',
    methodTitle: '反向传播学习法',
    method:
      '从终点往回拆，而不是从序章读下去。先定结果，卡在哪一步就只补那一步，做出来看看，再用反馈进入下一轮。名字借自神经网络的误差回传——有了结果作参照，试错才有方向。',
    steps: ['我要交付什么', '卡在哪一步', '只补那一步', '做出来看看'],
    intro:
      '2026 年，带着这套方法走进高校与社群：南京审计大学、南京大学 AI 产业课、南京农业大学、南京师范大学、金审学院、锦创书城……讲同一件事——不是先学会再开始，是边做边校准。',
    roleTitle: '身份',
    roleDesc: '两个让我把想法落地的身份。',
    roleCards: [
      {
        name: '一起拼码 · 主理人',
        desc: '这些分享之后，被问得最多的一句是「我有个想法，找谁一起做」。一起拼码想做的就是让想法找得到人——先定结果，再倒推路径，陪你把问题拆开。',
        img: '/identity/yqpinma.jpg',
        alt: '在一场校园分享中讲反向传播学习法',
      },
      {
        name: '手工川工作室 · 品牌合伙人',
        desc: '手工川工作室（Lovstudio.AI）致力于探索超级个体的能力边界与孵化。产品弦伴 String Studio——一个本地运行的吉他演奏与歌曲创作工作室，不用背指法，比一个手势就能弹空气吉他。',
        img: '/identity/shougongchuan.jpg',
        alt: '手工川工作室海报：创始人手工川、品牌合伙人阿早、产品弦伴',
      },
    ],
    galleryTitle: '现场',
    galleryDesc: '2026 · 高校与社群分享',
    footerNote: '反向传播学习法是一起拼码的核心方法。',
  },
  en: {
    back: 'Back to home',
    kicker: 'VI · Talks',
    title: 'The Secret Miracle',
    subtitle: 'Telling the road I walked to those who have not walked it yet.',
    desc: 'Borges wrote of a playwright sentenced to death: in the instant of execution, God stretched a whole year inside his head so he could finish what he had to write. Sharing is like that — taking a method carved out of real projects and handing it over before the window closes.',
    methodTitle: 'Backpropagation Learning',
    method:
      'Work backward from the finish line, instead of reading from chapter one. Fix the result first, patch only the step where you are stuck, ship it, then let feedback drive the next round. The name borrows from error backpropagation in neural networks — with an outcome as reference, trial and error finally has a direction.',
    steps: ['What will I deliver', 'Where am I stuck', 'Patch only that step', 'Ship and see'],
    intro:
      'In 2026 I took this method into universities and communities: Nanjing Audit University, Nanjing University AI Industry Course, Nanjing Agricultural University, Nanjing Normal University, Jin Shen College, Jinchuang Bookstore... Always the same point — you do not learn first and start later; you calibrate as you build.',
    roleTitle: 'Roles',
    roleDesc: 'Two roles that turn ideas into things that exist.',
    roleCards: [
      {
        name: 'Yiqi Pinma · Founder',
        desc: 'After these talks, the question I heard most was: "I have an idea — who do I build it with?" Yiqi Pinma exists so ideas can find people — fix the result, work backward, and let someone help you break the problem down.',
        img: '/identity/yqpinma.jpg',
        alt: 'Talking about Backpropagation Learning on campus',
      },
      {
        name: 'Lovstudio.AI · Brand Partner',
        desc: 'Lovstudio.AI explores the boundaries and incubation of solo creators. Its product String Studio is a local guitar-performance and songwriting studio — no chords to memorize, just a gesture to play air guitar.',
        img: '/identity/shougongchuan.jpg',
        alt: 'Lovstudio.AI poster: founder Shougongchuan, brand partner Azao, product String Studio',
      },
    ],
    galleryTitle: 'On site',
    galleryDesc: '2026 · Universities and communities',
    footerNote: 'Backpropagation Learning is the core method of Yiqi Pinma.',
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
          <p className="font-noto text-sm text-text-muted mb-12 max-w-2xl leading-relaxed">{c.desc}</p>

          {/* Method */}
          <section className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-[#9bd8cf]" />
              <h2 className="font-noto font-bold text-lg text-[#9bd8cf]">{c.methodTitle}</h2>
            </div>
            <div className="rounded border border-border-custom bg-bg-secondary/60 p-5 md:p-8">
              <p className="font-noto text-sm text-text-secondary leading-relaxed mb-6">{c.method}</p>
              <div className="flex flex-wrap items-center gap-2">
                {c.steps.map((step, i) => (
                  <span key={step} className="inline-flex items-center gap-2">
                    <span className="inline-flex items-center rounded border border-[#6cbcb2]/40 bg-[#6cbcb2]/10 px-3 py-1.5 font-noto text-xs text-[#9bd8cf]">
                      {step}
                    </span>
                    {i < c.steps.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-text-muted" />}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Role */}
          <section className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-4 h-4 text-[#f4a261]" />
              <h2 className="font-noto font-bold text-lg text-[#f4a261]">{c.roleTitle}</h2>
            </div>
            <p className="font-noto text-sm text-text-secondary leading-relaxed mb-4">{c.intro}</p>
            <p className="font-noto text-sm text-text-muted mb-4">{c.roleDesc}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {c.roleCards.map((card) => (
                <div key={card.name} className="flex flex-col rounded border border-[#f4a261]/30 bg-[#f4a261]/5 overflow-hidden">
                  <div className="h-40 overflow-hidden bg-black/30">
                    <img
                      src={card.img}
                      alt={card.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                      style={card.img.includes('shougongchuan') ? { objectPosition: 'center 78%' } : { objectPosition: 'center 30%' }}
                    />
                  </div>
                  <div className="p-5 flex-1">
                    <h3 className="font-noto font-bold text-base text-[#f4a261] mb-3">{card.name}</h3>
                    <p className="font-noto text-sm text-text-secondary leading-relaxed">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="font-noto text-xs text-text-muted/70 mt-5">{c.footerNote}</p>
          </section>

          {/* Gallery */}
          <section>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-6">
              <h2 className="font-serif-lit font-bold text-2xl text-text-primary">{c.galleryTitle}</h2>
              <span className="font-noto text-xs text-text-muted">{c.galleryDesc}</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {gallery.map((photo) => (
                <figure
                  key={photo.src}
                  className="group rounded border border-border-custom bg-bg-secondary/50 overflow-hidden"
                >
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
