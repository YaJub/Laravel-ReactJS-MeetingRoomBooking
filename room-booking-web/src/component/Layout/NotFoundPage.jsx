import React from 'react'
import { Link } from 'react-router';

export default function NotFoundPage() {
    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <h1 className="text-5xl font-bold text-red-500 mb-4">404</h1>
            <p className="text-lg mb-6">Oops! The page you're looking for doesn't exist.</p>
            <Link to="/" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                Go back Home
            </Link>
        </div>
    );
}
