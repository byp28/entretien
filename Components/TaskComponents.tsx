import { View, Text, TextInput, TextComponent, StyleSheet, TouchableOpacity, Alert } from 'react-native'
import React, { useEffect } from 'react'
import { Ttask } from '../Utils/Type'

const TaskComponents = ({task, valideTask, undoneTask, deleteTask} : {task : Ttask, valideTask : (id:number)=> void , undoneTask : (id:number)=> void, deleteTask : (id:number)=> void}) => {

  return (
    <View style={styles.Container}>
        <View style={styles.task}>
            <Text>{task.createAt}  <Text style={styles.taskId}>tache n° {task.id.toString()[8]}</Text></Text>
            <Text style={task.done ? styles.taskComplet : styles.taskContent}>{task.content}</Text>
            {task.valideAt && task.done && <Text>{task.valideAt}</Text>}
        </View>
        <View>
            {
                task.done 
                ?
                <TouchableOpacity
                    onPress={()=> undoneTask(task.id)}
                >
                    <View style={{backgroundColor : "#b514ff", ...styles.btn}}>
                        <Text style={styles.btnTxt}>UnDone</Text>  
                    </View>
                      
                </TouchableOpacity>
                :
                <TouchableOpacity
                    onPress={()=> valideTask(task.id)}
                >
                    <View style={{backgroundColor : "#4af575", ...styles.btn}}>
                        <Text style={styles.btnTxt}>Done</Text>  
                    </View> 
                </TouchableOpacity>

            }
            <TouchableOpacity
                onPress={()=> deleteTask(task.id)}
            >
                <View style={{backgroundColor : "#ff1414", ...styles.btn}}>
                    <Text style={styles.btnTxt}>Delete</Text>  
                </View>
            </TouchableOpacity>
        </View>
     
    </View>
  )
}

export default TaskComponents

const styles = StyleSheet.create({
    Container : {
        backgroundColor : "#FFF",
        padding : 15,
        justifyContent : "space-between",
        flexDirection : "row",
        borderRadius : 20,
        marginBottom : 25
    },
    task : {
        gap : 4,
        flexDirection : "column"
    },
    taskId : {
        color : "#47a0ff",
        textDecorationLine : "underline"
    },
    taskContent : {
        fontSize : 24,
        color : "#ac5fff"
    },
    taskComplet : {
        fontSize : 24,
        textDecorationLine : "line-through",
        color : "#ac5fff"
    },
    btn : {
        paddingHorizontal : 14,
        paddingVertical : 6,
        borderRadius : 5,
        marginVertical : 4
    },
    btnTxt : {
        color : "#FFF"
    }
})