import { Navigate } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth"

// Guards the dashboard. If the user is not authenticated, every protected
// route bounces to /login. Nothing inside is reachable without signing in.
export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}
