import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { Ttask } from '../Utils/Type'

const Form = ({addTask} : {addTask : (newTask: Ttask)=>void}) => {

      const [text, onChangeText] = useState("");

    const createTask = ()=>{
        const date = new  Date(Date.now())

        const newTask : Ttask = {
            id : Date.now(),
            createAt : date.toLocaleString() as string,
            done : false,
            content : text
        } 

        if(text === "" || text === " ")
        {
            Alert.alert("Attention","Veuillez remplir le champ requis avant de validé")
        }else{
            addTask(newTask)
            onChangeText(()=> "")
        }
    }

  return (
    <View style={styles.formContainer}>
        <TextInput
         style = {styles.formInput} 
         onChangeText={onChangeText} 
         value={text} 
         placeholder='New Task'
        />
      <Button
       title='Valider'
       onPress={()=>  createTask()}
      />
    </View>
  )
}

export default Form

const styles = StyleSheet.create({
    formContainer : {
        marginVertical : 40,
        flexDirection : "row",
        justifyContent : "space-around",
        gap : 2,
        alignItems : "center"
    },
    formInput : {
        borderWidth : 1 ,
        borderRadius : 10,
        borderColor : "#111",
        width : 300
    }
})