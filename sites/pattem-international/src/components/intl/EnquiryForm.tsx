'use client'

import { useState } from 'react'

import { Arrow } from './Lines'

const field = 'mt-1.5 w-full rounded-md border border-line bg-white px-3.5 py-3 text-base text-ink outline-none focus:border-blue focus:ring-2 focus:ring-blue/30'
const label = 'block text-sm font-semibold text-ink'
const seg = 'cursor-pointer rounded-md border border-line bg-white px-4 py-3 text-sm font-semibold text-ink peer-checked:border-blue peer-checked:bg-blue-tint peer-focus-visible:ring-2 peer-focus-visible:ring-blue'

function Radio({ name, id, value, text, sub, required }: { name: string; id: string; value: string; text: string; sub?: string; required?: boolean }) {
  return (
    <div>
      <input className="peer sr-only" type="radio" id={id} name={name} value={value} required={required} />
      <label htmlFor={id} className={`${seg} block h-full`}>
        {text}
        {sub && <small className="block text-xs font-normal text-muted">{sub}</small>}
      </label>
    </div>
  )
}

/**
 * Enquiry form (UI from the design). No submission endpoint has been approved yet,
 * so nothing is sent: the form validates and shows a notice.
 */
export function EnquiryForm({ notice, submitLabel }: { notice?: string | null; submitLabel?: string | null }) {
  const [status, setStatus] = useState<{ tone: 'err' | 'warn'; text: string } | null>(null)

  return (
    <form
      id="enquiry-form"
      noValidate
      className="rv rounded-xl bg-white p-6 text-ink shadow-2xl md:p-9"
      onSubmit={(e) => {
        e.preventDefault()
        const form = e.currentTarget
        if (!form.checkValidity()) {
          setStatus({ tone: 'err', text: 'Please complete the required fields. The first one missing is now focused.' })
          ;(form.querySelector(':invalid') as HTMLElement | null)?.focus()
          return
        }
        setStatus({ tone: 'warn', text: 'Not sent. This development version has no approved enquiry destination, so your details were not transmitted or stored.' })
      }}
    >
      <fieldset>
        <legend className={label}>I am</legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          <Radio name="role" id="r-exporter" value="Indian exporter" text="Indian exporter" sub="Sending goods from India" required />
          <Radio name="role" id="r-buyer" value="Overseas buyer" text="Overseas buyer" sub="Buying from an Indian supplier" />
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div><label className={label} htmlFor="f-name">Name</label><input className={field} id="f-name" name="name" autoComplete="name" required /></div>
        <div><label className={label} htmlFor="f-org">Organisation</label><input className={field} id="f-org" name="organisation" autoComplete="organization" required /></div>
        <div className="sm:col-span-2"><label className={label} htmlFor="f-email">Business email</label><input className={field} type="email" id="f-email" name="email" autoComplete="email" required /></div>
        <div><label className={label} htmlFor="f-origin">Origin</label><input className={field} id="f-origin" name="origin" placeholder="City or state in India" required /></div>
        <div><label className={label} htmlFor="f-dest">Destination</label><input className={field} id="f-dest" name="destination" placeholder="Country and city" required /></div>
        <div className="sm:col-span-2"><label className={label} htmlFor="f-cargo">Cargo</label><textarea className={`${field} min-h-28`} id="f-cargo" name="cargo" placeholder="What is moving, and what support do you need?" required /></div>
      </div>

      <fieldset className="mt-6">
        <legend className={label}>Transport preference <span className="font-normal text-muted">(optional)</span></legend>
        <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Radio name="mode" id="m-land" value="Land" text="Land" />
          <Radio name="mode" id="m-air" value="Air" text="Air" />
          <Radio name="mode" id="m-sea" value="Sea" text="Sea" />
          <Radio name="mode" id="m-guide" value="Need guidance" text="Need guidance" />
        </div>
      </fieldset>

      <div className="mt-5">
        <label className={label} htmlFor="f-vol">Readiness or size <span className="font-normal text-muted">(optional)</span></label>
        <input className={field} id="f-vol" name="volume" placeholder="For example: approximate volume, or when the goods are ready" />
      </div>

      {notice && <p className="mt-6 rounded-md bg-cool p-4 text-sm text-muted">{notice}</p>}

      <button className="btn btn-dark mt-6" type="submit">
        {submitLabel || 'Send enquiry'} <Arrow />
      </button>
      <p role="status" aria-live="polite" className={`mt-4 text-sm ${status?.tone === 'err' ? 'text-red-600' : 'text-muted'}`}>
        {status?.text}
      </p>
    </form>
  )
}
