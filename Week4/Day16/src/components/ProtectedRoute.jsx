import { Navigate } from 'react-router-dom';

// In a real app, this value would come from an authentication system.
const isSignedIn = true;

export default function ProtectedRoute({ children }) {
  if (!isSignedIn) {
    return <Navigate to="/contact" replace />;
  }

  return children;
}
