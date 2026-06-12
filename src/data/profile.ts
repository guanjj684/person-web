/** 个人资料数据，Hero 等区域共用 */
export interface Profile {
  name: string
  title: string
  intro: string
  avatar: string
}

export const profile: Profile = {
  name: '张三',
  title: '全栈开发者',
  intro: '专注于构建简洁、现代且高性能的 Web 应用，热爱用代码创造优雅的用户体验。',
  avatar: 'https://placehold.co/200x200/1a1a1a/ffffff?text=Avatar',
}
