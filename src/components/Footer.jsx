function Footer() {
  return (
    <footer className="border-t border-emerald-200 bg-white py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-sm text-slate-500 md:flex-row md:px-8">
        <p>© {new Date().getFullYear()} LeafLens AI. Built for smarter plant care.</p>
        <p>Designed with sustainable agriculture in mind.</p>
      </div>
    </footer>
  )
}

export default Footer
