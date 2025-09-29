import axios from 'axios';
import axiosClient from './axiosClient';

const UserService = {
    getUserList: ({ keyword, status, department, position, params }) => {
        const searchParams = new URLSearchParams();

        if (keyword) searchParams.append('keyword', keyword);
        if (status) searchParams.append("status", status);
        if (department) searchParams.append("department", department);
        if (position) searchParams.append("position", position);

        if (params) {
            const sortBy = params.sortBy && params.sortBy !== 'null' ? params.sortBy : 'id';
            const sortDir = params.sortDir && ['asc', 'desc'].includes(params.sortDir.toLowerCase())
                ? params.sortDir
                : 'asc';
            const size = params.size ?? 10;
            const page = params.page ?? 1;

            searchParams.append("sortBy", sortBy);
            searchParams.append("sortDir", sortDir);
            searchParams.append("size", size);
            searchParams.append("page", page);
        }

        return axiosClient.get("admin/users", { params: searchParams });
    },

    getUserDetail: (id) => axiosClient.get(`admin/users/${id}`),
    createNewUser: (data) => axiosClient.post(`admin/users`, data),
    editUser:(id, data)=> axiosClient.put(`admin/users/${id}`, data)
}

export default UserService;
