import { View, Text } from 'react-native'
import React from 'react'
import ThemedButton from './ThemedButton';
import ThemedView from './ThemedView';
import { Controller, useForm } from 'react-hook-form';
import InputField from './InputField';
import { useTasks } from '../context/TaskContext';
import { useRouter } from 'expo-router';
import ThemedText from './ThemedText';
import Spacer from './Spacer';

type FormData = {
  title: string,
  detail: string
}

const AddTaskForm = () => {
  const {addTask} = useTasks()
  const router = useRouter()
  const {control, handleSubmit, reset, formState: {errors}} = useForm<FormData>({
    defaultValues: {title: '', detail: ''}
  })

  const onSubmit = (data:FormData)  => {
    addTask({ title: data.title , detail: data.detail })
    reset()
    router.back()
  };

  return (
    <ThemedView
    style={{
      alignItems:'stretch',
      width:'100%',
    }}>
      <Controller
        control={control}
        name="title"
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <InputField
            onChangeText={onChange}
            value={value}
            placeholder='Title'
            style={{ width: '100%',}}
          />
        )}
      />
      <Spacer height={4}/>
      {errors.title && <ThemedText>This field is required.</ThemedText>}
      <Spacer height={10}/>

      <Controller
        control={control}
        name="detail"
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <InputField
          onChangeText={onChange}
          value={value}
          placeholder='Detail'
          />
        )}
      />
      <Spacer height={4}/>
      {errors.detail && <ThemedText>This field is required.</ThemedText>}
      <Spacer height={10}/>

      <ThemedButton title="Add task" onPress={() => handleSubmit(onSubmit)()} />
    </ThemedView>
  );
}

export default AddTaskForm