import React from 'react'
import { useNavigate } from 'react-router';
import './index.css'
import { FaBan } from 'react-icons/fa';

export default function UserForm({ formData, departments, positions, onChange, onSubmit, isEdit = false }) {
    const navigate = useNavigate();

    return (
        <form onSubmit={onSubmit} className='flex flex-col gap-4 bg-white p-6 rounded-xl shadow-md'>
            <div className='grid grid-cols-2 gap-4'>
                <div className='flex flex-col w-full'>
                    <label htmlFor="full_name" className='text-sm font-medium mb-1 block'>Full Name<span className='text-red-600'>*</span></label>
                    <input
                        name="full_name"
                        value={formData.full_name}
                        onChange={onChange}
                        placeholder='Full Name'
                        className='border p-2 rounded w-full'
                    />
                </div>

                <div className='flex flex-col w-full'>
                    <label htmlFor="username" className='text-sm font-medium mb-1 block'>Username<span className='text-red-600'>*</span></label>
                    <input
                        name="username"
                        value={formData.username}
                        onChange={onChange}
                        placeholder='Username'
                        className={`border p-2 w-full rounded ${isEdit ? 'cursor-not-allowed bg-gray-100' : ''}`}
                        disabled={isEdit}
                    />
                    <span className="hover-icon hidden absolute right-2 top-9 text-gray-400 cursor-not-allowed"><FaBan /></span>
                </div>

                <div className='flex flex-col w-full'>
                    <label htmlFor="email" className='text-sm font-medium mb-1 block'>Email<span className='text-red-600'>*</span></label>
                    <input
                        name="email"
                        value={formData.email}
                        onChange={onChange}
                        placeholder='Email'
                        className='border p-2 rounded'
                    />
                </div>

                <div className='flex flex-col w-full'>
                    <label htmlFor="phone" className='text-sm font-medium mb-1 block'>Phone</label>
                    <input
                        name="phone"
                        value={formData.phone}
                        onChange={onChange}
                        placeholder='Phone'
                        className='border p-2 rounded'
                    />
                </div>

                <div className='flex flex-col w-full'>
                    <label htmlFor="date_of_birth " className='text-sm font-medium mb-1 block'>Date of Birth<span className='text-red-600'>*</span></label>
                    <input
                        name="date_of_birth"
                        type="date"
                        value={formData.date_of_birth}
                        onChange={onChange}
                        placeholder='Date of Birth'
                        className='border p-2 rounded'
                    />
                </div>

                <div className='flex flex-col w-full'>
                    <label htmlFor="role" className='text-sm font-medium mb-1 block'>Role<span className='text-red-600'>*</span></label>
                    <select
                        name="role"
                        onChange={onChange}
                        value={formData.role}
                        className='border p-2 rounded'
                    >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>


                {/* Dropdown Department */}
                <div className='flex flex-col w-full'>
                    <label htmlFor="department_id" className='text-sm font-medium mb-1 block'>Department<span className='text-red-600'>*</span></label>
                    <select
                        name="department_id"
                        value={formData.department_id}
                        onChange={onChange}
                        className='border p-2 rounded'>
                        <option value="">--Choose Department --</option>
                        {departments.map((dep) => (
                            <option key={dep.id} value={dep.id}>
                                {dep.department_name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Dropdown Position */}
                <div className='flex flex-col w-full'>
                    <label htmlFor="position_id" className='text-sm font-medium mb-1 block'>Position<span className='text-red-600'>*</span></label>
                    <select
                        name="position_id"
                        value={formData.position_id}
                        onChange={onChange}
                        className='border p-2 rounded'
                    >
                        <option value="">-- Choose Position --</option>
                        {positions.map((pos) => (
                            <option key={pos.id} value={pos.id}>
                                {pos.position_name}
                            </option>
                        ))}
                    </select>
                </div>

                <label htmlFor="address" className='text-sm font-medium mb-0.5 block leading-tight'>Address</label>
                <textarea
                    name="address"
                    onChange={onChange}
                    placeholder='Address'
                    value={formData.address}
                    className='border p-2 rounded col-span-2'
                />
            </div>



            <div className='flex justify-end gap-2 col-span-2 mt=2'>
                <button
                    type='submit'
                    className='bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded text-sm'
                >
                    {isEdit ? 'Update User' : 'Create New User'}
                </button>
                <button
                    type='button'
                    onClick={() => navigate('/admin/users')}
                    className='bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded text-sm'
                >
                    Back
                </button>
            </div>
        </form>
    );
}
