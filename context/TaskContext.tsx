import { createContext, ReactNode, useContext, useEffect, useState } from "react"
import TaskInterface from "../constants/Structures"
import AsyncStorage from "@react-native-async-storage/async-storage"

type TaskContextType = {
    taskList : TaskInterface[],
    addTask: (task: Omit<TaskInterface, 'id' | 'status'>) => void,
    deleteTask: (idx: string) => void,
    updateStatus: (id: string) => void 
}

const TaskContext = createContext<TaskContextType | undefined>(undefined)

const defaultTasks: TaskInterface[] = [
    { id: '1', title: 'Buy groceries', detail: 'grocery', status: false },
    { id: '2', title: 'Finish report', detail: 'homework', status: false },
]

export const TaskProvider = ({ children } : { children : ReactNode}) => {
    const [taskList, setTaskList] = useState<TaskInterface[]>([])
    const [loaded, setLoaded] = useState<boolean>(false)

    useEffect(() => {
        (async () => {
            try {
                const stored = await AsyncStorage.getItem('tasks_list')
                setTaskList(stored? JSON.parse(stored) : defaultTasks)
            } catch (e){
                console.log(`Error: ${e}`)                
            }finally{
                setLoaded(true)
            }
        })()
    }, [])

    useEffect(() => {
        if(!loaded) return
        AsyncStorage.setItem('tasks_list', JSON.stringify(taskList))
    }, [taskList,loaded])

    const addTask = (task: Omit<TaskInterface, 'id' | 'status'>)=>{
        setTaskList((prev) =>[
            ...prev,
            {...task, id: Date.now().toString(), status: false}
        ])
    }

    const deleteTask = (id: string)=>{
        setTaskList((prev) => prev.filter((task) => task.id !== id))
    }

    const updateStatus = (id : string) => {
        setTaskList((prev) => 
            prev.map((task) => 
                task.id === id ? {...task, status: !task.status} : task))
    }

    return (
        <TaskContext.Provider value={{ taskList, addTask, deleteTask, updateStatus }}>
            {children}
        </TaskContext.Provider>
    )
}

export const useTasks = () => {
    const context = useContext(TaskContext)
    if (!context) throw new Error('useTask must be used inside TaskProvider')
    return context
}