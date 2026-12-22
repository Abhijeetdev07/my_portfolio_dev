import { useEffect } from 'react'
import { LuDownload, LuExternalLink, LuX } from 'react-icons/lu'

/**
 * Modal for previewing the resume PDF inline with options to open in a new tab or download.
 */
const ResumeModal = ({ isOpen, onClose, resumeUrl }) => {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
    >
      <div
        className="relative w-full max-w-5xl h-[88vh] rounded-2xl border border-[rgba(var(--theme-primary-rgb),0.4)] shadow-2xl flex flex-col overflow-hidden"
        style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[var(--border-color)]">
          <h3 className="text-base sm:text-lg font-semibold">
            Resume <span className="text-[var(--theme-primary)]">Preview</span>
          </h3>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs sm:text-sm rounded-lg border border-[var(--border-color)] hover:border-[var(--theme-primary)] hover:text-[var(--theme-primary)] transition-colors flex items-center gap-1.5"
            >
              <span>Open in Tab</span>
              <LuExternalLink className="w-4 h-4" />
            </a>

            <a
              href={resumeUrl}
              download="Abhijeet_Ugale_Resume.pdf"
              className="px-3 py-1.5 text-xs sm:text-sm rounded-lg bg-[var(--theme-primary)] text-gray-900 font-semibold hover:opacity-90 transition-opacity flex items-center gap-1.5"
            >
              <span>Download</span>
              <LuDownload className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg border border-[var(--border-color)] hover:border-[var(--theme-primary)] hover:text-[var(--theme-primary)] transition-colors"
              aria-label="Close resume preview"
            >
              <LuX className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="flex-1 w-full bg-neutral-900">
          <iframe
            src={resumeUrl}
            title="Abhijeet Ugale Resume"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  )
}

export default ResumeModal
