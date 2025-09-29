import React, { useEffect, useState } from "react";

export default function SuccessToast({ id, message, onClose }) {
    const [progress, setProgress] = useState(100);

    useEffect(() => {
        setProgress(100);
        const duration = 3000;
        const interval = 50;
        const step = (interval / duration) * 100;

        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev <= 0) {
                    clearInterval(timer);
                    onClose(id);
                    return 0;
                }
                return prev - step;
            });
        }, interval);

        return () => clearInterval(timer);
    }, [id, onClose]);

    return (
        <div className="bg-white shadow-lg rounded-lg p-4 w-80 border-l-4 border-green-500 mb-3 animate-slide-in">
            <h3 className="text-green-600 font-semibold mb-1">Success</h3>
            <p className="text-sm text-gray-700">{message}</p>
            <div className="h-1 bg-gray-200 rounded mt-3 overflow-hidden">
                <div
                    className="h-full bg-green-500 transition-all"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
}