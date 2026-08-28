import { jwtDecode } from "jwt-decode";

export const isAuthenticated = () => {
    const token = localStorage.getItem("token");
    if (token) {
        const decoded = jwtDecode(token);
        localStorage.setItem("userEmail", JSON.stringify(decoded.sub));
        if (decoded.exp && decoded.exp > Date.now() / 1000) {
            return true;
        }
        else {
            return false;
        }
    }
    return false;
};
