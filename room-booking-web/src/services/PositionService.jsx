import axios from "axios";
import axiosClient from "./axiosClient";

const API_URL = "/admin/positions";

const PositionService = {
    getPositions: () => axiosClient.get(API_URL),
}

export default PositionService;