import { View, Text, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import TaskInterface from '../constants/Structures'
import TaskCard from './TaskCard'
import { useTasks } from '../context/TaskContext'
import ThemedText from './ThemedText'

const TaskList = () => {
    const {taskList} = useTasks()
  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{
        alignItems: 'center',
        justifyContent: 'center',
        flexGrow: 1,
      }}>
      {taskList.length === 0 ? <ThemedText>ADD NEW TASK BY SWIPING LEFT &lt;----</ThemedText>:taskList.map((task) => (
        <TaskCard
          key={task.id}
          id={task.id}
          title={task.title}
          status={task.status}
          detail={task.detail}
        />
      ))}
    </ScrollView>
  )
}

export default TaskList