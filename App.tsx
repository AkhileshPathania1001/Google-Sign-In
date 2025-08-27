//App
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import GoogleSigninScreen from "./src/screen/GoogleSigninScreen";

const App = () => {
  const Stack = createNativeStackNavigator();

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="GoogleSigninScreen"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen
          name="GoogleSigninScreen"
          component={GoogleSigninScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
