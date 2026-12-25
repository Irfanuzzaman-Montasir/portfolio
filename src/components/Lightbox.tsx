import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryImage } from '../data/projects'

interface LightboxProps {
  images: GalleryImage[]
  activeIndex: number | null
  onClose: () => void
  onChange: (index: number) => void
}

export function Lightbox({ images, activeIndex, onClose, onChange }: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && images.length > 1) {
        onChange((activeIndex + 1) % images.length)
      }
      if (e.key === 'ArrowLeft' && images.length > 1) {
        onChange((activeIndex - 1 + images.length) % images.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeIndex, images.length, onClose, onChange])

  if (activeIndex === null) return null
  const current = images[activeIndex]
  if (!current) return null

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-ink/95 text-canvas backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between border-b border-canvas/10 px-5 py-4 md:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-canvas/60 tabular-nums">
            {activeIndex + 1} / {images.length}
          </span>
          <span className="text-canvas/25">·</span>
          <span className="text-xs font-medium text-canvas/90">{current.tag}</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-canvas/20 text-canvas/85 transition-colors hover:border-canvas/50 hover:text-canvas focus:outline-none focus:ring-2 focus:ring-canvas/50"
          aria-label="Close image viewer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Image Canvas */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-auto p-4 md:p-8"
        onClick={onClose}
      >
        {images.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onChange((activeIndex - 1 + images.length) % images.length)
            }}
            className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-canvas/20 bg-ink/75 text-canvas/90 transition-colors hover:border-canvas/60 hover:bg-ink md:left-6"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <img
          src={current.src}
          alt={current.alt}
          className="max-h-[76vh] w-auto max-w-full rounded-sm bg-white object-contain shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        />

        {images.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onChange((activeIndex + 1) % images.length)
            }}
            className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-canvas/20 bg-ink/75 text-canvas/90 transition-colors hover:border-canvas/60 hover:bg-ink md:right-6"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Caption Bar */}
      <div
        className="border-t border-canvas/10 px-5 py-4 text-center md:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="mx-auto max-w-3xl text-xs leading-relaxed text-canvas/80 md:text-sm">
          {current.caption}
        </p>
      </div>
    </div>
  )
}
