import axios from 'axios';
import { notification } from 'antd';

const api = axios.create({
    baseURL: 'http://localhost:8080',
    headers: { 'Content-Type': 'application/json' },
});

// Global error interceptor
api.interceptors.response.use(
    (res) => res,
    (err) => {
        const msg = err.response?.data?.message || err.response?.data || 'Lỗi không xác định';
        notification.error({
            message: 'Lỗi',
            description: typeof msg === 'string' ? msg : JSON.stringify(msg),
            placement: 'topRight',
        });
        return Promise.reject(new Error(typeof msg === 'string' ? msg : JSON.stringify(msg)));
    }
);

export default api;
