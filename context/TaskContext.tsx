import { createContext, ReactNode, useContext, useState } from "react"
import TaskInterface from "../constants/Structures"


type TaskContextType = {
    taskList : TaskInterface[],
    addTask: (task: Omit<TaskInterface, 'id' | 'status'>) => void
}

const TaskContext = createContext<TaskContextType | undefined>(undefined)

export const TaskProvider = ({ children } : { children : ReactNode}) => {
    const [taskList, setTaskList] = useState<TaskInterface[]>([
        { id: '1', title: 'Buy groceries', detail: 'grocery', status: false },
        { id: '2', title: 'Finish report', detail: 'homnework', status: false },
    ])

    const addTask = (task: Omit<TaskInterface, 'id' | 'status'>)=>{
        setTaskList((prev) =>[
            ...prev,
            {...task, id: Date.now().toString(), status: false}
        ])
    }

    return (
        <TaskContext.Provider value={{ taskList, addTask }}>
            {children}
        </TaskContext.Provider>
    )
}

export const useTasks = () => {
    const context = useContext(TaskContext)
    if (!context) throw new Error('useTask must be used inside TaskProvider')
    return context
}