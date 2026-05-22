import React from "react";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import {
    Home,
    Search,
    ShoppingBag,
    User,
} from "lucide-react-native";

import HomeStack from "./HomeStack";
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";
import Orders from "../Screens/Orders";
import ProfileDrawer from "./CreateProfileDrawer";
import SearchScreen from "../Screens/Search";

const Tab = createBottomTabNavigator();

const BottomTabs = () => {

    const cartHasItems = true;

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,

                tabBarStyle: {
                    height: 70,
                    paddingBottom: 10,
                    paddingTop: 10,
                },

                tabBarActiveTintColor: "#ff6b00",
            }}
        >
            <Tab.Screen
                name="HomeTab"
                component={HomeStack}
                options={({ route }) => {

                    const routeName =
                        getFocusedRouteNameFromRoute(route);

                    const hideTabBar =
                        routeName === "RestaurantDetail" ||
                        routeName === "Cart";

                    return {
                        title: "Home",

                        tabBarStyle: hideTabBar
                            ? { display: "none" }
                            : {
                                height: 70,
                                paddingBottom: 10,
                                paddingTop: 10,
                            },

                        tabBarIcon: ({ color, size }) => (
                            <Home
                                color={color}
                                size={size}
                            />
                        ),
                    };
                }}
            />

            <Tab.Screen
                name="Search"
                component={SearchScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Search
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />

            <Tab.Screen
                name="Orders"
                component={Orders}
                options={{
                    tabBarBadge: cartHasItems ? 2 : undefined,

                    tabBarIcon: ({ color, size }) => (
                        <ShoppingBag
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />

            <Tab.Screen
                name="Profile"
                component={ProfileDrawer}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <User
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

export default BottomTabs;