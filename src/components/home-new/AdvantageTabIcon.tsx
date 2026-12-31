import clsx from 'clsx'
import { Check } from 'lucide-react'

export function AdvantageTabIcon({ active }: { tabId: string; active: boolean }) {
  return (
    <span
      className={clsx(
        'grid h-11 w-11 shrink-0 place-items-center rounded-xl border transition duration-300',
        active
          ? 'border-transparent bg-[#1d4ed8] text-white shadow-[0_8px_20px_rgb(29_78_216/0.2)]'
          : 'border-[#e3e7f0] bg-white text-[#44506b]',
      )}
      aria-hidden
    >
      <Check size={20} strokeWidth={2.5} />
    </span>
  )
}