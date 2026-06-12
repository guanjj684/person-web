/** 联系方式：邮箱、GitHub、社交媒体链接 */
const contactLinks = [
  { label: '邮箱', href: 'mailto:hello@example.com' },
  { label: 'GitHub', href: 'https://github.com' },
  { label: 'Twitter', href: 'https://twitter.com' },
]

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
      <h2 className="mb-6 bg-gradient-to-r from-accent-from to-accent-to bg-clip-text text-3xl font-bold text-transparent">
        联系方式
      </h2>
      <p className="mb-8 text-white/70">欢迎通过以下方式与我取得联系。</p>
      <ul className="flex flex-col gap-4 sm:flex-row sm:gap-6">
        {contactLinks.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-5 py-3 text-sm transition-colors hover:border-white/20 hover:bg-white/10"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
