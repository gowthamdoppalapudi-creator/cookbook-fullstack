import { Link } from 'react-router-dom'

const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center text-center px-4">
    <div>
      <div className="text-7xl mb-6">🍳</div>
      <h1 className="font-serif text-4xl font-semibold text-warm-dark mb-3">Page not found</h1>
      <p className="text-muted mb-8 text-sm">
        Looks like this recipe doesn't exist — or maybe it got eaten.
      </p>
      <Link to="/" className="btn-primary">Back to Home</Link>
    </div>
  </div>
)

export default NotFound
