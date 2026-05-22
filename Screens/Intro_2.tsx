import React from "react";

import {
    View,
    Text,
    StyleSheet,
    ImageBackground,
    Pressable,
    StatusBar,
} from "react-native";

import {
    ArrowRight,
    MapPin,
    UtensilsCrossed,
} from "lucide-react-native";

import { useNavigation } from "@react-navigation/native";

const Intro_2 = () => {

    const navigation = useNavigation<any>();

    return (
        <ImageBackground
            source={{
                uri: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            }}
            style={styles.container}
            resizeMode="cover"
        >
            <StatusBar
                translucent
                backgroundColor="transparent"
                barStyle="light-content"
            />

            <View style={styles.overlay} />

            <View style={styles.topContainer}>

                <View style={styles.logoContainer}>
                    <Text style={styles.logo}>
                        FOODLY
                    </Text>
                </View>

            </View>

            <View style={styles.bottomCard}>

                <View style={styles.badgesContainer}>

                    <View style={styles.badge}>
                        <MapPin
                            size={16}
                            color="#fff"
                        />

                        <Text style={styles.badgeText}>
                            Nearby Places
                        </Text>
                    </View>

                    <View style={styles.badge}>
                        <UtensilsCrossed
                            size={16}
                            color="#fff"
                        />

                        <Text style={styles.badgeText}>
                            1200+ Restaurants
                        </Text>
                    </View>

                </View>

                <Text style={styles.title}>
                    Discover {"\n"}
                    Top Restaurants
                </Text>

                <Text style={styles.subtitle}>
                    Find trending restaurants, premium cafés
                    and delicious meals curated specially for
                    your taste and cravings
                </Text>

                <View style={styles.footerContainer}>

                    <View style={styles.paginationContainer}>

                        <View style={styles.dot} />

                        <View style={styles.activeDot} />

                        <View style={styles.dot} />

                    </View>

                    <Pressable
                        style={styles.button}
                        onPress={() =>
                            navigation.navigate("Intro_3")
                        }
                    >
                        <ArrowRight
                            size={28}
                            color="#fff"
                        />
                    </Pressable>

                </View>

            </View>
        </ImageBackground>
    );
};

export default Intro_2;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#000",
    },

    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(0,0,0,0.48)",
    },

    topContainer: {
        paddingTop: 70,
        paddingHorizontal: 24,
    },

    logoContainer: {
        backgroundColor: "rgba(255,255,255,0.12)",
        alignSelf: "flex-start",
        paddingHorizontal: 18,
        paddingVertical: 10,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.15)",
    },

    logo: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "800",
        letterSpacing: 1,
    },

    bottomCard: {
        position: "absolute",
        bottom: 0,
        width: "100%",
        backgroundColor: "rgba(15,15,15,0.94)",
        borderTopLeftRadius: 38,
        borderTopRightRadius: 38,
        paddingHorizontal: 24,
        paddingTop: 30,
        paddingBottom: 40,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.08)",
    },

    badgesContainer: {
        flexDirection: "row",
        gap: 12,
        marginBottom: 24,
    },

    badge: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "rgba(255,255,255,0.08)",
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 999,
        gap: 8,
    },

    badgeText: {
        color: "#fff",
        fontSize: 13,
        fontWeight: "600",
    },

    title: {
        fontSize: 42,
        fontWeight: "900",
        color: "#fff",
        lineHeight: 52,
        letterSpacing: -1,
    },

    subtitle: {
        marginTop: 18,
        color: "#bdbdbd",
        fontSize: 16,
        lineHeight: 28,
        fontWeight: "400",
    },

    footerContainer: {
        marginTop: 36,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    paginationContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },

    activeDot: {
        width: 28,
        height: 10,
        borderRadius: 999,
        backgroundColor: "#ff6b00",
    },

    dot: {
        width: 10,
        height: 10,
        borderRadius: 999,
        backgroundColor: "rgba(255,255,255,0.25)",
    },

    button: {
        width: 74,
        height: 74,
        borderRadius: 999,
        backgroundColor: "#ff6b00",
        justifyContent: "center",
        alignItems: "center",

        shadowColor: "#ff6b00",
        shadowOffset: {
            width: 0,
            height: 10,
        },

        shadowOpacity: 0.4,
        shadowRadius: 18,

        elevation: 12,
    },
});