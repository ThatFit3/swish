import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import TaskInterface from '../constants/Structures'
import TaskCard from './TaskCard'

const TaskList = () => {
    const [taskList, setTaskList] = useState<TaskInterface[]>([
         { id: '1', title: 'Buy groceries', detail: 'grocery', status: false },
         { id: '2', title: 'Finish report', detail: 'homnework', status: false },
    ])

    // useEffect(() => {
        
    // }, [])
  return (
    <View>
        {taskList.map((task) =>(
            <TaskCard key={task.id} title={task.title} status={task.status}/>
        ))}
    </View>
  )
}

export default TaskList