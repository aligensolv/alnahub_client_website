import { AxiosError } from "axios";

interface HostError{
    error: string
}

class ApiError{
    message: string | null = null
    
    static parseError(error: AxiosError){
        return (error.response?.data as HostError).error
    }
}

export default ApiError