import React from "react";

import {
    View,
    Text,
    StyleSheet,
    Image,
} from "react-native";

import {
    createDrawerNavigator,
    DrawerContentScrollView,
    DrawerItem,
} from "@react-navigation/drawer";


import {
    ClipboardList,
    Settings,
    CircleHelp,
    LogOut,
} from "lucide-react-native";

import Profile from "../Screens/Profile";

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (
    props: any
) => {



    return (
        <DrawerContentScrollView
            {...props}
        >

            <View style={styles.header}>

                <Image
                    source={require("../assets/images/ankur.png")}
                    style={styles.avatar}
                />

                <Text style={styles.name}>
                    Ankur Kumawat
                </Text>

            </View>

            <DrawerItem
                label="My Orders"
                onPress={() => { }}
                icon={({ color, size }) => (
                    <ClipboardList
                        color={color}
                        size={size}
                    />
                )}
            />

            <DrawerItem
                label="Settings"
                onPress={() => { }}
                icon={({ color, size }) => (
                    <Settings
                        color={color}
                        size={size}
                    />
                )}
            />

            <DrawerItem
                label="Help"
                onPress={() => { }}
                icon={({ color, size }) => (
                    <CircleHelp
                        color={color}
                        size={size}
                    />
                )}
            />

            <DrawerItem
                label="Logout"
                onPress={() => { }}
                icon={({ color, size }) => (
                    <LogOut
                        color={color}
                        size={size}
                    />
                )}
            />

        </DrawerContentScrollView>
    );
};

const ProfileDrawer = ({
    setIsAuthenticated,
}: any) => {

    return (
        <Drawer.Navigator
            drawerContent={(props) => (
                <CustomDrawerContent
                    {...props}
                    setIsAuthenticated={
                        setIsAuthenticated
                    }
                />
            )}
            screenOptions={{
                headerStyle: {
                    backgroundColor: "#ff6b00",
                },

                headerTintColor: "#fff",

                drawerActiveTintColor:
                    "#ff6b00",
            }}
        >

            <Drawer.Screen
                name="Profile"
                component={Profile}
            />

        </Drawer.Navigator>
    );
};

export default ProfileDrawer;

const styles = StyleSheet.create({
    header: {
        padding: 20,
        borderBottomWidth: 1,
        borderColor: "#eee",
        marginBottom: 10,
    },

    avatar: {
        width: 80,
        height: 80,
        borderRadius: 999,
        marginBottom: 14,
    },

    name: {
        fontSize: 22,
        fontWeight: "700",
    },
});