import { NavigationContainer } from "@react-navigation/native";
import {createNativeStackNavigator} from"@react-navigation/native-stack"
import Home from "./Home";
import Add from "./Add"; //Arshadha

const Stack = createNativeStackNavigator()

export default function(){


    return (
        <>
        <NavigationContainer>
            <Stack.Navigator screenOptions={{headerShown:false}}>
                <Stack.Screen name="Home" component={Home} />
                <Stack.Screen name="Add" component={Add} /> //Arshadha
            </Stack.Navigator>
        </NavigationContainer>
        </>
    )
}
