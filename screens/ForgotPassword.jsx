import React from 'react';
import {View,Text,TextInput,Pressable,StyleSheet} from "react-native";
import { SafeAreaProvider } from 'react-native-safe-area-context';


const ForgotPassword = () => {
  return (
    <SafeAreaProvider style={styles.scrollContainer}>
         <View style={styles.container}>
        <Text style={styles.h1}>Fill in these details to reset your password:</Text>
    
            <Text>Email:</Text>
            <TextInput style={styles.input}/>
            <Text></Text>
            <Text>Name of the business founder:</Text>
            <TextInput style={styles.input}></TextInput>
            <Pressable style={styles.submitButton}>
            <Text style={styles.buttonColor}>Submit</Text>
            </Pressable>
        
    </View>
    </SafeAreaProvider>
   
  )
}
export default ForgotPassword;
const styles = StyleSheet.create({
  scrollContainer:{
    flexGrow:1,
     flex:1,
    backgroundColor: 'darkolivegreen',
  

  },
  container: {
   
    padding:20,
    paddingTop:60,
    paddingBottom:40,
    justifyContent:"center",
    alignItems:"center"
     
  },
  h1:{
    fontWeight:"bold",
    fontSize:24,
    marginBottom:11
  },
  input:{
    borderWidth:1,
    borderRadius:8,
    borderColor:"#ccc",
  /*  paddingHorizontal:4,*/
    paddingVertical:8,
    marginVertical:12,
    fontSize:16,
    backgroundColor:"white",
    width:240
  },
  submitButton:{
    padding:15,
    backgroundColor:"white",
    borderRadius:16,
    width:78,
    marginTop:45
  },
  buttonColor:{
    color:"blue"
  },
  loginLink:{
    color:"blue",
    fontSize:14,
    marginBottom:3
  }
});
