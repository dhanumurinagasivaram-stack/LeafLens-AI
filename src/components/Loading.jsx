function Loading({ message = 'Processing prediction...' }) {
  return (
    <div className="flex min-h-[240px] flex-col items-center justify-center gap-4 rounded-3xl border border-emerald-100 bg-white px-6 py-12 shadow-lg shadow-emerald-100/80">
      <div className="h-16 w-16 animate-spin rounded-full border-4 border-emerald-300 border-t-emerald-600" />
      <p className="max-w-md text-center text-sm text-slate-600">{message}</p>
    </div>
  )
}

export default Loading
