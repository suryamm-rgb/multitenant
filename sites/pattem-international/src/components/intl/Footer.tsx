import { Wordmark } from './Wordmark'

const onPage = [
  ['About Pattem International', '#about'],
  ['Land, air and sea', '#capabilities'],
  ['Trade support', '#trade-support'],
  ['Exporters and overseas buyers', '#who-we-serve'],
  ['Start an enquiry', '#contact'],
]
const group = [
  ['Pattem International official page', 'https://www.pattemgroup.com/pattem-international'],
  ['Pattem Group website', 'https://www.pattemgroup.com/'],
  ['Privacy policy', 'https://www.pattemgroup.com/privacy-policy'],
  ['Terms and conditions', 'https://www.pattemgroup.com/terms-and-conditions'],
]

export function Footer() {
  return (
    <footer className="bg-navy-3 py-16 text-on-dark" aria-labelledby="foot-title">
      <h2 id="foot-title" className="sr-only">Pattem International</h2>
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="/#top" className="flex items-center gap-3 text-white no-underline" aria-label="Pattem International, back to top">
              <Wordmark className="h-auto w-[118px]" />
              <span className="border-l border-current pl-3 text-[0.8125rem] font-medium tracking-[0.14em] uppercase opacity-90">International</span>
            </a>
            <p className="mt-5 max-w-xs text-muted-dark">International logistics by land, air and sea. A Pattem Group venture.</p>
          </div>
          <nav aria-label="Footer">
            <p className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">On this page</p>
            <ul className="space-y-2.5">
              {onPage.map(([l, h]) => (
                <li key={h}><a className="text-muted-dark no-underline hover:text-white" href={`/${h}`}>{l}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">Pattem Group</p>
            <ul className="space-y-2.5">
              {group.map(([l, h]) => (
                <li key={h}><a className="text-muted-dark no-underline hover:text-white" href={h} rel="noopener">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-muted-dark md:flex-row md:justify-between">
          <span>© 2026 Pattem International, a Pattem Group venture.</span>
          <span>Images are concept brand applications or generated scenes, not photographs of Pattem operations.</span>
        </div>
      </div>
    </footer>
  )
}
