import axios from 'axios';
import axiosClient from './axiosClient';

const API_URL = "/admin/departments"

const DepartmentService = {
    getDepartments: () => axiosClient.get(API_URL),
}

export default DepartmentService;