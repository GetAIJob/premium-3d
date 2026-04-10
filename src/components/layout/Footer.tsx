import { MessageCircle, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="relative px-6 md:px-12 py-16"
      style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
    >
      {/* Top row */}
      <div className="max-w-screen-2xl mx-auto flex items-start justify-between gap-12 flex-wrap mb-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <div
              className="w-5 h-5 flex items-center justify-center rounded-sm"
              style={{
                background: 'rgba(0,255,255,0.1)',
                border: '1px solid rgba(0,255,255,0.3)',
              }}
            >
              <div className="w-2 h-2 rounded-sm" style={{ background: '#00FFFF' }} />
            </div>
            <span
              className="text-sm font-semibold tracking-[0.15em] uppercase"
              style={{ color: '#f5f5f5' }}
            >
              GrowthSite Lab
            </span>
          </div>
          <p
            className="text-sm font-light max-w-xs leading-relaxed"
            style={{ color: 'rgba(163,163,163,0.7)' }}
          >
            Premium web experiences built at the intersection of
            design, mathematics, and performance.
          </p>
        </div>

        {/* Contact */}
        <div>
          <p
            className="text-[10px] tracking-[0.4em] uppercase mb-5"
            style={{ color: 'rgba(0,255,255,0.5)' }}
          >
            Contact
          </p>
          <div className="flex flex-col gap-3">
            <a
              href="https://wa.me/32471725086"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-sm transition-colors duration-200"
              style={{ color: 'rgba(255,255,255,0.45)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#00FFFF')}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = 'rgba(255,255,255,0.45)')
              }
            >
              <MessageCircle size={14} />
              <span>+32 471 72 50 86</span>
            </a>
            <a
              href="mailto:hello@risesitelab.com"
              className="flex items-center gap-2.5 text-sm transition-colors duration-200"
              style={{ color: 'rgba(255,255,255,0.45)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#00FFFF')}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = 'rgba(255,255,255,0.45)')
              }
            >
              <Mail size={14} />
              <span>hello@risesitelab.com</span>
            </a>
          </div>
        </div>

        {/* Legal */}
        <div>
          <p
            className="text-[10px] tracking-[0.4em] uppercase mb-5"
            style={{ color: 'rgba(0,255,255,0.5)' }}
          >
            Legal
          </p>
          <div className="flex flex-col gap-3">
            {[
              { to: '/privacy', label: 'Privacy Policy' },
              { to: '/terms', label: 'Terms of Service' },
              { to: '/refund', label: 'Refund Policy' },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm transition-colors duration-200"
                style={{ color: 'rgba(255,255,255,0.35)' }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')
                }
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div
        className="max-w-screen-2xl mx-auto flex items-center justify-between flex-wrap gap-4 pt-8"
        style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
      >
        <p
          className="text-xs"
          style={{ color: 'rgba(255,255,255,0.2)' }}
        >
          © {year} GrowthSite Lab — risesitelab.com. All rights reserved.
        </p>
        <p
          className="text-xs tracking-wider uppercase"
          style={{ color: 'rgba(0,255,255,0.25)' }}
        >
          Built with precision ◦ Delivered with excellence
        </p>
      </div>
    </footer>
  )
}
