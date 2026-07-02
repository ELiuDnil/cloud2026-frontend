import axios from "axios";
import { ElMessage } from 'element-plus'

const service = axios.create({
    baseURL: 'http://localhost:8080',
    timeout: 10 * 1000
})

service.interceptors.request.use(
    (config) => {
        const isLoginAPI = config.url?.includes("/login")
        const token =   localStorage.getItem('token')

        if(!isLoginAPI && token){
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    }, (error) => {
        return Promise.reject()
    }
)

service.interceptors.response.use(
    (response) => {
        return response.data
    }, (error) => {
        const msg = error.response?.data.msg || error.message || '请求失败'
        ElMessage.error(msg)

        return Promise.reject()
    }
)

export default service