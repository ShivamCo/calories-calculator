import { Text, View, StyleSheet } from 'react-native'


export default function CalorieCalculator(){

    return (

        <View style={ styles.container }>

        <Text style={styles.text} > Calorie Calculator </Text>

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