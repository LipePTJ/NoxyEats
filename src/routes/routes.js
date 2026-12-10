import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { LoginScreen } from "../screens/LoginScreen"
import { RegisterScreen } from "../screens/RegisterScreen"
import { HomeScreen } from "../screens/HomeScreen"
import { CatalogScreen } from "../screens/CatalogScreen"
import { ProductDetails } from "../screens/ProductDetails"

const Stack = createNativeStackNavigator()

export const AppRouter = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="login" component={LoginScreen} />
        <Stack.Screen name="register" component={RegisterScreen} />
        <Stack.Screen name="home" component={HomeScreen} />
        <Stack.Screen name="products" component={CatalogScreen} />
        <Stack.Screen name="details" component={ProductDetails} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}