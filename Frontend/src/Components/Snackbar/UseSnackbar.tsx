import { createContext, useContext, useState, ReactNode } from 'react';

export type ToastSeverity = 'success' | 'error' | 'info' | 'warning';


export interface ToastOptions {
    severity?: ToastSeverity;
    onClose?: () => void;
    autoHideDuration?: number;
}

interface ToastContextType {
    open: boolean;
    message: string;
    severity: ToastSeverity;
    autoHideDuration: number;
    showToast: (msg: string, options?: ToastOptions) => void;
    handleClose: () => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useSnackbar = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
};

interface ToastProviderProps {
    children: ReactNode;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
    const [open, setOpen] = useState<boolean>(false);
    const [message, setMessage] = useState<string>('');
    const [severity, setSeverity] = useState<ToastSeverity>('success');
    const [autoHideDuration, setAutoHideDuration] = useState<number>(5000);
    const [onCloseCallback, setOnCloseCallback] = useState<(() => void) | null>(null);

    /**
     * Shows a toast notification with the specified message and options
     * @param {string} msg - The message to display in the toast
     * @param {ToastOptions} [options] - Optional configuration for the toast
     */
    const showToast = (msg: string, options?: ToastOptions): void => {
        setMessage(msg);
        setSeverity(options?.severity || 'success');
        setAutoHideDuration(options?.autoHideDuration || 5000);
        setOpen(true);
        setOnCloseCallback(() => options?.onClose || null);
    };

    /**
     * Closes the toast and calls the onClose callback if provided
     */
    const handleClose = (): void => {
        setOpen(false);
        if (onCloseCallback) {
            onCloseCallback();
        }
    };

    const value = {
        open,
        message,
        severity,
        autoHideDuration,
        showToast,
        handleClose,
    };

    return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
};
