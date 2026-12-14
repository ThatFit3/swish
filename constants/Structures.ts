import { ReactNode } from "react";
import { StyleSheet, ViewProps, ViewStyle } from "react-native";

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

export interface InteractComponentInterface{
    action: () => void,
    doWhile: (holding: boolean) => void,
    children: ReactNode
}