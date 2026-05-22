import React from "react";
import {
    View,
    Text,
    StyleSheet,
    ImageBackground,
    Pressable,
    StatusBar,
} from "react-native";

import { useNavigation } from "@react-navigation/native";

const Intro_3 = () => {
    const navigation = useNavigation<any>();

    return (
        <ImageBackground
            source={{
                uri: "https://images.unsplash.com/photo-1660777756787-8b2848ebf82a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            }}
            style={styles.container}
            resizeMode="cover"
        >
            <StatusBar
                barStyle="light-content"
                backgroundColor="transparent"
                translucent
            />

            <View style={styles.overlay} />

            <View style={styles.content}>
                <View>
                    <Text style={styles.title}>
                        Ready To {"\n"}Order Food?
                    </Text>

                    <Text style={styles.subtitle}>
                        Experience fast delivery, fresh meals and seamless ordering all in
                        one app
                    </Text>
                </View>

                <Pressable
                    style={styles.button}
                    onPress={() =>
                        navigation
                            .getParent()
                            ?.replace("MainTabs")
                    }
                >
                    <Text style={styles.buttonText}>
                        Get Started
                    </Text>
                </Pressable>
            </View>
        </ImageBackground>
    );
};

export default Intro_3;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(0,0,0,0.4)",
    },

    content: {
        flex: 1,
        justifyContent: "space-between",
        paddingHorizontal: 24,
        paddingTop: 100,
        paddingBottom: 60,
    },

    title: {
        fontSize: 42,
        fontWeight: "800",
        color: "#fff",
        lineHeight: 50,
    },

    subtitle: {
        fontSize: 16,
        color: "#e5e5e5",
        marginTop: 18,
        lineHeight: 24,
    },

    button: {
        height: 68,
        borderRadius: 999,
        backgroundColor: "#ff6b00",
        justifyContent: "center",
        alignItems: "center",
    },

    buttonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "700",
    },
});