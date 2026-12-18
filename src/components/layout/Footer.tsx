import clsx from 'clsx'
import { Link, useLocation } from 'react-router-dom'
import {
  ScrollRevealGroup,
  ScrollRevealItem,
} from '../../animations/ScrollReveal'
import carevieLogo from '../../assets/logo/carevie-logo-dark.png'
import {
  footerBottomTagline,
  footerCarevie,
  footerConnectLinks,
  footerDiscoverLinks,
  footerExploreLinks,
  footerIntro,
} from '../../data/footer'
import { Container } from '../ui'
import { HomeLogoLink } from './HomeLogoLink'
import { Logo } from './Logo'

const DISPLAY_YEAR = 2026

function FooterLinkColumn({
  title,
  links,
  activePath,
}: {
  title: string
  links: ReadonlyArray<{ to: string; label: string }>
  activePath: string
}) {
  return (
    <div>
      <h2 className="site-footer__heading">{title}</h2>
      <ul className="site-footer__links">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className={clsx(activePath === link.to && 'site-footer__link--active')}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  const { pathname } = useLocation()

  return (
    <footer className="site-footer print:hidden">
      <Container>
        <ScrollRevealGroup className="site-footer__grid">
          <ScrollRevealItem>
            <HomeLogoLink className="inline-block rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#078BCB]">
              <Logo />
            </HomeLogoLink>
            <p className="site-footer__intro">{footerIntro}</p>
          </ScrollRevealItem>

          <ScrollRevealItem className="site-footer__link-columns">
            <FooterLinkColumn title="Explore" links={footerExploreLinks} activePath={pathname} />
            <FooterLinkColumn title="Discover" links={footerDiscoverLinks} activePath={pathname} />
            <div className="site-footer__connect site-footer__connect--wide">
              <FooterLinkColumn title="Connect" links={footerConnectLinks} activePath={pathname} />
            </div>
          </ScrollRevealItem>
        </ScrollRevealGroup>

        <ScrollRevealGroup className="site-footer__bottom">
          <ScrollRevealItem as="span">© {DISPLAY_YEAR} Zeldapro. All rights reserved.</ScrollRevealItem>
          <ScrollRevealItem>
            <a
              className="site-footer__carevie"
              href={footerCarevie.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={footerCarevie.label}
            >
              <img
                src={carevieLogo}
                alt="Carevie"
                width={88}
                height={22}
                loading="lazy"
                decoding="async"
              />
            </a>
          </ScrollRevealItem>
          <ScrollRevealItem as="span">{footerBottomTagline}</ScrollRevealItem>
        </ScrollRevealGroup>
      </Container>
    </footer>
  )
}