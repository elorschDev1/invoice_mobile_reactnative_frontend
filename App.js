import { SignUp,Login } from './screens';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ForgotPassword from './screens/ForgotPassword';
import HomePage from './screens/HomePage';
import LoggedInProvider from './screens/LoggedInProvider';

const Stack=createNativeStackNavigator();

export default function App() {
  return (
    <LoggedInProvider>
    <NavigationContainer>
     <Stack.Navigator>
      <Stack.Screen name="signup" component={SignUp}/>
      <Stack.Screen name='login' component={Login}/>
      <Stack.Screen name="forgot password" component={ForgotPassword}/>
      <Stack.Screen name="home" component={HomePage}/>

      </Stack.Navigator>
    </NavigationContainer>
    </LoggedInProvider>
  ) 
}

