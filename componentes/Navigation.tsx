import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import LoginScreen from '../auth/LoginScreens';
import RegistroScreen from '../auth/RegistroScreens';
import PuntajeScreens from '../screens/PuntajeScreens';
import CalculosSreens from '../screens/CalculosScreens';

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

function MyDrawer() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Puntaje" component={PuntajeScreens}/>
      <Drawer.Screen name="Calculos" component={CalculosSreens}/> 

    </Drawer.Navigator>
  );
}

function MyStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Registro" component={RegistroScreen} />
      <Stack.Screen name="Drawer" component={MyDrawer}/>
    </Stack.Navigator>
  );
}

export default function Navegador(){
    return(
        <NavigationContainer>
            <MyStack/>
        </NavigationContainer>
    )
}
