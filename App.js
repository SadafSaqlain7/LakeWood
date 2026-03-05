import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import LandingScreen from './screens/LandingScreen';
import SignUpLoginScreen from './screens/SignUpLoginScreen';
import LoginScreen from './screens/LoginScreen';
import SignUpScreen from './screens/SignUpScreen';
import { useFonts } from 'expo-font';
import {ROUTES} from './theme/routes'
import ForgetPassword from './screens/ForgetPassword';

const Stack = createNativeStackNavigator();

export default function App() {
  const [fontsLoaded] = useFonts({
      'Urbanist-Regular': require('./assets/fonts/Urbanist-Regular.ttf'),
      'Urbanist-Bold': require('./assets/fonts/Urbanist-Bold.ttf'),
      'Urbanist-SemiBold': require('./assets/fonts/Urbanist-SemiBold.ttf'),
      'Urbanist-Medium': require('./assets/fonts/Urbanist-Medium.ttf'),
      'Urbanist-Light': require('./assets/fonts/Urbanist-Light.ttf'),
      'RockSalt-Regular' : require('./assets/fonts/RockSalt-Regular.ttf'),
    });  
     if (!fontsLoaded) {
      return null
    }
  return (
    <NavigationContainer >
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name={ROUTES.LANDING} component={LandingScreen} />
        <Stack.Screen name={ROUTES.SIGNUPLOGIN} component={SignUpLoginScreen} />
         <Stack.Screen name={ROUTES.SIGNUP} component={SignUpScreen} />
        <Stack.Screen name={ROUTES.LOGIN} component={LoginScreen} />
        <Stack.Screen name={ROUTES.FORGETPASSWORD} component={ForgetPassword} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
