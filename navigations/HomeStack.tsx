import React from "react";

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../Screens/Home";
import RestaurantDetail from "../Screens/RestaurantDetail";
import Cart from "../Screens/Cart";

const Stack =
    createNativeStackNavigator();

const HomeStack = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: "#ff6b00",
                },

                headerTintColor: "#fff",

                headerTitleStyle: {
                    fontWeight: "700",
                },

                headerBackTitle: "Back",

                animation: "slide_from_right",
            }}
        >
            <Stack.Screen
                name="Home"
                component={Home}
                options={{
                    title: "URBAN BOWL",
                }}
            />

            <Stack.Screen
                name="RestaurantDetail"
                component={RestaurantDetail}
                options={{
                    title: "Restaurant Detail",
                }}
            />

            <Stack.Screen
                name="Cart"
                component={Cart}
                options={{
                    title: "Your Cart",
                }}
            />
        </Stack.Navigator>
    );
};

export default HomeStack;