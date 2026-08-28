import axios from "axios"

const axiosInstance = axios.create({
    baseURL : "http://localhost:2001",
    timeout: 10000
})

axiosInstance.interceptors.request.use(
    ( config ) => {
        const token = localStorage.getItem("token")
        if(token){
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config
    },
    (error) => {
        return Promise.reject(error);
    }
)

axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        console.error("API Error:", error.response?.data || error.message);
        return Promise.reject(error);
    }
);

export default axiosInstance;