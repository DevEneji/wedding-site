import { useState } from 'react'
import { config } from '../data/site'
import GiftModal from './GiftModal'

export default function GiftSection() {
  const [showGiftModal, setShowGiftModal] = useState(false)

  return (
    <>
      <section id="gift" className="relative overflow-hidden border-t border-sand-100/10 bg-teal-950 px-5 py-24 sm:px-8">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-sand-300/6 blur-3xl" />
        <div className="relative mx-auto max-w-3xl text-center">
          <div className="mb-10 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-sand-300/40" />
            <span className="font-display text-lg italic text-sand-300/60">a little something</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-sand-300/40" />
          </div>
          <h2 className="font-display text-4xl font-light italic text-sand-100 sm:text-5xl">Bless our beginning</h2>
          <p className="mx-auto mt-5 max-w-md text-sm font-light leading-relaxed text-sand-100/65">
            Your presence is the greatest gift. If you would still like to bless our new beginning, we would be deeply grateful. You can find our bank transfer details by selecting the button below.
          </p>
          <button
            type="button"
            onClick={() => setShowGiftModal(true)}
            className="group mt-8 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-sand px-8 py-3.5 text-sm font-medium uppercase tracking-[0.18em] text-teal-950 shadow-lg shadow-sand/15 transition hover:bg-sand-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sand sm:w-auto"
          >
            <span>Gift the couple</span><span className="transition-transform group-hover:translate-x-0.5">→</span>
          </button>
        </div>
      </section>
      {showGiftModal && <GiftModal onClose={() => setShowGiftModal(false)} />}
    </>
  )
}
