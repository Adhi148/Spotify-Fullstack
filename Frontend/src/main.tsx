import ReactDOM from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import Router from './Router.tsx'
import { ToastProvider } from './Components/Snackbar/UseSnackbar.tsx'
import Snackbar from './Components/Snackbar/Snackbar.tsx'
import { SongProvider } from './Components/Context/SongContext.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
    // <React.StrictMode>
    <ToastProvider>
        <Snackbar />
        <SongProvider>
            <RouterProvider router={Router} />
        </SongProvider>
    </ToastProvider>
    // </React.StrictMode>,
)
