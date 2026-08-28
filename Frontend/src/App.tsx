import { Layout } from "./Components/layout/Layout"
import { Navigate } from "react-router-dom";

const App = () => {

    const isAuthenticated = true;

    if (!isAuthenticated) {
        return <Navigate to="/login" />
    }
    else {
        return (<Layout />)
    }
}

export default App