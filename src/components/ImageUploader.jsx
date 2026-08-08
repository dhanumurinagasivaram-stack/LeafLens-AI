import { useCallback, useRef, useState } from 'react'
import { UploadCloud, Trash2, ImagePlus } from 'lucide-react'

const acceptedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']

function ImageUploader({ image, setImage, setPreview, preview }) {
  const [error, setError] = useState('')
  const fileInput = useRef(null)

  const handleFile = useCallback(
    (file) => {
      if (!file) return
      if (!acceptedTypes.includes(file.type)) {
        setError('Please upload a JPG, JPEG, PNG or WEBP image.')
        return
      }
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size must be under 5MB.')
        return
      }
      setError('')
      setImage(file)
      setPreview(URL.createObjectURL(file))
    },
    [setImage, setPreview]
  )

  const handleDrop = useCallback(
    (event) => {
      event.preventDefault()
      const file = event.dataTransfer.files[0]
      handleFile(file)
    },
    [handleFile]
  )

  return (
    <div>
      <div
        className="group relative rounded-[2rem] border-2 border-dashed border-emerald-200 bg-emerald-50/60 p-6 text-center transition hover:border-emerald-300 hover:bg-emerald-100"
        onDrop={handleDrop}
        onDragOver={(event) => event.preventDefault()}
        onClick={() => fileInput.current?.click()}
      >
        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(event) => handleFile(event.target.files?.[0])}
        />
        {preview ? (
          <div className="relative">
            <img src={preview} alt="Leaf preview" className="mx-auto mb-4 max-h-72 rounded-3xl object-contain" />
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                setImage(null)
                setPreview('')
              }}
              className="absolute right-4 top-4 inline-flex items-center rounded-full bg-white/90 px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-100"
            >
              <Trash2 className="mr-2 h-4 w-4" /> Remove
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-700">
              <UploadCloud className="h-8 w-8" />
            </div>
            <div>
              <p className="text-lg font-semibold text-slate-800">Upload or drag & drop a leaf image</p>
              <p className="text-sm text-slate-500">JPG, JPEG, PNG, WEBP up to 5MB</p>
            </div>
            <button type="button" className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700">
              <ImagePlus className="h-4 w-4" /> Choose Image
            </button>
          </div>
        )}
      </div>
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
    </div>
  )
}

export default ImageUploader
