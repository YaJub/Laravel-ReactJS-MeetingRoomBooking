import React from 'react'
import { authService } from './authService'
import { Navigate, Outlet } from 'react-router';

export default function PrivateRoute() {
    const isAuthenticated = authService.isAuthenticated();

    return isAuthenticated ? <Outlet /> : <Navigate to='login' replace />
}
