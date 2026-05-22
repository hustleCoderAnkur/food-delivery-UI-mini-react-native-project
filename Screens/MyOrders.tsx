import React, { useState } from "react";

import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Pressable,
    SafeAreaView,
} from "react-native";

import {
    Clock3,
    CheckCircle2,
    XCircle,
    Pizza,
    Beef,
    Soup,
    Sandwich,
    RotateCcw,
    Bike,
} from "lucide-react-native";

type Tab = "Active" | "Past" | "Cancelled";

const ORDERS = [
    {
        id: 1,
        name: "Pizza Palace",
        items: "Margherita × 2, Garlic Bread × 1",
        price: "₹549",
        status: "On the way",
        tab: "Active",
        icon: Pizza,
    },

    {
        id: 2,
        name: "Burger King",
        items: "Whopper Meal, Fries Large",
        price: "₹379",
        status: "Delivered",
        tab: "Past",
        icon: Beef,
    },

    {
        id: 3,
        name: "Biryani Hub",
        items: "Chicken Biryani × 1, Raita",
        price: "₹269",
        status: "Delivered",
        tab: "Past",
        icon: Soup,
    },

    {
        id: 4,
        name: "Taco Bell",
        items: "Crunchwrap × 2",
        price: "₹320",
        status: "Cancelled",
        tab: "Cancelled",
        icon: Sandwich,
    },
];

const Orders = () => {
    const [activeTab, setActiveTab] =
        useState<Tab>("Active");

    const filtered = ORDERS.filter(
        (o) => o.tab === activeTab
    );

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>
                    My Orders
                </Text>

                <Text style={styles.headerSub}>
                    3 orders this week
                </Text>
            </View>

            <View style={styles.tabRow}>
                {(
                    [
                        "Active",
                        "Past",
                        "Cancelled",
                    ] as Tab[]
                ).map((tab) => (
                    <Pressable
                        key={tab}
                        style={[
                            styles.tab,
                            activeTab === tab &&
                            styles.tabActive,
                        ]}
                        onPress={() =>
                            setActiveTab(tab)
                        }
                    >
                        <Text
                            style={[
                                styles.tabText,
                                activeTab === tab &&
                                styles.tabTextActive,
                            ]}
                        >
                            {tab}
                        </Text>
                    </Pressable>
                ))}
            </View>

            <ScrollView
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
            >
                {filtered.map((order) => {
                    const Icon = order.icon;

                    return (
                        <View
                            key={order.id}
                            style={styles.card}
                        >
                            <View style={styles.cardTop}>
                                <View style={styles.leftWrap}>
                                    <View style={styles.iconWrap}>
                                        <Icon
                                            size={22}
                                            color="#ff6b00"
                                        />
                                    </View>

                                    <View>
                                        <Text style={styles.restName}>
                                            {order.name}
                                        </Text>

                                        <Text style={styles.orderItems}>
                                            {order.items}
                                        </Text>
                                    </View>
                                </View>

                                <View
                                    style={[
                                        styles.badge,
                                        order.status ===
                                            "Delivered"
                                            ? styles.badgeGreen
                                            : order.status ===
                                                "On the way"
                                                ? styles.badgeOrange
                                                : styles.badgeRed,
                                    ]}
                                >
                                    <View style={styles.badgeInner}>
                                        {order.status ===
                                            "Delivered" && (
                                                <CheckCircle2
                                                    size={12}
                                                    color="#4ade80"
                                                />
                                            )}

                                        {order.status ===
                                            "On the way" && (
                                                <Bike
                                                    size={12}
                                                    color="#ff9a3c"
                                                />
                                            )}

                                        {order.status ===
                                            "Cancelled" && (
                                                <XCircle
                                                    size={12}
                                                    color="#f87171"
                                                />
                                            )}

                                        <Text
                                            style={[
                                                styles.badgeText,
                                                order.status ===
                                                    "Delivered"
                                                    ? styles.badgeTextGreen
                                                    : order.status ===
                                                        "On the way"
                                                        ? styles.badgeTextOrange
                                                        : styles.badgeTextRed,
                                            ]}
                                        >
                                            {order.status}
                                        </Text>
                                    </View>
                                </View>
                            </View>

                            <View style={styles.cardFooter}>
                                <Text style={styles.orderPrice}>
                                    {order.price}
                                </Text>

                                {order.tab === "Past" && (
                                    <Pressable
                                        style={styles.reorderBtn}
                                    >
                                        <RotateCcw
                                            size={14}
                                            color="#fff"
                                        />

                                        <Text
                                            style={styles.reorderText}
                                        >
                                            Reorder
                                        </Text>
                                    </Pressable>
                                )}

                                {order.tab ===
                                    "Active" && (
                                        <View style={styles.etaWrap}>
                                            <Clock3
                                                size={13}
                                                color="#888"
                                            />

                                            <Text style={styles.eta}>
                                                Est. 12 min
                                            </Text>
                                        </View>
                                    )}
                            </View>
                        </View>
                    );
                })}

                {!filtered.length && (
                    <Text style={styles.empty}>
                        No{" "}
                        {activeTab.toLowerCase()}{" "}
                        orders
                    </Text>
                )}
            </ScrollView>
        </SafeAreaView>
    );
};

export default Orders;

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: "#0f0f0f",
    },

    header: {
        paddingHorizontal: 20,
        paddingTop: 24,
        paddingBottom: 18,
        backgroundColor: "#141414",
        borderBottomWidth: 1,
        borderBottomColor: "#262626",
    },

    headerTitle: {
        color: "#fff",
        fontSize: 28,
        fontWeight: "900",
        letterSpacing: -0.5,
    },

    headerSub: {
        color: "#666",
        fontSize: 13,
        marginTop: 4,
    },

    tabRow: {
        flexDirection: "row",
        gap: 10,
        paddingHorizontal: 16,
        paddingTop: 18,
        paddingBottom: 10,
    },

    tab: {
        paddingHorizontal: 18,
        paddingVertical: 10,
        borderRadius: 999,
        backgroundColor: "#171717",
        borderWidth: 1,
        borderColor: "#262626",
    },

    tabActive: {
        backgroundColor: "#ff6b00",
        borderColor: "#ff6b00",
    },

    tabText: {
        color: "#888",
        fontSize: 13,
        fontWeight: "600",
    },

    tabTextActive: {
        color: "#fff",
    },

    list: {
        padding: 16,
        gap: 14,
        paddingBottom: 30,
    },

    card: {
        backgroundColor: "#171717",
        borderRadius: 22,
        padding: 16,
        borderWidth: 1,
        borderColor: "#262626",
    },

    cardTop: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 18,
    },

    leftWrap: {
        flexDirection: "row",
        gap: 12,
        flex: 1,
    },

    iconWrap: {
        width: 52,
        height: 52,
        borderRadius: 16,
        backgroundColor: "#1f0d00",
        justifyContent: "center",
        alignItems: "center",
    },

    restName: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "700",
        marginBottom: 5,
    },

    orderItems: {
        color: "#666",
        fontSize: 12,
        lineHeight: 18,
        maxWidth: 190,
    },

    badge: {
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 999,
    },

    badgeInner: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },

    badgeGreen: {
        backgroundColor: "#102014",
    },

    badgeOrange: {
        backgroundColor: "#2a1200",
    },

    badgeRed: {
        backgroundColor: "#2a1111",
    },

    badgeText: {
        fontSize: 11,
        fontWeight: "700",
    },

    badgeTextGreen: {
        color: "#4ade80",
    },

    badgeTextOrange: {
        color: "#ff9a3c",
    },

    badgeTextRed: {
        color: "#f87171",
    },

    cardFooter: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    orderPrice: {
        color: "#ff6b00",
        fontSize: 18,
        fontWeight: "800",
    },

    reorderBtn: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        backgroundColor: "#ff6b00",
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 14,
    },

    reorderText: {
        color: "#fff",
        fontSize: 13,
        fontWeight: "700",
    },

    etaWrap: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
    },

    eta: {
        color: "#888",
        fontSize: 13,
    },

    empty: {
        color: "#555",
        textAlign: "center",
        marginTop: 60,
        fontSize: 15,
    },
});