import React from 'react'
import SideBar from '../sidebar/SideBar'
import { Navigate, Outlet } from 'react-router'

export default function AdminLayout() {
    const token = localStorage.getItem('auth_token');
    const role = localStorage.getItem('user_role');

    if (!token) {
        return <Navigate to="/login" replace />
    }

    if (role !== 'admin') {
        return <Navigate to='/' replace />
    }

    return (
        <div className='flex'>
            <SideBar />
            <div className='flex flex-col gap-4 p-4 w-full'>
                <Outlet />
            </div>
        </div>
    )
}
