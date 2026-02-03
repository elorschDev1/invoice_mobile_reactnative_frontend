import React,{useState,useRef,useContext} from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View,TextInput,Pressable,ScrollView,KeyboardAvoidingView,Platform,Alert} from 'react-native';
import {SafeAreaProvider} from "react-native-safe-area-context";
import PhoneInput from 'react-native-phone-number-input';
import LoggedInContext from '../context/LoggedInContext';
const SignUp = ({navigation}) => {
   let [username,setUserName]=useState("");
  let [usernameError,setUserNameError]=useState("");
  let [useremail,setUserEmail]=useState("");
  let [emailError,setEmailError]=useState("");
  let [phoneValue,setPhoneValue]=useState("");
  let [phoneValueError,setPhoneValueError]=useState("");
  let phoneInput=useRef(null);
  let [formattedPhoneValue,setFormattedPhoneValue]=useState("");
  let [userpassword,setUserPassword]=useState("");
  let [userPasswordError,setUserPasswordError]=useState("");
  let [confirmedpassword,setConfirmedPassword]=useState("");
  let [confirmedPasswordError,setConfirmedPasswordError]=useState("");
  let [businessWebsite,setBusinessWebsite]=useState("");
  let [websiteError,setWebsiteError]=useState("");
  let [signUpSuccessful,setSignUpSuccessful]=useState(false);
  let [accountExists,setAccountExists]=useState(false);
  let {setLoggedIn,setLoggedInUser,setIsAuthenticated}=useContext(LoggedInContext);
  let usernamePattern=/^[A-Za-z\s']+$/;
  let emailPattern=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  let lowercaseLetterPattern=/[a-z]/;
  let uppercaseLetterPattern=/[A-Z]/;
  let digitPattern=/[0-9]/;
  let passwordContainsLowerCase=userpassword.search(lowercaseLetterPattern)>=0;
  let passwordContainsUppercase=userpassword.search(uppercaseLetterPattern)>=0;
  let passwordContainsDigit=userpassword.search(digitPattern)>=0; 
  let confirmedPasswordContainsLowercase=confirmedpassword.search(lowercaseLetterPattern)>=0;
  let confrimedPasswordContainsUppercase=confirmedpassword.search(uppercaseLetterPattern)>=0;
  let confirmedPasswordContainsDigit=confirmedpassword.search(digitPattern)>=0; 
  let [serverResponse,setServerResponse]=useState("");
  const handleSubmit=()=>{
    let formIsValid=true;
    if(username===""){
      setUserNameError("Provide your personal or business name.");
      formIsValid=false;
    }
    else if(usernamePattern.test(username)===false){
      setUserNameError("Ensure the name you have provided is valid.");
      formIsValid=false;
    }
     if(useremail===""){
      setEmailError("Ensure you've provided an email address for easier contacting.");
      formIsValid=false;
    }
    else if(emailPattern.test(useremail)===false){
      setEmailError("Ensure the email address provided is valid.");
      formIsValid=false;
    }
    if(phoneValue===""){
      setPhoneValueError("Provide your phone number for contacting.");
      formIsValid=false;
    }
    if(phoneValue!==""){
      const isValid = phoneInput.current?.isValidNumber(phoneValue);
      if(isValid===false){
        setPhoneValueError("Ensure your phone number is valid.");
        formIsValid=false;
      }
    }
  
    if(userpassword===""){
      setUserPasswordError("Secure your account with a password of choice.");
      formIsValid=false;
    }
    else if(userpassword.length<6){
      setUserPasswordError("Your password should not be less than 6 characters long.");
      formIsValid=false;
    }
    else if(userpassword.length>12){
    setUserPasswordError("Your password should not be greater than 12 characters.");
    formIsValid=false;
   }
   else if(!passwordContainsDigit){
    setUserPasswordError("Your password should contain a digit.");
    formIsValid=false;
   }else if(!passwordContainsLowerCase){
    setUserPasswordError("Your password should contain a lowercase letter.");
    formIsValid=false;
   }else if(!passwordContainsUppercase){
    setUserPasswordError("Your password should contain an uppercase letter.");
    formIsValid=false;
   }else{
    setUserPasswordError("");
   }
     if(confirmedpassword===""){
    setConfirmedPasswordError("Create a password for your account.");
    formIsValid=false;
   }else if(confirmedpassword.length<6){
    setConfirmedPasswordError("Your password should not be less than 6 characters.");
    formIsValid=false;
   }else if(confirmedpassword.length>12){
    setConfirmedPasswordError("Your password should not be greater than 12 characters.");
    formIsValid=false;
   }else if(!confirmedPasswordContainsDigit){
    setConfirmedPasswordError("Your password should contain a digit.");
    formIsValid=false;
   }else if(!confirmedPasswordContainsLowercase){
    setConfirmedPasswordError("Your password should contain a lowercase letter.");
    formIsValid=false;
   }else if(!confrimedPasswordContainsUppercase){
    setConfirmedPasswordError("Your password should contain an uppercase letter.");
    formIsValid=false;
   }else if(confirmedpassword!==userpassword){
    setConfirmedPasswordError("Passwords do not match.");
    formIsValid=false;
   }
   else{
    setConfirmedPasswordError("");
   }
   function isValid(url) {
    const pattern = /^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w-]*)*$/;
    return pattern.test(url);
    }
    
    if(businessWebsite!==""){
      if(!isValid(businessWebsite)){
        setWebsiteError("Ensure the website address you entered is valid.");
        formIsValid=false;
      }
    }
    if(formIsValid===true){
      
      const sendSignUpData=async()=>{
        let req=await fetch("http://192.168.150.192:5000",{
          method:"POST",
          headers:{
            "Content-Type": "application/json",
            "Accept": "application/json",
          },
          body:JSON.stringify({
            username,
            useremail,
            formattedPhoneValue,
            userpassword,
            businessWebsite
          })
        });
        let response=await req.json();
        setServerResponse(response);
        if(response.message=="Great,your data has been saved."){
          setLoggedIn(true);
          setLoggedInUser(useremail);
          setIsAuthenticated(true);
         setTimeout(()=>navigation.navigate("home"),1200);
        }
        if(response.message=="This account already exists."){
          setTimeout(()=>navigation.navigate("login"),1200);
        }
          Alert.alert(response.message);
      }
      sendSignUpData();
    
    }

    
  }
  return (
    <SafeAreaProvider >
          <ScrollView style={styles.scrollContainer}>
            <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"}>
           <View style={styles.container}>
          <Text style={styles.h1}>Sign Up</Text>
          <Text>Enter Your Personal /Business Name:</Text>
          <TextInput style={styles.input} defaultValue={username} onChangeText={(username)=>{
            setUserName(username);
            if(usernameError!=="")setUserNameError("");
          }}/>
          <Text style={styles.errorFields}>{usernameError}</Text>
          <Text>Enter Your Email Address:</Text>
          <TextInput style={styles.input} defaultValue={useremail} onChangeText={(useremail)=>{
            setUserEmail(useremail);
            if(emailError!=="")setEmailError("");
          }}/>
          <Text style={styles.errorFields}>{emailError}</Text>
          <Text>Phone:</Text>
          <PhoneInput
          ref={phoneInput}
          defaultValue={phoneValue}
           defaultCode='KE'
           layout="second"
           withDarkTheme
           withShadow
           onChangeText={(phoneValue)=>{
            setPhoneValue(phoneValue);
            if(phoneValueError!=="")setPhoneValueError("");
           }}
           onChangeFormattedText={(formatValue)=>{
            setFormattedPhoneValue(formatValue);
           }}
          />
          <Text style={styles.errorFields}>{phoneValueError}</Text>
          <Text>Enter Your Business Website If You Have One:</Text>
           <Text style={{color:"white"}}>(Use format https://www or http://www...)</Text>
           <TextInput style={styles.input} defaultValue={businessWebsite} onChangeText={(businessWebsite)=>{
            setBusinessWebsite(businessWebsite);
            if(websiteError!=="")setWebsiteError("");
           }}/>
           <Text style={styles.errorFields}>{websiteError}</Text>
           <Text>Create a Password For Your Account:</Text>
           <TextInput style={styles.input} defaultValue={userpassword} onChangeText={(userpassword)=>{
           setUserPassword(userpassword.trim());
           if(userPasswordError!=="")setUserPasswordError("");
           }}/>
           <Text style={styles.errorFields}>{userPasswordError}</Text>
           <Text>Confirm Your Password:</Text>
           <TextInput style={styles.input} defaultValue={confirmedpassword} onChangeText={(confirmedpassword)=>{
            setConfirmedPassword(confirmedpassword.trim());
            if(confirmedPasswordError!=="")setConfirmedPasswordError("");
           }}/>
           <Text style={styles.errorFields}>{confirmedPasswordError}</Text>
            
           <Pressable onPress={()=>navigation.navigate("login")}>
            <Text style={styles.loginLink}>Login</Text>
           </Pressable>
            
    
           <Pressable style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.buttonColor}>Submit</Text>
           </Pressable>
          <StatusBar style="auto" />
        
        </View>
            </KeyboardAvoidingView>
        
        </ScrollView>
        </SafeAreaProvider>
  )
}
export default SignUp;
const styles = StyleSheet.create({
  scrollContainer:{
    flexGrow:1,
     flex:1,
    backgroundColor: 'darkolivegreen',

  },
  container: {
   
    padding:10,

    paddingBottom:80,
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
    borderRadius:6,
    borderColor:"#ccc",
  /*  paddingHorizontal:4,*/
    paddingVertical:8,
    marginVertical:8,
    fontSize:16,
    backgroundColor:"white",
    width:240
  },
  submitButton:{
    padding:10,
    backgroundColor:"white",
    borderRadius:16,
    width:78,
    marginBottom:85,
    marginTop:10
  },
  buttonColor:{
    color:"blue"
  },
  loginLink:{
    color:"blue",
    fontSize:14,
    marginBottom:3
  },
  errorFields:{
    color:"red",
    fontWeight:"bold",
    marginTop:1,
    marginBottom:1
  }
});
