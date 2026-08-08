import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import predictionService from '../services/predictionService'
import useAuth from '../hooks/useAuth'

function History() {
  const [predictions, setPredictions] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const { authHeaders } = useAuth()

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await predictionService.history(authHeaders)
        setPredictions(response.data.predictions || [])
      } catch (error) {
        toast.error(error || 'Unable to load history.')
      } finally {
        setLoading(false)
      }
    }
    fetchHistory()
  }, [authHeaders])

  const filtered = useMemo(() => {
    return predictions.filter((item) => {
      const matchText = [item.diseaseName, item.description, item.symptoms].join(' ').toLowerCase()
      if (search && !matchText.includes(search.toLowerCase())) return false
      if (filter && item.diseaseName !== filter) return false
      const created = new Date(item.createdAt)
      if (fromDate && created < new Date(fromDate)) return false
      if (toDate && created > new Date(toDate)) return false
      return true
    })
  }, [predictions, search, filter, fromDate, toDate])

  const diseaseNames = Array.from(new Set(predictions.map((item) => item.diseaseName)))

  const handleDelete = async (id) => {
    try {
      await predictionService.deletePrediction(id, authHeaders)
      setPredictions((prev) => prev.filter((item) => item._id !== id))
      toast.success('Record deleted.')
    } catch (error) {
      toast.error(error || 'Unable to delete record.')
    }
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <div className="space-y-8">
        <div className="rounded-[2rem] border border-emerald-100 bg-white p-8 shadow-lg shadow-emerald-100/80">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-emerald-800">Detection history</p>
              <h1 className="mt-2 text-3xl font-bold text-slate-900">Review saved leaf predictions</h1>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <input type="text" placeholder="Search disease or keyword" value={search} onChange={(e) => setSearch(e.target.value)} className="rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-slate-700 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100" />
            <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-slate-700 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100">
              <option value="">All diseases</option>
              {diseaseNames.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
            <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} className="rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-slate-700 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100" />
            <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} className="rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-slate-700 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100" />
          </div>
        </div>

        {loading ? (
          <div className="rounded-[2rem] border border-emerald-100 bg-white p-8 text-center shadow-lg shadow-emerald-100/80">
            <p className="text-slate-600">Loading history…</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-[2rem] border border-emerald-100 bg-white p-10 text-center shadow-lg shadow-emerald-100/80">
            <p className="text-slate-600">No predictions found for your filters.</p>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {filtered.map((item) => (
              <div key={item._id} className="overflow-hidden rounded-[2rem] border border-emerald-100 bg-white shadow-sm">
                <div className="grid gap-6 p-6 sm:grid-cols-[140px_1fr]">
                  <img src={item.imageUrl} alt={item.diseaseName} className="h-36 w-full rounded-3xl object-cover sm:h-full" />
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <h2 className="text-xl font-semibold text-slate-900">{item.diseaseName}</h2>
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">{item.confidence?.toFixed(1)}%</span>
                    </div>
                    <p className="text-sm text-slate-600 line-clamp-3">{item.description}</p>
                    <p className="text-sm text-slate-500">{new Date(item.createdAt).toLocaleDateString()}</p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <button onClick={() => window.location.assign(`/result/${item._id}`)} className="rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800">
                        View Result
                      </button>
                      <button onClick={() => handleDelete(item._id)} className="rounded-full border border-emerald-700 px-4 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default History
