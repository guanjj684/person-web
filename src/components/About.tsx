import { skills } from '../data/skills'

/** 关于我：详细介绍 + 技能列表 */
export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
      <h2 className="mb-6 bg-gradient-to-r from-accent-from to-accent-to bg-clip-text text-3xl font-bold text-transparent">
        关于我
      </h2>
      <p className="mb-8 max-w-2xl leading-relaxed text-white/70">
        我是一名热爱前端开发的工程师，擅长使用 React 和 TypeScript 构建用户友好的界面。
        关注代码质量、性能优化与良好的用户体验。
      </p>
      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span
            key={skill.name}
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/90"
          >
            {skill.name}
          </span>
        ))}
      </div>
    </section>
  )
}
