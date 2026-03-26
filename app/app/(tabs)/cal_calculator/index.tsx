import { Text, View, StyleSheet } from 'react-native'
// import {Host, TextInput} from '@expo/ui/jetpack-compose'
import { TextInput } from 'react-native'
import { useState } from 'react'


export default function CalorieCalculator(){

    const [value, setValue] = useState("Hello World")

    return (

        <View style={ styles.container }>

        <Text style={styles.text} > Calorie Calculator </Text>
        <TextInput defaultValue={value} onChangeText={setValue}/>

        </View>
    


    )

}


const styles = StyleSheet.create({


    container:{
        flex: 1,
        backgroundColor: '#25292e',
        justifyContent: 'center',
        alignItems: 'center'
    },
    
    text:{
        color: '#fff'
    }

})