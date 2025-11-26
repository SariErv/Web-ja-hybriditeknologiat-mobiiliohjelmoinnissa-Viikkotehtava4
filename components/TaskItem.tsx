import React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { Task } from '../hooks/useTasks'

type Props = {
  item: Task
  onToggle: (id: string) => void
}

export default function TaskItem({ item, onToggle }: Props) {
  return (
    <Pressable onPress={() => onToggle(item.id)}>
      <View style={styles.row}>
        <Text style={item.status ? styles.done : styles.undone}>{item.task}</Text>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  row:{
    paddingHorizontal: 16,
    paddingVertical: 5
  },
  undone:{
    fontSize: 16,
    marginBottom: 4
  },
  done:{
    fontSize: 16,
    marginBottom: 4,
    textDecorationLine: 'line-through'
  }
  
})