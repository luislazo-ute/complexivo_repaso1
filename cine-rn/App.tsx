import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./src/screens/LoginScreen";
import HomeScreen from "./src/screens/HomeScreen";
import MovieCatalogsScreen from "./src/screens/MovieCatalogsScreen";
import ReservationEventsScreen from "./src/screens/ReservationEventsScreen";

import type { RootStackParamList } from "./src/types/navigation";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Login" }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Menú" }} />
        <Stack.Screen name="MovieCatalogs" component={MovieCatalogsScreen} options={{ title: "Movie Catalogs" }} />
        <Stack.Screen name="ReservationEvents" component={ReservationEventsScreen} options={{ title: "Reservation Events" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}