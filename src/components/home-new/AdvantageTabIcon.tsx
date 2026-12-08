import clsx from 'clsx'
import { Check } from 'lucide-react'

const shells: Record<string, string> = {
  business: 'bg-[var(--hn-violet)]',
  engineering: 'bg-[var(--hn-blue)]',
  responsible: 'bg-[var(--hn-teal)]',
  partnership: 'bg-[var(--hn-teal-mid)]',
}

export function AdvantageTabIcon({ tabId, active }: { tabId: string; active: boolean }) {
  const shell = shells[tabId] ?? shells.business

  return (
    <span
      className={clsx(
        'grid h-11 w-11 shrink-0 place-items-center rounded-xl border transition duration-300',
        active
          ? clsx(shell, 'border-transparent text-white shadow-[0_8px_20px_rgb(11_31_92/0.12)]')
          : 'border-[var(--hn-border)] bg-[var(--hn-canvas)] text-[var(--hn-body-muted)]',
      )}
      aria-hidden
    >
      <Check size={20} strokeWidth={2.5} />
    </span>
  )
}