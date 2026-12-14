import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import TaskInterface from '../constants/Structures'
import TaskCard from './TaskCard'
import { useTasks } from '../context/TaskContext'

const TaskList = () => {
    const {taskList} = useTasks()
  return (
    <View style={{flex:1, alignItems:'center',justifyContent:'center'}}>
        {taskList.map((task) =>(
            <TaskCard key={task.id} id={task.id} title={task.title} status={task.status} detail={task.detail}/>
        ))}
    </View>
  )
}

export default TaskList