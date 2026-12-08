import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Introduction', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'GitHub', href: '#github-repos' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMenuOpen])

  const handleCloseMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-300/20 bg-[#1b073d]/85 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:border focus:border-[#cb41c6] focus:bg-[#1b073d] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#f9f9f9]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
        <a
          href="#about"
          className="text-lg font-bold tracking-tight text-[#f9f9f9] transition-colors hover:text-[#f0abfc]"
        >
          Nguyen Trung Kien
        </a>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-slate-300/30 p-2 text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc] md:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>

        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-[#f9f9f9] transition-colors hover:text-[#f0abfc]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`${
          isMenuOpen ? 'block' : 'hidden'
        } border-t border-slate-300/20 bg-[#1b073d]/95 px-4 py-3 md:hidden`}
      >
        <ul className="flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={handleCloseMenu}
                className="block rounded-md px-3 py-2 text-sm font-medium text-[#f9f9f9] transition-colors hover:bg-[#270d54] hover:text-[#f0abfc]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header