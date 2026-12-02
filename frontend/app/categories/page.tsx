import type { ReactNode } from 'react'

type Category = { id: string; parent_id: string | null; name: string }

export const metadata = { title: 'Categories | VelaSupport' }

function Message({ children }: { children: ReactNode }) {
  return (
    <main className="flex-1 bg-secondary px-6 py-10 text-slate-900">
      <p className="mx-auto max-w-4xl">{children}</p>
    </main>
  )
}

export default async function CategoriesPage() {
  let categories: Category[] = []
  try {
    const res = await fetch(`${process.env.API_URL}/api/categories`, {
      cache: 'no-store',
    })
    if (!res.ok) return <Message>Could not load categories ({res.status})</Message>
    categories = await res.json()
  } catch {
    return <Message>Could not reach the API. Is the Go server running?</Message>
  }

  const parents = categories.filter((c) => c.parent_id === null)
  const childrenOf = (id: string) => categories.filter((c) => c.parent_id === id)

  return (
    <main className="flex-1 bg-secondary px-6 py-10 text-slate-900">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold">Categories</h1>
        <p className="mb-8 mt-2 text-slate-700">
          Pick a type of repair to see matching requests.
        </p>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {parents.map((p) => {
            const children = childrenOf(p.id)
            return (
              <li
                key={p.id}
                className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5"
              >
                <h2 className="border-b-4 border-primary bg-tertiary px-4 py-3 text-lg font-bold text-slate-900">
                  {p.name}
                </h2>
                {children.length > 0 && (
                  <ul className="space-y-1 p-4 text-slate-800">
                    {children.map((c) => (
                      <li key={c.id}>{c.name}</li>
                    ))}
                  </ul>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </main>
  )
}