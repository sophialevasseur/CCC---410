import Link from 'next/link'
import Carousel from '../components/carousel'
import JobCard, { type Job } from '../components/jobPosting'

const sampleJobs: Job[] = [
  { id: '1', category: 'Household Appliance Repair', status: 'open', description: 'Oven stopped heating and there is burnt residue inside. Need someone to inspect and repair it.' },
  { id: '2', category: 'Plumbing', status: 'in_progress', description: 'Toilet keeps running and leaks around the base after flushing.' },
  { id: '3', category: 'Household Appliance Repair', status: 'open', description: 'Freezer is icing over and the door no longer seals properly.' },
  { id: '4', category: 'Carpentry', status: 'in_progress', description: 'Front door is cracked near the handle and needs repair or a replacement panel.' },
  { id: '5', category: 'Plumbing', status: 'open', description: 'Shower head leaks at the wall connection and the pressure is very low.' },
  { id: '6', category: 'Painting', status: 'open', description: 'Two bedrooms need repainting after a water stain was repaired.' },
]

const navItems = [
  { label: 'Categories', href: '/categories' },
  { label: 'Q&A', href: '/qa' },
  { label: 'Blog', href: '/blog' },
  { label: 'Mentor/Mentee', href: '/mentorship' },
  { label: 'About Us', href: '/about' },
]

export default function Home() {
  return (
    <main className="flex-1 bg-secondary text-slate-900">
      <h1 className="sr-only">VelaSupport: connect with trusted local repairers</h1>

      <section className="grid md:grid-cols-2">
        <Carousel />

        <div className="flex flex-col bg-tertiary">
          <h2 className="border-b-4 border-secondary bg-tertiary px-4 py-3 text-center text-lg font-bold text-secondary">
            Mission Statement
          </h2>
          <div className="flex flex-1 items-center px-8 py-8">
            <p className="text-secondary text-lg leading-relaxed">
              The focus of this platform is to provide an educational
              website where people can look into repair options while
              contributing to their community. Providing an easy-to-access
              resource can allow those who don&apos;t have the time to research a
              reliable repairer in a pinch.
            </p>
          </div>
        </div>
      </section>

      <nav aria-label="Main sections" className="bg-secondary px-6 py-4">
        <ul className="flex flex-wrap items-center justify-center gap-x-14 gap-y-3">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-full bg-white px-10 py-4 text-sm font-semibold tracking-wide text-tertiary shadow-sm ring-1 ring-black/5 transition duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <form
        action="/"
        method="get"
        role="search"
        className="mx-auto flex max-w-4xl flex-wrap items-center gap-4 px-6 pt-8"
      >
        <label htmlFor="zip" className="sr-only">Location: zip code</label>
        <input
          id="zip"
          name="zip"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={5}
          pattern="[0-9]{5}"
          title="Enter a 5-digit zip code"
          placeholder="Location: Zip Code"
          className="w-full rounded-full bg-white px-6 py-3 text-base text-slate-900 shadow-sm ring-1 ring-black/5 placeholder:text-slate-500 focus:outline-2 focus:outline-offset-2 focus:outline-tertiary sm:w-60"
        />

        <label htmlFor="q" className="sr-only">Search by keyword</label>
        <input
          id="q"
          name="q"
          type="search"
          placeholder="Search: Key Word"
          className="w-full rounded-full bg-white px-6 py-3 text-base text-slate-900 shadow-sm ring-1 ring-black/5 placeholder:text-slate-500 focus:outline-2 focus:outline-offset-2 focus:outline-tertiary sm:flex-1"
        />

        <button
          type="submit"
          className="rounded-full bg-tertiary px-8 py-3 font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          Search
        </button>
      </form>

      <section aria-labelledby="repair-requests" className="mx-auto max-w-4xl px-6 py-8">
        <h2 id="repair-requests" className="mb-6 text-xl font-semibold text-tertiary">
          Recent repair requests
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sampleJobs.map((job) => (
            <li key={job.id}>
              <JobCard job={job} />
            </li>
          ))}
        </ul>
        <div className="mt-8 flex justify-center">
          <Link
            href="/jobs"
            className="rounded-full bg-tertiary px-10 py-3 font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            See more
          </Link>
        </div>
      </section>
    </main>
  )
}