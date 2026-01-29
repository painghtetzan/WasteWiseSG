import { NavigationContainer } from "@react-navigation/native";
import {createNativeStackNavigator} from"@react-navigation/native-stack"
import Home from "./Home";
import AddActivityScreen from "./AddActivityScreen";

const Stack = createNativeStackNavigator()

export default function(){


    return (
        <>
        <NavigationContainer>
            <Stack.Navigator screenOptions={{headerShown:false}}>
                <Stack.Screen name="Home" component={Home} />
                <Stack.Screen name="Add" component={AddActivityScreen} />
            </Stack.Navigator>
        </NavigationContainer>
        </>
    )
}