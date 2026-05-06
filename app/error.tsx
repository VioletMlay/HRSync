'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-on-surface mb-4">Something went wrong!</h2>
        <p className="text-on-surface-variant mb-6">{error.message}</p>
        <button
          onClick={() => reset()}
          className="bg-primary text-on-primary px-6 py-2 rounded-lg hover:shadow-lg transition-all"
        >
          Try again
        </button>
      </div>
    </div>
  )
}
