import clsx from 'clsx'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

type ArrowButtonProps = {
  href: string
  children: string
  tone?: 'light' | 'dark' | 'brand'
  className?: string
}

export function ArrowButton({
  href,
  children,
  tone = 'light',
  className,
}: ArrowButtonProps) {
  const light = tone === 'light'
  const brand = tone === 'brand'

  return (
    <Link
      to={href}
      className={clsx(
        'group inline-flex w-fit max-w-full min-h-12 items-stretch overflow-hidden rounded-md text-[15px] font-semibold transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
        light && 'bg-white text-[var(--hn-deep-navy)] focus-visible:outline-white',
        tone === 'dark' && 'bg-[var(--hn-navy)] text-white focus-visible:outline-[var(--hn-navy)]',
        brand &&
          'zp-brand-btn hn-arrow-btn--brand text-white focus-visible:outline-[var(--zp-blue)]',
        className,
      )}
    >
      <span className="px-5 py-3.5">{children}</span>
      <span
        className={clsx(
          'hn-arrow-btn__chevron grid w-12 place-items-center border-l transition-colors duration-200',
          light && 'border-[var(--hn-deep-navy)]/15 group-hover:bg-[var(--hn-tint)]',
          tone === 'dark' && 'border-white/20 group-hover:bg-white/10',
          brand && 'border-white/25 group-hover:bg-white/12',
        )}
        aria-hidden
      >
        <ArrowUpRight size={18} />
      </span>
    </Link>
  )
}