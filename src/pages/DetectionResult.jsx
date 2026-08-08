import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import predictionService from '../services/predictionService'
import useAuth from '../hooks/useAuth'
import Loading from '../components/Loading'

function DetectionResult() {
  const { id } = useParams()
  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(true)
  const { authHeaders } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchPrediction = async () => {
      try {
        const response = await predictionService.getById(id, authHeaders)
        setPrediction(response.data.prediction)
      } catch (error) {
        toast.error(error || 'Unable to load prediction result.')
      } finally {
        setLoading(false)
      }
    }
    fetchPrediction()
  }, [authHeaders, id])

  if (loading) {
    return <Loading message="Loading prediction result..." />
  }

  if (!prediction) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-24 text-center text-slate-700">
        <p className="text-lg font-semibold">Prediction not found.</p>
        <button onClick={() => navigate('/dashboard')} className="mt-6 rounded-3xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800">
          Return to Dashboard
        </button>
      </div>
    )
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_0.55fr]">
        <div className="space-y-8 rounded-[2rem] border border-emerald-100 bg-white p-8 shadow-lg shadow-emerald-100/80">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-800">Detection Result</p>
            <h1 className="text-3xl font-bold text-slate-900">Disease analysis</h1>
          </div>
          <img src={prediction.imageUrl} alt="Detected leaf" className="w-full rounded-[1.75rem] object-cover" />
          <div className="grid gap-4 rounded-3xl border border-emerald-100 bg-emerald-50 p-6">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-slate-600">Disease</p>
              <p className="text-lg font-semibold text-emerald-800">{prediction.diseaseName}</p>
            </div>
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-slate-600">Confidence</p>
              <p className="text-lg font-semibold text-emerald-800">{prediction.confidence?.toFixed(1)}%</p>
            </div>
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-slate-600">Status</p>
              <p className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">Detected</p>
            </div>
          </div>
          <div className="space-y-6">
            <section className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">Description</h2>
              <p className="mt-3 text-slate-600">{prediction.description}</p>
            </section>
            <section className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">Symptoms</h2>
              <p className="mt-3 text-slate-600">{prediction.symptoms}</p>
            </section>
            <section className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">Possible Causes</h2>
              <p className="mt-3 text-slate-600">{prediction.causes}</p>
            </section>
            <section className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">Prevention & Treatment</h2>
              <p className="mt-3 text-slate-600">{prediction.prevention}</p>
              <p className="mt-3 text-slate-600 font-semibold">Recommended treatment:</p>
              <p className="text-slate-600">{prediction.treatment}</p>
            </section>
          </div>
        </div>

        <div className="space-y-6 rounded-[2rem] border border-emerald-100 bg-emerald-50 p-8 shadow-lg shadow-emerald-100/80">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-800">Actions</p>
            <button onClick={() => navigate('/dashboard')} className="w-full rounded-3xl bg-white px-5 py-3 text-sm font-semibold text-emerald-700 shadow-sm transition hover:bg-emerald-100">
              Detect Another Leaf
            </button>
            <button onClick={() => toast.info('Save result available in History soon.')} className="w-full rounded-3xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800">
              Save Result
            </button>
            <button onClick={() => window.print()} className="w-full rounded-3xl border border-emerald-700 bg-white px-5 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100">
              Download Report
            </button>
            <button onClick={() => navigate('/history')} className="w-full rounded-3xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700">
              View History
            </button>
          </div>
          <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">Note</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              If the model is unable to confidently identify the disease, please upload a clearer image with a visible leaf surface.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DetectionResult
