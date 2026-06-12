import { projects, type Project } from '../data/projects'

interface ProjectCardProps {
  project: Project
}

/** 单个项目卡片：截图 + 标题 + 描述 + 技术栈标签 */
function ProjectCard({ project }: ProjectCardProps) {
  const { name, description, image, techStack, link } = project

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/5 transition-all hover:border-white/20 hover:bg-white/[0.07]">
      {/* 项目截图 */}
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block overflow-hidden"
        aria-label={`查看项目：${name}`}
      >
        <img
          src={image}
          alt={`${name} 项目截图`}
          loading="lazy"
          width={800}
          height={450}
          className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      </a>

      {/* 卡片内容 */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="mb-2 text-lg font-semibold text-foreground sm:text-xl">{name}</h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-white/70 sm:text-base">
          {description}
        </p>

        {/* 技术栈标签 */}
        <div className="mb-4 flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80"
            >
              {tech}
            </span>
          ))}
        </div>

        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm font-medium text-transparent bg-gradient-to-r from-accent-from to-accent-to bg-clip-text transition-opacity hover:opacity-80"
        >
          查看项目
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </a>
      </div>
    </article>
  )
}

interface ProjectsProps {
  /** 项目列表，默认读取 projects 数据 */
  items?: Project[]
}

/** 项目展示：卡片列表 */
export default function Projects({ items = projects }: ProjectsProps) {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mb-10 space-y-2">
        <h2 className="bg-gradient-to-r from-accent-from to-accent-to bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
          项目展示
        </h2>
        <p className="max-w-xl text-white/60">以下是我参与或独立完成的部分项目。</p>
      </div>

      {items.length === 0 ? (
        <p className="text-center text-white/50">暂无项目，敬请期待。</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
          {items.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  )
}
