'use client'

import { useState } from 'react'

/** Enquiry form UI. No inbox is connected yet, so it validates and shows a notice; nothing is sent. */
export function EnquiryForm({ roles, interests, notice, submitLabel }: { roles: string[]; interests: string[]; notice?: string | null; submitLabel?: string | null }) {
  const [status, setStatus] = useState('')
  return (
    <form
      noValidate
      className="rv rounded-[10px] bg-paper p-6 text-ink shadow-[0_40px_70px_-40px_rgb(0_0_0/.6)] md:p-12"
      onSubmit={(e) => {
        e.preventDefault()
        const form = e.currentTarget
        if (!form.checkValidity()) {
          form.reportValidity()
          setStatus('Please complete the highlighted fields.')
          return
        }
        setStatus(notice || 'Design preview: this form is not yet connected to an inbox, so nothing was sent.')
      }}
    >
      <fieldset className="mb-8">
        <legend className="mb-3 text-sm font-semibold">I am enquiring as</legend>
        <div className="chips flex flex-wrap gap-2.5">
          {roles.map((r, i) => (
            <span key={r} className="contents">
              <input type="radio" name="role" id={`r${i}`} value={r} defaultChecked={i === 0} />
              <label htmlFor={`r${i}`}>{r}</label>
            </span>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="field">Your name<input name="name" autoComplete="name" required /></label>
        <label className="field">Business<input name="business" autoComplete="organization" required /></label>
        <label className="field">Business email<input name="email" type="email" autoComplete="email" required /></label>
        <label className="field">Phone (optional)<input name="phone" type="tel" autoComplete="tel" /></label>
        <label className="field sm:col-span-2">
          Country and market you serve
          <input name="market" required />
          <span className="text-xs font-normal text-muted">For example, a city or region in India, or another country.</span>
        </label>
      </div>
      <fieldset className="mt-8 mb-6">
        <legend className="mb-3 text-sm font-semibold">Products of interest</legend>
        <div className="chips flex flex-wrap gap-2.5">
          {interests.map((r, i) => (
            <span key={r} className="contents">
              <input type="checkbox" name="interest" id={`c${i}`} value={r} />
              <label htmlFor={`c${i}`}>{r}</label>
            </span>
          ))}
        </div>
      </fieldset>
      <label className="field">Anything we should know<textarea name="message" /></label>
      <button type="submit" className="btn mt-8 w-full !border-ink !bg-ink">{submitLabel || 'Send enquiry'}</button>
      <p role="status" aria-live="polite" className="mt-4 min-h-6 text-sm">{status}</p>
    </form>
  )
}
