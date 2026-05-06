export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-on-surface mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-on-surface mb-2">Page Not Found</h2>
        <p className="text-on-surface-variant mb-6">The page you're looking for doesn't exist.</p>
        <a
          href="/"
          className="inline-block bg-primary text-on-primary px-6 py-2 rounded-lg hover:shadow-lg transition-all"
        >
          Go back home
        </a>
      </div>
    </div>
  )
}
