import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export function Privacy() {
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
        Privacy Policy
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
          <h2
            className="text-xl font-semibold mb-3"
            style={{ color: '#f5f5f5' }}
          >
            1. Data Controller
          </h2>
          <p>
            GrowthSite (risesitelab.com) is the data controller. Contact:{' '}
            <a
              href="https://risesitelab.com/#contact"
              target="_blank"
              rel="noopener"
              style={{ color: '#00FFFF' }}
            >
              contact form
            </a>.
          </p>
        </section>

        <section>
          <h2
            className="text-xl font-semibold mb-3"
            style={{ color: '#f5f5f5' }}
          >
            2. Data We Collect
          </h2>
          <p>
            We collect information you voluntarily provide (name, email, phone) when
            you contact us, as well as anonymised usage analytics (page views,
            session duration). We do not collect sensitive personal data.
          </p>
        </section>

        <section>
          <h2
            className="text-xl font-semibold mb-3"
            style={{ color: '#f5f5f5' }}
          >
            3. How We Use Data
          </h2>
          <p>
            We use your data exclusively to respond to enquiries, deliver contracted
            services, and improve our website. We never sell or share your data with
            third parties for marketing purposes.
          </p>
        </section>

        <section>
          <h2
            className="text-xl font-semibold mb-3"
            style={{ color: '#f5f5f5' }}
          >
            4. Cookies
          </h2>
          <p>
            This website uses essential cookies only. No tracking or advertising
            cookies are used without your explicit consent.
          </p>
        </section>

        <section>
          <h2
            className="text-xl font-semibold mb-3"
            style={{ color: '#f5f5f5' }}
          >
            5. Your Rights (GDPR)
          </h2>
          <p>
            Under the GDPR you have the right to access, correct, delete, or port your
            data. To exercise any right, use the{' '}
            <a
              href="https://risesitelab.com/#contact"
              target="_blank"
              rel="noopener"
              style={{ color: '#00FFFF' }}
            >
              contact form
            </a>. We will respond
            within 30 days.
          </p>
        </section>

        <section>
          <h2
            className="text-xl font-semibold mb-3"
            style={{ color: '#f5f5f5' }}
          >
            6. Retention
          </h2>
          <p>
            We retain contact data for up to 2 years after the last interaction,
            unless you request earlier deletion.
          </p>
        </section>

        <section>
          <h2
            className="text-xl font-semibold mb-3"
            style={{ color: '#f5f5f5' }}
          >
            7. Contact
          </h2>
          <p>
            For any privacy questions:{' '}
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
