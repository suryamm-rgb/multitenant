export function Footer() {
  return (
    <footer className="bg-ink pt-16 pb-8 text-paper">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-xl font-semibold">Pattem Foodworks</p>
            <p className="mt-4 max-w-sm text-paper/70">
              The food-processing and supply venture of Pattem Group. Staples and masalas, from farmers&rsquo; fields to everyday meals.
            </p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <h2 className="font-sans text-sm font-semibold tracking-widest uppercase">On this page</h2>
            <ul className="mt-4 grid gap-2.5 text-paper/80">
              <li><a href="/#meet">Meet Foodworks</a></li>
              <li><a href="/#processing">Rice processing</a></li>
              <li><a href="/#foods">Our foods</a></li>
              <li><a href="/#partners">Partnerships</a></li>
              <li><a href="/#enquire">Enquire</a></li>
              <li><a href="/blog">Blog</a></li>
            </ul>
          </nav>
          <div className="md:col-span-3">
            <h2 className="font-sans text-sm font-semibold tracking-widest uppercase">Pattem Group</h2>
            <ul className="mt-4 text-paper/80">
              <li><a href="https://www.pattemgroup.com">Pattem Group</a></li>
            </ul>
          </div>
        </div>
        <p className="mt-16 border-t border-paper/20 pt-6 text-sm text-paper/60">
          &copy; Pattem Foodworks, a Pattem Group venture. Images are illustrative unless stated.
        </p>
      </div>
    </footer>
  )
}
