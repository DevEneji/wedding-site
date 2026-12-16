import { useEffect, useRef, useState } from 'react'
import { config } from '../data/site'

export default function GiftModal({ onClose }) {
  const dialogRef      = useRef(null)
  const closeRef       = useRef(null)
  const previousFocus  = useRef(null)
  const [copiedAccount, setCopiedAccount] = useState('')

  const copyAccountNumber = async (label, number) => {
    try {
      await navigator.clipboard.writeText(number)
      setCopiedAccount(label)
      window.setTimeout(() => setCopiedAccount(''), 1800)
    } catch {
      setCopiedAccount('')
    }
  }

  useEffect(() => {
    previousFocus.current = document.activeElement
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = e => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return }
      if (e.key !== 'Tab' || !dialogRef.current) return
      const focusable = dialogRef.current.querySelectorAll(
        'button, a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
      const first = focusable[0]
      const last  = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus() }
    }

    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      previousFocus.current?.focus?.()
    }
  }, [onClose])



  return (
    <div
      className="modal-backdrop fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-teal-950/85 px-4 py-6"
      onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="gift-modal-title"
        aria-describedby="gift-modal-description"
        tabIndex={-1}
        className="animate-modal-in relative my-auto w-full max-w-xl overflow-hidden rounded-[2rem] border border-sand-100/15 bg-gradient-to-b from-teal-900 to-teal-950 p-6 shadow-2xl shadow-black/60 outline-none sm:p-9"
      >
        {/* Ambient glow */}
        <div aria-hidden className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-sand-300/12 blur-3xl" />

        {/* Close */}
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close gift details"
          className="absolute right-4 top-4 z-20 flex h-12 w-12 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-sand-100/20 bg-teal-950/60 text-2xl text-sand-100/75 transition hover:border-sand-100/50 hover:bg-sand-100/15 hover:text-sand-100 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sand"
        >
          <span aria-hidden="true" className="pointer-events-none">
            ×
          </span>
        </button>

        {/* Header */}
        <div className="relative text-center">
          <p className="text-[10px] uppercase tracking-[0.35em] text-sand-300/75">
            A gift of love
          </p>
          <h2
            id="gift-modal-title"
            className="mt-3 font-display text-4xl font-light italic text-sand-100 sm:text-5xl"
          >
            Bless our beginning
          </h2>
          <p
            id="gift-modal-description"
            className="mx-auto mt-4 max-w-md text-sm font-light leading-relaxed text-sand-100/60"
          >
            Your presence is already the greatest gift. If you'd like to contribute to our new home, we would be sincerely grateful.
          </p>
        </div>

        <div className="relative mt-8 space-y-4">
          <p className="text-center text-[10px] uppercase tracking-[0.3em] text-sand-300/70">Bank transfer details</p>
          <div className="rounded-2xl border border-sand-100/15 bg-teal-950/45 p-5 sm:p-6">
            <p className="text-[10px] uppercase tracking-[0.25em] text-sand-300/70">Bride's account</p>
            <p className="mt-3 font-display text-2xl italic text-sand-100">Praise-El Ugwuchinyerem Ibekwe</p>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
              <dt className="text-sand-100/45">Bank</dt><dd className="text-right text-sand-100/85">OPay</dd>
              <dt className="text-sand-100/45">Account number</dt><dd className="text-right font-medium tracking-wider text-sand-100">7012525987</dd>
            </dl>
            <button type="button" onClick={() => copyAccountNumber('bride', '7012525987')} className="mt-4 w-full rounded-full border border-sand-100/20 px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-sand-200 transition hover:bg-sand-100/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sand">
              {copiedAccount === 'bride' ? 'Copied account number' : 'Copy account number'}
            </button>
          </div>
          <div className="rounded-2xl border border-sand-100/15 bg-teal-950/45 p-5 sm:p-6">
            <p className="text-[10px] uppercase tracking-[0.25em] text-sand-300/70">Groom's account</p>
            <p className="mt-3 font-display text-2xl italic text-sand-100">Ezeanaka Sylvester Okechukwu</p>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
              <dt className="text-sand-100/45">Bank</dt><dd className="text-right text-sand-100/85">OPay</dd>
              <dt className="text-sand-100/45">Account number</dt><dd className="text-right font-medium tracking-wider text-sand-100">9035632541</dd>
            </dl>
            <button type="button" onClick={() => copyAccountNumber('groom', '9035632541')} className="mt-4 w-full rounded-full border border-sand-100/20 px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-sand-200 transition hover:bg-sand-100/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sand">
              {copiedAccount === 'groom' ? 'Copied account number' : 'Copy account number'}
            </button>
          </div>
          <p className="text-center text-xs font-light leading-relaxed text-sand-100/50">Thank you for celebrating with us and for every gift, big or small.</p>
        </div>

        {/* Sign-off */}
        <div className="relative mt-7 border-t border-sand-100/10 pt-6 text-center">
          <p className="font-display text-lg italic text-sand-300">
            With love, {config.bride} &amp; {config.groom}
          </p>
          <p className="mt-2 text-xs font-light text-sand-100/38">
            Thank you for helping us build our home.
          </p>
        </div>
      </div>
    </div>
  )
}
