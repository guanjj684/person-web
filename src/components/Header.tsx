/** 顶部导航栏 */
export default function Header() {
  const navItems = [
    { label: '首页', href: '#hero' },
    { label: '关于', href: '#about' },
    { label: '项目', href: '#projects' },
    { label: '联系', href: '#contact' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#hero" className="bg-gradient-to-r from-accent-from to-accent-to bg-clip-text text-lg font-semibold text-transparent">
          Portfolio
        </a>
        <ul className="flex gap-4 sm:gap-6">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm text-white/70 transition-colors hover:text-white sm:text-base"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
