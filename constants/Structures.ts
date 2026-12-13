import { ReactNode } from "react";

export default interface TaskInterface{
    id: string,
    title: string,
    detail: string,
    status: boolean
}

export interface NavComponentInterface{
    action: () => void,
    children: ReactNode,    
}