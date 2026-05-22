import React from "react";

import {
    NavigationContainer,
} from "@react-navigation/native";

import {
    createNativeStackNavigator,
} from "@react-navigation/native-stack";

import IntroStack from "./IntroStack";
import BottomTabs from "./CreateBottomTabs";

const Stack =
    createNativeStackNavigator();

const linking = {
    prefixes: ["foodapp://"],

    config: {
        screens: {
            MainTabs: {
                screens: {
                    HomeTab: {
                        screens: {
                            RestaurantDetail:
                                "restaurant/:id",
                        },
                    },
                },
            },
        },
    },
};

const RootNavigator = () => {

    return (
        <NavigationContainer linking={linking}>

            <Stack.Navigator
                screenOptions={{
                    headerShown: false,
                }}
            >

                <Stack.Screen
                    name="IntroStack"
                    component={IntroStack}
                />

                <Stack.Screen
                    name="MainTabs"
                    component={BottomTabs}
                />

            </Stack.Navigator>

        </NavigationContainer>
    );
};

export default RootNavigator;