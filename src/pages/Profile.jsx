import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import authService from '../services/authService'
import useAuth from '../hooks/useAuth'

function Profile() {
  const { user, authHeaders, login } = useAuth()
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setName(user?.name || '')
    setEmail(user?.email || '')
  }, [user])

  const handleUpdate = async (event) => {
    event.preventDefault()
    setLoading(true)
    try {
      const response = await authService.updateProfile({ name, email }, authHeaders)
      login({ token: localStorage.getItem('leaflens_token'), user: response.data.user })
      toast.success('Profile updated successfully.')
    } catch (error) {
      toast.error(error || 'Unable to update profile.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="mx-auto max-w-3xl px-5 py-24 md:px-8">
      <div className="rounded-[2rem] border border-emerald-100 bg-white p-8 shadow-lg shadow-emerald-100/80">
        <h1 className="text-3xl font-bold text-slate-900">Your Profile</h1>
        <p className="mt-3 text-slate-600">Update your account details and review your profile information.</p>
        <form onSubmit={handleUpdate} className="mt-8 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Full Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-3xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-slate-900 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-3xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-slate-900 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100" />
          </div>
          <div className="space-y-2 rounded-3xl border border-emerald-100 bg-emerald-50 p-4">
            <p className="text-sm font-semibold text-slate-700">Account created</p>
            <p className="text-sm text-slate-600">{new Date(user?.createdAt).toLocaleDateString()}</p>
          </div>
          <button type="submit" disabled={loading} className="w-full rounded-3xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-emerald-400">
            {loading ? 'Saving…' : 'Update Profile'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default Profile
