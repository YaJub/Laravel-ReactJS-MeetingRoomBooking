import SideBar from '../../../component/sidebar/SideBar';
import UserForm from '../../../component/form/UserForm';
import DepartmentService from '../../../services/DepartmentService';
import PositionService from '../../../services/PositionService';
import UserService from '../../../services/UserService';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import ErrorToast from '../../../component/toast/ErrorToast';
import SuccessToast from '../../../component/toast/SuccessToast';

export default function EditUser() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        full_name: "",
        username: "",
        email: "",
        role: "",
        phone: "",
        date_of_birth: "",
        department_id: "",
        position_id: "",
        address: "",
    })
    const [departments, setDepartments] = useState([]);
    const [positions, setPositions] = useState([]);
    const [toasts, setToasts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [depRes, posRes, userRes] = await Promise.all([
                    DepartmentService.getDepartments(),
                    PositionService.getPositions(),
                    UserService.getUserDetail(id)
                ]);

                setDepartments(depRes.data.data);
                setPositions(posRes.data.data);

                const user = userRes.data.data;

                setFormData({
                    full_name: user.full_name || "",
                    username: user.username || "",
                    email: user.email || "",
                    role: user.role || "user",
                    phone: user.phone || "",
                    date_of_birth: user.date_of_birth ? user.date_of_birth.replace(/\//g, '-') : "",
                    department_id: depRes.data.data.find(d => d.department_name === user.department_name)?.id || "",
                    position_id: posRes.data.data.find(p => p.position_name === user.position_name)?.id || "",
                    address: user.address || "",
                });

                setLoading(false);
            } catch (err) {
                console.error(err);
                addToast("error", "Failed to load data.");
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    const addToast = (type, message) => {
        const toastId = Date.now();
        setToasts(prev => [...prev, { id: toastId, type, message }]);
    };

    const removeToast = (id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await UserService.editUser(id, formData);
            addToast("success", "User updated successfully!");
            const updatedUserRes = await UserService.getUserDetail(id);
            const updatedUser = updatedUserRes.data.data;
            setTimeout(() => {
                navigate("/admin/users", { state: { updatedUser } });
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

        if (loading) {
            return (
                <div className="flex items-center justify-center h-screen">
                    <span>Loading...</span>
                </div>
            );
        }
    };
    return (
        <div className='flex'>
            <div className='flex flex-col gap-4 p-4 w-full'>
                <h2 className='text-2xl font-bold mb-4'>Edit User</h2>
                <UserForm
                    formData={formData}
                    departments={departments}
                    positions={positions}
                    onChange={handleChange}
                    onSubmit={handleSubmit}
                    isEdit={true}
                />
            </div>

            {/* Toast Container */}
            <div className='fixed top-5 right-5 z-50'>
                {toasts.map((toast) =>
                    toast.type === "error" ? (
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
                    )
                )}
            </div>
        </div>
    );
}
