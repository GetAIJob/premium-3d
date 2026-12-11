import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export function Refund() {
  return (
    <div className="min-h-screen px-6 md:px-12 py-32 max-w-3xl mx-auto">
      <Link
        to="/"
        className="inline-flex items-center gap-2 mb-12 text-sm transition-colors duration-200"
        style={{ color: 'rgba(0,255,255,0.6)' }}
      >
        <ArrowLeft size={14} />
        <span>Back to Home</span>
      </Link>

      <p
        className="text-[10px] tracking-[0.5em] uppercase mb-4"
        style={{ color: 'rgba(0,255,255,0.5)' }}
      >
        Legal
      </p>
      <h1
        className="text-4xl md:text-5xl font-black tracking-tight mb-8"
        style={{ color: '#f5f5f5' }}
      >
        Refund Policy
      </h1>
      <p
        className="text-sm mb-12"
        style={{ color: 'rgba(163,163,163,0.6)' }}
      >
        Last updated: 1 January 2025
      </p>

      <div
        className="space-y-8 text-base font-light leading-relaxed"
        style={{ color: '#a3a3a3' }}
      >
        <section>
          <h2 className="text-xl font-semibold mb-3" style={{ color: '#f5f5f5' }}>
            1. One-Time Projects
          </h2>
          <p>
            For fixed-price projects: if you cancel before work begins, you receive
            a full refund. After project commencement, a partial refund may be issued
            proportional to the work not yet completed, at our discretion.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3" style={{ color: '#f5f5f5' }}>
            2. Growth Plan Subscriptions
          </h2>
          <p>
            Growth Plan monthly fees are non-refundable once the billing period has
            started. You may cancel at any time; cancellation takes effect at the end
            of the current billing period.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3" style={{ color: '#f5f5f5' }}>
            3. Delivery Disputes
          </h2>
          <p>
            If you believe delivered work does not meet the agreed specification,
            contact us within 14 days of delivery via the{' '}
            <a
              href="https://risesitelab.com/#contact"
              target="_blank"
              rel="noopener"
              style={{ color: '#00FFFF' }}
            >
              contact form
            </a>. We will
            review and offer revisions or a partial refund as appropriate.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3" style={{ color: '#f5f5f5' }}>
            4. Refund Process
          </h2>
          <p>
            Approved refunds are processed within 10 business days to the original
            payment method (Wise / PayPal / crypto). Processing times may vary by
            payment provider.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3" style={{ color: '#f5f5f5' }}>
            5. Contact
          </h2>
          <p>
            To request a refund:{' '}
<a
              href="https://risesitelab.com/#contact"
              target="_blank"
              rel="noopener"
              style={{ color: '#00FFFF' }}
            >
              Contact the studio ↗
            </a>
          </p>
        </section>
      </div>
    </div>
  )
}
