import { AxiosError } from 'axios';
import ApiError from "../interfaces/ApiError";

const asyncWrapper = <T>(fn: () => Promise<T>) =>{
    return async (): Promise<T> =>{
        try{
            return await fn();
        }catch(error){
            throw ApiError.parseError(error as AxiosError) as string
        }
    }
}

export default asyncWrapper
