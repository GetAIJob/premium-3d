import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export function Terms() {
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
        Terms of Service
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
            1. Agreement
          </h2>
          <p>
            By engaging GrowthSite you agree to these Terms of Service. These
            terms govern all web design, development, and deployment projects.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3" style={{ color: '#f5f5f5' }}>
            2. Services
          </h2>
          <p>
            GrowthSite provides custom website design, development, and hosting
            services. The exact scope is defined per project in a written proposal
            agreed upon before work begins.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3" style={{ color: '#f5f5f5' }}>
            3. Payment
          </h2>
          <p>
            Payment is due in full upon agreement. For Growth Plan subscribers,
            monthly billing applies as outlined in the subscription agreement. Late
            payments may result in service suspension.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3" style={{ color: '#f5f5f5' }}>
            4. Intellectual Property
          </h2>
          <p>
            Upon full payment, the client receives full ownership of the delivered
            website assets. GrowthSite retains the right to display the work
            in its portfolio.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3" style={{ color: '#f5f5f5' }}>
            5. Limitation of Liability
          </h2>
          <p>
            GrowthSite is not liable for indirect damages, lost revenue, or
            third-party service outages. Our liability is limited to the amount
            paid for the specific project.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3" style={{ color: '#f5f5f5' }}>
            6. Binding Terms
          </h2>
          <p>
            This page is part of a portfolio demo. The binding terms for GrowthSite
            services are published on risesitelab.com.
          </p>
        </section>
      </div>
    </div>
  )
}
