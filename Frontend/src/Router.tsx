import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Login from "./Components/auth/Login";
import SignUp from "./Components/auth/SignUp";
import Content from "./Components/content/Content";
import MainContent from "./Components/content/MainContent";
import PageNotFound from "./Components/pageNotFound/PageNotFound";
import ProtectedRoute from "./Components/pageNotFound/ProtectedRoute";
import RedirectIfAuthenticated from "./Components/pageNotFound/RedirectIfAuthenticated";
import PlayListContent from "./Components/PlayList/PlayListContent";

const Router = createBrowserRouter([
    {
        path: "/",
        element: (
            <ProtectedRoute>
                <App />
            </ProtectedRoute>
        ),
        children: [
            {
                path: "/",
                element: <MainContent />,
                handle: { target: "right" }
            },
            {
                path: "/content/:id",
                element: <Content />,
                handle: { target: "right" }
            },
            {
                path: "/PlayList/:id",
                element: <PlayListContent />,
                handle: { target: "right" }
            }
        ],
    },
    {
        path: "/login",
        element: (
            <RedirectIfAuthenticated>
                <Login />
            </RedirectIfAuthenticated>
        ),
    },
    {
        path: "/signUp",
        element: (
            <RedirectIfAuthenticated>
                <SignUp />
            </RedirectIfAuthenticated>
        ),
    },
    {
        path: "*",
        element: <PageNotFound />,
    },
]);

export default Router;
