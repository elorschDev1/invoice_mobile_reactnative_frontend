import {useState,useContext,useEffect} from "react";
import LoggedInContext from "../context/LoggedInContext";
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View,TextInput,Pressable,ScrollView} from 'react-native';
import {SafeAreaProvider} from "react-native-safe-area-context";
const Login = ({navigation}) => {
  let [email,setEmail]=useState("");
  let [emailError,setEmailError]=useState("");
  let [password,setPassword]=useState("");
  let [passwordError,setPasswordError]=useState("");
  let {setLoggedIn,setLoggedInUser,setIsAuthenticated}=useContext(LoggedInContext);
  let [showSuccessLoginMessage,setShowSuccessLoginMessage]=useState(false);
  let [showLoginFailure,setLoginFailure]=useState(false);
  let [showCreateAccountMessage,setShowCreateAccountMessage]=useState(false);
  let [showIncorrectPassword,setShowIncorrectPassword]=useState(false);
  let [displayPasswordReset,setDisplayPasswordReset]=useState(false);
 // let {cancelPasswordReset,closePasswordReset}=useContext(BilledProductsContext);
  let emailPattern=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  let lowercaseLetterPattern=/[a-z]/;
  let uppercaseLetterPattern=/[A-Z]/;
  let digitPattern=/[0-9]/;
  let passwordContainsLowerCase=password.search(lowercaseLetterPattern)>=0;
  let passwordContainsUppercase=password.search(uppercaseLetterPattern)>=0;
  let passwordContainsDigit=password.search(digitPattern)>=0; 
  const handleLogin=async()=>{
      let formIsValid=true;
      if(email===""){
      setEmailError("Ensure you've provided an email address for easier contacting.");
      formIsValid=false;
    }
    else if(emailPattern.test(email)===false){
      setEmailError("Ensure the email address provided is valid.");
      formIsValid=false;
    }
    if(password===""){
      setPasswordError("Secure your account with a password of choice.");
      formIsValid=false;
    }
    else if(password.length<6){
      setPasswordError("Your password should not be less than 6 characters long.");
      formIsValid=false;
    }
    else if(password.length>12){
    setPasswordError("Your password should not be greater than 12 characters.");
    formIsValid=false;
   }
   else if(!passwordContainsDigit){
    setPasswordError("Your password should contain a digit.");
    formIsValid=false;
   }else if(!passwordContainsLowerCase){
    setPasswordError("Your password should contain a lowercase letter.");
    formIsValid=false;
   }else if(!passwordContainsUppercase){
    setPasswordError("Your password should contain an uppercase letter.");
    formIsValid=false;
   }else{
    setPasswordError("");
   }


  }
  return (
    <SafeAreaProvider>
      <ScrollView style={styles.scrollContainer}>
        <View style={styles.container}>
        <Text style={styles.h1}>Login</Text>
        <Text>Enter Your Email:</Text>
        <TextInput  style={styles.input} defaultValue={email} onChangeText={(email)=>{
          setEmail(email);
          if(emailError!=="")setEmailError("");
        }}/>
        <Text>{emailError}</Text>
        <Text>Enter Your Password:</Text>
        <TextInput  style={styles.input} defaultValue={password} onChangeText={(password)=>{
          setPassword(password);
          if(passwordError!=="")setPasswordError("");
        }}/>
        <Text>{passwordError}</Text>
        <Pressable onPress={()=>navigation.navigate("signup")}>
          <Text style={styles.navigationLinks}>Sign Up</Text>
        </Pressable>
        <Pressable onPress={()=>navigation.navigate("forgot password")}>
          <Text style={styles.navigationLinks}>Forgot Password</Text>
        </Pressable>
        <Pressable style={styles.submitButton}>
          <Text style={styles.buttonColor}>Submit</Text>
        </Pressable>
        <StatusBar style="auto" /> 
      </View>
      </ScrollView> 
    </SafeAreaProvider>
  )
}
export default Login;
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
    width:78
  },
  buttonColor:{
    color:"blue"
  },
   navigationLinks:{
    color:"blue",
    fontSize:14,
    marginBottom:30
  },
  buttonsContainer:{
    display:"flex",
    flexDirection:"row",
    padding:16,
    margin:12
  }
});
