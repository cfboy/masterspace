import { useTranslation } from 'react-i18next';

import { Moon, Sun } from 'lucide-react';

import { useTheme } from '@/hooks/use-theme';

export function ThemeToggle() {
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const Icon = theme === 'dark' ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="hover:text-primary grid size-11 place-items-center transition-colors"
      aria-label={t(theme === 'dark' ? 'a11y.to_light' : 'a11y.to_dark')}
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  );
}
