import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-8 py-32 text-center">
      <h1 className="text-6xl font-black">404</h1>
      <p className="mt-4 opacity-70">This page could not be found.</p>
      <Link href="/" className="mt-8 inline-block font-semibold" style={{ color: 'var(--accent)' }}>Back home</Link>
    </section>
  )
}
