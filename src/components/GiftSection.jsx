import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { config } from '../data/site'

export default function GiftSection() {
  const [modalOpen, setModalOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <section className="relative overflow-hidden border-t border-sand-100/10 px-5 py-24 sm:px-8">

      {/* Ambient glow */}
      <div aria-hidden className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-sand-300/6 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-3xl text-center">

        {/* Decorative rule */}
        <div className="mb-10 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-sand-300/40" />
          <span className="font-display text-lg italic text-sand-300/60">a little something</span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-sand-300/40" />
        </div>

        <h2 className="font-display text-4xl font-light italic text-sand-100 sm:text-5xl">
          Bless our beginning
        </h2>

        <p className="mx-auto mt-5 max-w-md text-sm font-light leading-relaxed text-sand-100/55">
          Your presence is the greatest gift. But if you'd like to contribute
          to our new home, {config.bride} &amp; {config.groom} have put together
          a small registry — and their account details are just a tap away.
        </p>

        {/* Single CTA — navigates to gift registry */}
        <button
          type="button"
          onClick={() => navigate('/support')}
          className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-sand px-8 py-3.5 text-sm font-medium uppercase tracking-[0.18em] text-teal-950 shadow-lg shadow-sand/15 transition hover:bg-sand-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sand sm:w-auto"
        >
          <span>Gift the couple</span>
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </button>

      </div>

    </section>
  )
}
