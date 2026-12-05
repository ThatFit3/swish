import { View, Text } from 'react-native'
import React from 'react'
import ThemedButton from './ThemedButton';
import ThemedView from './ThemedView';
import { Controller, useForm } from 'react-hook-form';
import InputField from './InputField';

const AddTaskForm = () => {
  const { control, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data:any)  => {
    console.log(data);
  };

  return (
    <ThemedView>
      <Controller
        control={control}
        name="username"
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <InputField
            style={{ borderWidth: 1, marginBottom: 10 }}
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      {errors.username && <Text>This field is required.</Text>}

      <ThemedButton title="Submit" onPress={() => handleSubmit(onSubmit)} />
    </ThemedView>
  );
}

export default AddTaskForm