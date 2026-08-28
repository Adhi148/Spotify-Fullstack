// ProtectedRoute.tsx
import { Navigate } from "react-router-dom";
import { isAuthenticated } from "./IsAuthenticated";

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
    return isAuthenticated() ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
