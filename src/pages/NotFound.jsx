import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-3xl flex-col items-center justify-center px-5 text-center">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-800">Page not found</p>
      <h1 className="text-5xl font-bold text-slate-900">404</h1>
      <p className="mt-4 max-w-xl text-slate-600">The page you are looking for does not exist. Return to the dashboard or homepage to continue exploring LeafLens AI.</p>
      <Link to="/" className="mt-8 inline-flex rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800">
        Back to Home
      </Link>
    </section>
  )
}

export default NotFound
