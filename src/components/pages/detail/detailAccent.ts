import clsx from 'clsx'

export type DetailAccent = 'blue' | 'brand'

export function detailSectionTitleClass(accent: DetailAccent) {
  return clsx(
    'font-heading text-2xl sm:text-3xl',
    accent === 'brand' ? 'zp-spectrum-heading' : 'text-brand-950',
  )
}

export function detailEyebrowClass(accent: DetailAccent) {
  return clsx(
    'text-xs font-semibold uppercase tracking-[0.14em]',
    accent === 'brand' ? 'zp-spectrum-heading' : 'text-electric-600',
  )
}

export function detailIconAccentClass(accent: DetailAccent) {
  return accent === 'brand'
    ? 'text-[var(--zp-logo-crimson)]'
    : 'text-electric-600'
}

export function detailBulletAccentClass(accent: DetailAccent) {
  return accent === 'brand' ? 'bg-[var(--zp-logo-crimson)]' : 'bg-electric-600'
}

export function detailStepBadgeClass(accent: DetailAccent) {
  return clsx(
    'relative inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-white shadow-sm',
    accent === 'brand'
      ? 'bg-[image:var(--zp-cta-ink-warm)]'
      : 'bg-gradient-to-br from-electric-600 to-brand-800',
  )
}

/** Square icon tile on capability / How AI helps cards */
export function detailIconBadgeClass(accent: DetailAccent, blueStripe?: string) {
  return clsx(
    'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-md',
    accent === 'brand'
      ? 'bg-[image:var(--zp-cta-ink-warm)]'
      : clsx(
          'bg-gradient-to-br',
          blueStripe ?? 'from-electric-600 to-brand-800',
        ),
  )
}

export function detailCardHoverBorderClass(accent: DetailAccent) {
  return accent === 'brand'
    ? 'hover:border-[color-mix(in_srgb,var(--zp-logo-crimson)_48%,#E1E8F2)]'
    : 'hover:border-electric-500/35'
}

export function detailCardGlowClass(accent: DetailAccent) {
  return accent === 'brand'
    ? 'bg-[var(--zp-logo-crimson)]/10'
    : 'bg-electric-500/10'
}

export function detailLinkUnderlineClass(accent: DetailAccent) {
  return accent === 'brand'
    ? 'underline decoration-[var(--zp-logo-crimson)] underline-offset-4 hover:text-[var(--zp-logo-crimson)]'
    : 'underline decoration-[#2878F0] underline-offset-4 hover:text-[#2878F0]'
}

export function detailNavActiveClass(accent: DetailAccent) {
  return accent === 'brand'
    ? 'bg-[rgb(194_61_88/0.1)] text-[var(--zp-logo-crimson)]'
    : 'bg-[#EEF3FC] text-[#2878F0]'
}

export function detailFocusOutline(accent: DetailAccent) {
  return accent === 'brand'
    ? 'focus-visible:outline-[var(--zp-logo-crimson)]'
    : 'focus-visible:outline-[#2878F0]'
}

export function detailPagerClass(accent: DetailAccent) {
  return clsx(
    'min-w-[3.25rem] text-sm font-medium tabular-nums',
    accent === 'brand' ? 'text-[var(--zp-logo-crimson)]' : 'text-brand-950',
  )
}

export function offeringsTabSelectedClass(accent: DetailAccent) {
  return accent === 'brand'
    ? 'zp-offerings-tab-box zp-offerings-tab-box--brand text-brand-950'
    : 'zp-offerings-tab-box zp-offerings-tab-box--blue text-[#0B3B8C]'
}

export function offeringsNumberClass(accent: DetailAccent) {
  return accent === 'brand'
    ? 'text-[var(--zp-logo-crimson)]'
    : 'text-[#2878F0]'
}

export function offeringsOutlineButtonClass(accent: DetailAccent) {
  return accent === 'brand'
    ? 'zp-spectrum-outline text-brand-950 hover:bg-[rgb(194_61_88/0.04)]'
    : 'border-[#2878F0] bg-white text-[#2878F0] hover:bg-[#EEF3FC]'
}

export function offeringsDiscussButtonClass(accent: DetailAccent) {
  return accent === 'brand'
    ? 'zp-brand-btn border-transparent text-white motion-safe:hover:-translate-y-px'
    : 'bg-brand-950 text-on-dark hover:bg-brand-900'
}

export function offeringsIconAccent(accent: DetailAccent) {
  return accent === 'brand' ? 'var(--zp-logo-crimson)' : '#2878F0'
}