import React, { useEffect, useState } from 'react'
import { FlatList,Pressable, StyleSheet,Text, TextInput, View } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useTasks } from './hooks/useTasks'
import TaskItem from './components/TaskItem'

const STORAGE_KEY = 'TASKS'

export default function App() {
  const { tasks, setTasks, addTask, toggleTask } = useTasks()
  const [newTask, setNewTask] = useState('')

  useEffect(() => {
    const load = async () => {
      const json = await AsyncStorage.getItem(STORAGE_KEY)
      if (json) {
        setTasks(JSON.parse(json))
      }
    }
    load()
  }, [])

  useEffect(() => {
    const save = async () => {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    }
    save()
  }, [tasks])

  const handleAdd = () => {
    addTask(newTask)
    setNewTask('')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Todo list</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter task"
          value={newTask}
          onChangeText={setNewTask}
          returnKeyType="done"
          onSubmitEditing={handleAdd}
        />
        <Pressable onPress={handleAdd}>
          <Text style={styles.saveText}>Save</Text>
        </Pressable>
      </View>

      <FlatList
        data={tasks}
        renderItem={({ item }) => (
          <TaskItem item={item} onToggle={toggleTask} />
        )}
      />

      <StatusBar style="auto" />
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    marginTop: 36,
    paddingHorizontal: 14
  },
  header:{
    fontSize: 26,
    textAlign: 'center',
    marginBottom: 16
  },
  inputRow:{
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14
  },
  input:{
    flex: 1,
    fontSize: 16,
    marginRight: 8,
    marginLeft: 12
    
  },
  saveText:{
    fontSize: 20,
    color: 'blue',
    marginRight: 12
  }

  
})