import Link from 'next/link';

export const CONTACT_EMAIL = 'info@altrunsports.com';

export function Store() {
  return <span className="store"><small>Coming soon to the</small>App Store</span>;
}

export function SiteHeader() {
  return (
    <header><div className="wrap">
      <Link href="/" className="logo" style={{ textDecoration: 'none', color: 'var(--ink)' }}>CricCoach<i></i></Link>
      <Link href="/#how">How it works</Link><Link href="/#coach">Coaches</Link><Link href="/#filming">Filming</Link><Link href="/#plans">Plans</Link>
      <span className="soon">Coming soon</span>
    </div></header>
  );
}

export function SiteFooter() {
  return (
    <footer><div className="wrap">
      <h2>Better than yesterday<span className="dot">.</span></h2>
      <div className="row"><p>CricCoach is your batting companion, for players, parents and coaches.</p><Store /></div>
      <div className="legal">
        <span>Kit photos: Manoj Poosam and Mahafuzur Rahman on Pexels. © 2026 Altrun Sports LLC. Apple and App Store are trademarks of Apple Inc.</span>
        <span className="links"><Link href="/support">Support</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link> · <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></span>
      </div>
    </div></footer>
  );
}

/** A plain reading page (privacy, terms, support) with the site's header and footer. */
export function DocPage({ title, updated, children }: { title: string; updated?: string; children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="doc"><div className="wrap">
        <h1>{title}<span className="dot">.</span></h1>
        {updated && <p className="small">Last updated {updated}</p>}
        <div className="docBody">{children}</div>
      </div></main>
      <SiteFooter />
    </>
  );
}
