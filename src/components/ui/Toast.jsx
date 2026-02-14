import React, { useEffect } from 'react';
import { cn } from '../../lib/utils';
import { X } from 'lucide-react';

const Toast = ({ message, type = 'info', onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    const variants = {
        info: 'bg-blue-600 text-white',
        success: 'bg-green-600 text-white',
        error: 'bg-red-600 text-white',
    };

    return (
        <div className={cn("fixed bottom-4 right-4 p-4 rounded-md shadow-lg flex items-center gap-2", variants[type])}>
            <span>{message}</span>
            <button onClick={onClose}><X size={16} /></button>
        </div>
    );
};

export default Toast;
