import { View, Text } from 'react-native'
import React from 'react'
import ThemedButton from './ThemedButton';
import ThemedView from './ThemedView';
import { Controller, useForm } from 'react-hook-form';
import InputField from './InputField';
import { useTasks } from '../context/TaskContext';
import { useRouter } from 'expo-router';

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
    // console.log(data)
    addTask({ title: data.title , detail: data.detail })
    reset()
    router.back()
  };

  return (
    <ThemedView>
      <Controller
        control={control}
        name="title"
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <InputField
            onChangeText={onChange}
            value={value}
            placeholder='Title'
          />
        )}
      />
      {errors.title && <Text>This field is required.</Text>}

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
      {errors.detail && <Text>This field is required.</Text>}

      <ThemedButton title="Submit" onPress={() => handleSubmit(onSubmit)()} />
    </ThemedView>
  );
}

export default AddTaskForm