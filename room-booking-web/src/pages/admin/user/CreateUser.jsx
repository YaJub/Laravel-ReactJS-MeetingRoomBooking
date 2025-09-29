import React, { useEffect, useRef, useState } from 'react'
import UserService from '../../../services/UserService';
import DepartmentService from '../../../services/DepartmentService';
import PositionService from '../../../services/PositionService';
import SideBar from '../../../component/sidebar/SideBar';
import UserForm from '../../../component/form/UserForm';
import { useNavigate } from 'react-router';
import ErrorToast from '../../../component/toast/ErrorToast';
import SuccessToast from '../../../component/toast/SuccessToast';

export default function CreateUser() {
    const [formData, setFormData] = useState({
        full_name: "",
        username: "",
        email: "",
        role: "user",
        phone: "",
        date_of_birth : "",
        department_id: "",
        position_id: "",
        address: "",
    });
    const [departments, setDepartments] = useState([]);
    const [positions, setPositions] = useState([]);
    const [toasts, setToasts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const depRes = await DepartmentService.getDepartments();
                setDepartments(depRes.data.data);
                const posRes = await PositionService.getPositions();
                setPositions(posRes.data.data);
            } catch (err) {
                console.error('Failed to fetch data', err);
            }
        };
        fetchData();
    }, []);

    const addToast = (type, message) => {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, type, message }]);
    }

    const removeToast = (id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await UserService.createNewUser(formData);
            addToast("success", "User created Successfully!");
            const newUser = res.data.data;
            const fullUserRes = await UserService.getUserDetail(newUser.id);
            setTimeout(() => {
                navigate("/admin/users", { state: { newUser: fullUserRes.data.data } });
            }, 1200);
        } catch (err) {
            console.error(err.response?.data || err.message);
            if (err.response?.data?.errors) {
                const firstError = Object.values(err.response.data.errors).flat()[0];
                addToast("error", firstError);
            } else {
                addToast("error", "Something went wrong.");
            }
        }
    };
    return (
        <div className='flex'>
            <div className='flex flex-col gap-4 p-4 w-full'>
                <h2 className='text-2xl font-bold mb-4'>Create New User</h2>
                <UserForm
                    formData={formData}
                    departments={departments}
                    positions={positions}
                    onChange={handleChange}
                    onSubmit={handleSubmit}
                />
            </div>

            {/* Toast Container */}
            <div className='fixed top-5 right-5 z-50'>
                {
                    toasts.map((toast) => toast.type === "error" ? (
                        <ErrorToast
                            key={toast.id}
                            id={toast.id}
                            message={toast.message}
                            onClose={removeToast}
                        />
                    ) : (
                        <SuccessToast
                            key={toast.id}
                            id={toast.id}
                            message={toast.message}
                            onClose={removeToast}
                        />
                    ))
                }
            </div>
        </div>
    );
}