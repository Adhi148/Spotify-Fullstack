// RedirectIfAuthenticated.tsx
import { Navigate } from "react-router-dom";
import { isAuthenticated } from "./IsAuthenticated";

const RedirectIfAuthenticated = ({ children }: { children: JSX.Element }) => {
    return isAuthenticated() ? <Navigate to="/" /> : children;
};

export default RedirectIfAuthenticated;
