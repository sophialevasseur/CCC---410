import Image from 'next/image'

export type JobStatus = 'open' | 'in_progress'

export type Job = {
  id: string
  category: string
  description: string
  status: JobStatus
  imageSrc?: string
}

const statusStyles: Record<JobStatus, { label: string; className: string }> = {
  open: { label: 'Open', className: 'bg-green-700 text-white' },
  in_progress: { label: 'In Progress', className: 'bg-amber-400 text-slate-900' },
}

export default function JobCard({ job }: { job: Job }) {
  const status = statusStyles[job.status]

  return (
    <article className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5 transition hover:shadow-md">
      <div className="relative aspect-[4/3] bg-tertiary/30">
        {job.imageSrc ? (
          <Image
            src={job.imageSrc}
            alt={`Photo for ${job.category} request`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-600">
            No photo
          </div>
        )}
        <span
          className={`absolute bottom-3 left-3 rounded-md px-3 py-1 text-sm font-semibold ${status.className}`}
        >
          {status.label}
        </span>
      </div>

      <div className="p-4">
        <p className="text-sm font-semibold text-slate-700">{job.category}</p>
        <p className="mt-1 line-clamp-3 text-slate-800">{job.description}</p>
      </div>
    </article>
  )
}