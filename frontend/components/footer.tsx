import Link from 'next/link'
import { FaFacebookF, FaGlobe, FaInstagram, FaXTwitter } from 'react-icons/fa6'

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/', Icon: FaInstagram },
  { label: 'Facebook', href: 'https://www.facebook.com/', Icon: FaFacebookF },
  { label: 'X', href: 'https://x.com/', Icon: FaXTwitter },
]

export default function Footer() {
  return (
    <footer className="bg-primary px-4 py-4">
      <div className="rounded-3xl bg-tertiary px-8 py-8 text-slate-900">
        <div className="mx-auto flex max-w-4xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link href="/" className="text-3xl font-bold text-secondary">
              VelaSupports 
            </Link>
            <p className="mt-2 text-sm text-secondary">
              © {new Date().getFullYear()} VelaSupports. All rights reserved.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:items-end">
            <ul className="flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 transition hover:bg-primary"
                  >
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="flex items-center gap-2 text-sm text-secondary">
              <FaGlobe aria-hidden="true" />
              English
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}