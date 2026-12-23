import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import { Menu, Phone, X } from 'lucide-react';

import { LanguageToggle } from '@/components/ui/language-toggle';
import { Logo } from '@/components/ui/logo';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { useScrollSpy } from '@/hooks/use-scroll-spy';
import { useScrolled } from '@/hooks/use-scrolled';
import { NAV_LINKS } from '@/lib/constants';
import { useContent } from '@/lib/content-context';
import { telHref } from '@/lib/sanity';
import { cn } from '@/lib/utils';

const sectionIds = ['inicio', ...NAV_LINKS.map((l) => l.href.slice(1))];

export function Navbar() {
  const { t } = useTranslation();
  const { business } = useContent();
  const scrolled = useScrolled(10);
  const activeId = useScrollSpy(sectionIds);
  const menuRef = useRef<HTMLDialogElement>(null);
  const isActive = (href: string) => activeId === href.slice(1);
  const closeMenu = () => menuRef.current?.close();

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300',
          scrolled
            ? 'border-border bg-background text-foreground'
            : 'on-dark border-transparent bg-transparent'
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-4 md:h-20">
          <a href="#inicio" aria-label={t('a11y.home')} className="text-primary shrink-0">
            <Logo className="w-20 md:w-28" />
          </a>

          <nav aria-label={t('a11y.main_nav')} className="hidden lg:block">
            <ul className="flex gap-2">
              {NAV_LINKS.slice(0, -1).map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    aria-current={isActive(link.href) ? 'true' : undefined}
                    className={cn(
                      'hover:text-primary inline-flex min-h-11 items-center px-3 font-sans text-[0.9375rem] transition-colors',
                      isActive(link.href) && 'text-primary'
                    )}
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1 md:gap-2">
            <LanguageToggle />
            <div className="hidden lg:block">
              <ThemeToggle />
            </div>
            <a href="#contacto" className="btn btn-primary hidden min-h-11 px-5 lg:inline-flex">
              {t('nav.contact')}
            </a>
            <a
              href={telHref(business.phone)}
              aria-label={t('a11y.call', { phone: business.phone })}
              className="hover:text-primary grid size-11 place-items-center lg:hidden"
            >
              <Phone size={20} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="hover:text-primary -mr-2.5 grid size-11 place-items-center lg:hidden"
              onClick={() => menuRef.current?.showModal()}
              aria-label={t('a11y.open_menu')}
              aria-haspopup="dialog"
            >
              <Menu size={24} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Native modal dialog: focus trap, Escape and focus return come from the browser */}
      <dialog
        ref={menuRef}
        aria-label={t('a11y.main_nav')}
        className="menu-dialog bg-background text-foreground m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto"
      >
        <div className="flex min-h-full flex-col pb-10">
          <div className="shell flex h-16 shrink-0 items-center justify-between md:h-20">
            <Logo className="text-primary w-20 md:w-28" />
            <button
              type="button"
              className="hover:text-primary -mr-2.5 grid size-11 place-items-center"
              onClick={closeMenu}
              aria-label={t('a11y.close_menu')}
            >
              <X size={24} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label={t('a11y.main_nav')} className="shell mt-4">
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.key} className="border-border border-b">
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={isActive(link.href) ? 'true' : undefined}
                    className={cn(
                      'font-display block py-4 text-2xl',
                      isActive(link.href) && 'text-primary'
                    )}
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="shell mt-auto flex items-center justify-between pt-8">
            <a href={telHref(business.phone)} className="link-underline py-2 text-lg">
              {business.phone}
            </a>
            <ThemeToggle />
          </div>
        </div>
      </dialog>
    </>
  );
}
