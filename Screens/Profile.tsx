import React from "react";

import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    Image,
    Pressable,
    ScrollView,
} from "react-native";

import {
    MapPin,
    Bell,
    CreditCard,
    Shield,
    Heart,
    ChevronRight,
    LogOut,
} from "lucide-react-native";

const OPTIONS = [
    {
        title: "Delivery Address",
        icon: MapPin,
    },

    {
        title: "Notifications",
        icon: Bell,
    },

    {
        title: "Payment Methods",
        icon: CreditCard,
    },

    {
        title: "Privacy & Security",
        icon: Shield,
    },

    {
        title: "Favorites",
        icon: Heart,
    },
];

const Profile = () => {
    return (
        <SafeAreaView style={styles.safe}>
            <ScrollView
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.header}>
                    <Image
                        source={require("../assets/images/ankur.png")}
                        style={styles.avatar}
                    />

                    <Text style={styles.name}>
                        Ankur Kumawat
                    </Text>

                    <Text style={styles.email}>
                        ankurdev@example.com
                    </Text>

                    <Pressable style={styles.editBtn}>
                        <Text style={styles.editText}>
                            Edit Profile
                        </Text>
                    </Pressable>
                </View>

                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>
                            24
                        </Text>

                        <Text style={styles.statLabel}>
                            Orders
                        </Text>
                    </View>

                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>
                            12
                        </Text>

                        <Text style={styles.statLabel}>
                            Favorites
                        </Text>
                    </View>

                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>
                            4.8
                        </Text>

                        <Text style={styles.statLabel}>
                            Rating
                        </Text>
                    </View>
                </View>

                <View style={styles.optionsWrap}>
                    {OPTIONS.map((item, idx) => {
                        const Icon = item.icon;

                        return (
                            <Pressable
                                key={idx}
                                style={styles.optionCard}
                            >
                                <View style={styles.optionLeft}>
                                    <View
                                        style={styles.iconWrap}
                                    >
                                        <Icon
                                            size={20}
                                            color="#ff6b00"
                                        />
                                    </View>

                                    <Text
                                        style={styles.optionText}
                                    >
                                        {item.title}
                                    </Text>
                                </View>

                                <ChevronRight
                                    size={18}
                                    color="#666"
                                />
                            </Pressable>
                        );
                    })}
                </View>

                <Pressable style={styles.logoutBtn}>
                    <LogOut
                        size={18}
                        color="#ff6b00"
                    />

                    <Text style={styles.logoutText}>
                        Logout
                    </Text>
                </Pressable>

                <View style={{ height: 40 }} />
            </ScrollView>
        </SafeAreaView>
    );
};

export default Profile;

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: "#0f0f0f",
    },

    header: {
        alignItems: "center",
        paddingTop: 40,
        paddingBottom: 30,
        paddingHorizontal: 20,
    },

    avatar: {
        width: 110,
        height: 110,
        borderRadius: 999,
        marginBottom: 18,
    },

    name: {
        fontSize: 26,
        fontWeight: "900",
        color: "#fff",
        marginBottom: 4,
    },

    email: {
        color: "#777",
        fontSize: 14,
        marginBottom: 20,
    },

    editBtn: {
        backgroundColor: "#ff6b00",
        paddingHorizontal: 22,
        paddingVertical: 12,
        borderRadius: 999,
    },

    editText: {
        color: "#fff",
        fontSize: 13,
        fontWeight: "700",
    },

    statsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        marginBottom: 30,
    },

    statCard: {
        width: "31%",
        backgroundColor: "#171717",
        borderRadius: 20,
        paddingVertical: 22,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#262626",
    },

    statNumber: {
        color: "#fff",
        fontSize: 24,
        fontWeight: "900",
        marginBottom: 6,
    },

    statLabel: {
        color: "#666",
        fontSize: 12,
        fontWeight: "600",
    },

    optionsWrap: {
        paddingHorizontal: 20,
        gap: 14,
    },

    optionCard: {
        backgroundColor: "#171717",
        borderRadius: 20,
        padding: 18,
        borderWidth: 1,
        borderColor: "#262626",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    optionLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
    },

    iconWrap: {
        width: 46,
        height: 46,
        borderRadius: 14,
        backgroundColor: "#1f0d00",
        justifyContent: "center",
        alignItems: "center",
    },

    optionText: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "600",
    },

    logoutBtn: {
        marginTop: 28,
        marginHorizontal: 20,
        height: 58,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: "#ff6b00",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 10,
    },

    logoutText: {
        color: "#ff6b00",
        fontSize: 15,
        fontWeight: "700",
    },
});