import { Snackbar as MuiSnackbar, Alert } from '@mui/material';
import { useSnackbar } from './UseSnackbar';
import Slide, { SlideProps } from '@mui/material/Slide';

/**
 * Toast component that displays notifications using Material-UI's Snackbar and Alert components
 * @component
 * @returns {JSX.Element} A Snackbar with an Alert component for displaying toast messages
 *
 * @example
 * // Basic usage
 * <Snackbar />
 *
 * // Using with useSnackbar hook
 * const { showToast } = useSnackbar();
 * showSnackbar("Operation successful!");
 *
 * // With options
 * showSnackbar("Error occurred!", {
 *   severity: "error",
 *   onClose: () => console.log("Toast closed"),
 *   autoHideDuration: 5000
 * });
 */
const Snackbar = (): JSX.Element => {
    const { open, message, severity, autoHideDuration, handleClose } = useSnackbar();

    function SlideTransition(props: SlideProps) {
        return <Slide {...props} direction="down" />;
    }

    return (
        <MuiSnackbar
            open={open}
            autoHideDuration={autoHideDuration || 3000}
            slots={{ transition: SlideTransition }}
            onClose={handleClose}
            key={open ? 'toast' + Date.now() : 'toast'}
            anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
            <Alert onClose={handleClose} severity={severity} variant="filled">
                {message}
            </Alert>
        </MuiSnackbar>
    );
};

export default Snackbar;
