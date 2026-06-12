/** 技能列表数据，便于后续增删改 */
export interface Skill {
  name: string
  category: string
}

export const skills: Skill[] = [
  { name: 'React', category: '前端' },
  { name: 'TypeScript', category: '前端' },
  { name: 'Tailwind CSS', category: '前端' },
  { name: 'Node.js', category: '后端' },
]
