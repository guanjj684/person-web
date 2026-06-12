/** 项目展示数据，便于后续增删改 */
export interface Project {
  id: string
  name: string
  description: string
  image: string
  techStack: string[]
  link: string
}

export const projects: Project[] = [
  {
    id: '1',
    name: '个人作品集',
    description: '使用 React + TypeScript 构建的响应式个人网站，支持深色主题与流畅动画。',
    image: 'https://placehold.co/800x450/1a1a2e/6366f1?text=Portfolio',
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    link: 'https://github.com',
  },
  {
    id: '2',
    name: '任务管理应用',
    description: '轻量级待办事项管理工具，支持拖拽排序、标签分类与本地持久化存储。',
    image: 'https://placehold.co/800x450/1a1a2e/a855f7?text=Task+App',
    techStack: ['React', 'Vite', 'Zustand'],
    link: 'https://github.com',
  },
  {
    id: '3',
    name: '数据可视化面板',
    description: '实时数据监控仪表盘，集成图表组件与 API 数据拉取，适用于业务指标展示。',
    image: 'https://placehold.co/800x450/1a1a2e/818cf8?text=Dashboard',
    techStack: ['TypeScript', 'Node.js', 'Chart.js'],
    link: 'https://github.com',
  },
]
