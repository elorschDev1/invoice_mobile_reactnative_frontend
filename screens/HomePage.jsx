import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { View,Text,StyleSheet,ScrollView } from 'react-native';
import {SafeAreaProvider} from "react-native-safe-area-context";

const HomePage = () => {
  return (
    <SafeAreaProvider>
    <ScrollView style={styles.scrollView}>
    <View style={styles.pageView}>
    <Text style={styles.pageText}>Digitize It. Your Digital, Reliable Invoice and Receipt Generator.</Text>
    </View>


    </ScrollView>



    </SafeAreaProvider>
  )
}

export default HomePage;
const styles=StyleSheet.create({
    scrollView:{
    flexGrow:1,
    flex:1,
    backgroundColor: 'darkolivegreen',
    },
    pageView:{
        padding:15
    },
    pageText:{
        color:"white",
        fontSize:50,
        fontWeight:"bold"


    }
})