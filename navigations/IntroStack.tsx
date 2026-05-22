import React from "react";

import {
    createNativeStackNavigator,
} from "@react-navigation/native-stack";

import Intro_1 from "../Screens/Intro_1";
import Intro_2 from "../Screens/Intro_2";
import Intro_3 from "../Screens/Intro_3";

const Stack =
    createNativeStackNavigator();

const IntroStack = () => {

    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                animation: "slide_from_right",
            }}
        >

            <Stack.Screen
                name="Intro_1"
                component={Intro_1}
            />

            <Stack.Screen
                name="Intro_2"
                component={Intro_2}
            />

            <Stack.Screen
                name="Intro_3"
                component={Intro_3}
            />

        </Stack.Navigator>
    );
};

export default IntroStack;