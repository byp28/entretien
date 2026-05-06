import { Alert, FlatList, StyleSheet, Text, View } from 'react-native'
import React, {  useLayoutEffect, useState } from 'react'
import Form from '../Components/Form'
import { Ttask } from '../Utils/Type'
import TaskComponents from '../Components/TaskComponents'

const MainScreen = () => {

    const [Tasks, setTasks] = useState<Ttask[]>([])

    const valideTask = (id : number)=>{
        const newTask = Tasks.find((task)=> task.id === id)
        if(newTask){
            newTask.done = true
            newTask.valideAt = new Date(Date.now()).toLocaleString()
            setTasks(()=> [newTask, ...Tasks.filter(task=> task.id !== id)])   
        }
    }

    const UndoneTask = (id : number)=>{
        const newTask = Tasks.find((task)=> task.id === id)
        if(newTask){
            newTask.done = false
            setTasks(()=> [newTask, ...Tasks.filter(task=> task.id !== id)])
        }
    }

    const deleteTask = (id : number)=>{
        setTasks(()=>(
            Tasks.filter(task=> task.id !== id)
        ))
    }

    

    const addTask  = (newTask : Ttask)=>{
        setTasks(()=> [newTask, ...Tasks])
    }


  return (
    <View style={styles.mainStyle}>
      <Form addTask={addTask}/>
      <FlatList
        data={Tasks}
        renderItem={({item})=> <TaskComponents valideTask={valideTask} undoneTask={UndoneTask} deleteTask={deleteTask}   task={item}/>}
        keyExtractor={item => item.id.toString()}
      />
    </View>
  )
}

export default MainScreen

const styles = StyleSheet.create({
    mainStyle : {
        flex : 1,
        backgroundColor : "#F4F3F4",
        padding : 10
    }
})