import { profile, type Profile } from '../data/profile'

interface HeroProps {
  /** 个人资料，默认读取 profile 数据 */
  data?: Profile
}

/** 首页 Hero 区域：大标题 + 简介 + 头像 */
export default function Hero({ data = profile }: HeroProps) {
  const { name, title, intro, avatar } = data

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4 py-20 sm:px-6"
    >
      {/* 背景渐变光晕 */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.15)_0%,_transparent_50%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-gradient-to-br from-accent-from/20 to-accent-to/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
        {/* 头像 + 渐变边框 */}
        <div className="rounded-full bg-gradient-to-br from-accent-from to-accent-to p-1 shadow-[0_0_40px_rgba(99,102,241,0.35)]">
          <div className="rounded-full bg-background p-1">
            <img
              src={avatar}
              alt={`${name} 的头像`}
              loading="lazy"
              width={160}
              height={160}
              className="h-32 w-32 rounded-full object-cover sm:h-40 sm:w-40"
            />
          </div>
        </div>

        {/* 大标题 */}
        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-widest text-white/50 sm:text-base">
            {title}
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            <span className="text-foreground">你好，我是 </span>
            <span className="bg-gradient-to-r from-accent-from via-purple-400 to-accent-to bg-clip-text text-transparent">
              {name}
            </span>
          </h1>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            {intro}
          </p>
        </div>

        {/* 快捷导航 */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="rounded-full bg-gradient-to-r from-accent-from to-accent-to px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/25 transition hover:opacity-90"
          >
            查看项目
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/20 px-6 py-2.5 text-sm font-medium text-white/90 transition hover:border-white/40 hover:bg-white/5"
          >
            联系我
          </a>
        </div>
      </div>
    </section>
  )
}
