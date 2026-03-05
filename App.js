import React from "react";
import 'react-native-gesture-handler';
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import TelaDeLogin from "./src/screens/TelaDeLogin";
import Homepage from "./src/screens/HomePage";
import Carrinho from "./src/screens/Carrinho";
import PaginaDeProduto from "./src/screens/PaginaDeProduto";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Login" component={TelaDeLogin} />
        <Stack.Screen name="Home" component={Homepage} />
        <Stack.Screen name="Produto" component={PaginaDeProduto} />
        <Stack.Screen name="Carrinho" component={Carrinho} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}