import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Pressable,
    SafeAreaView,
} from "react-native";

type Tab = "Active" | "Past" | "Cancelled";

const ORDERS = [
    {
        id: 1,
        name: "Pizza Palace",
        items: "Margherita × 2, Garlic Bread × 1",
        price: "₹549",
        status: "On the way",
        tab: "Active",
    },
    {
        id: 2,
        name: "Burger King",
        items: "Whopper Meal, Fries Large",
        price: "₹379",
        status: "Delivered",
        tab: "Past",
    },
    {
        id: 3,
        name: "Biryani Hub",
        items: "Chicken Biryani × 1, Raita",
        price: "₹269",
        status: "Delivered",
        tab: "Past",
    },
    {
        id: 4,
        name: "Taco Bell",
        items: "Crunchwrap × 2",
        price: "₹320",
        status: "Cancelled",
        tab: "Cancelled",
    },
];

const Orders = () => {
    const [activeTab, setActiveTab] = useState<Tab>("Active");

    const filtered = ORDERS.filter((o) => o.tab === activeTab);

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Orders</Text>
                <Text style={styles.headerSub}>3 orders this week</Text>
            </View>

            <View style={styles.tabRow}>
                {(["Active", "Past", "Cancelled"] as Tab[]).map((tab) => (
                    <Pressable
                        key={tab}
                        style={[styles.tab, activeTab === tab && styles.tabActive]}
                        onPress={() => setActiveTab(tab)}
                    >
                        <Text
                            style={[
                                styles.tabText,
                                activeTab === tab && styles.tabTextActive,
                            ]}
                        >
                            {tab}
                        </Text>
                    </Pressable>
                ))}
            </View>

            <ScrollView contentContainerStyle={styles.list}>
                {filtered.map((order) => (
                    <View key={order.id} style={styles.card}>
                        <View style={styles.cardTop}>
                            <Text style={styles.restName}>{order.name}</Text>
                            <View
                                style={[
                                    styles.badge,
                                    order.status === "Delivered"
                                        ? styles.badgeGreen
                                        : order.status === "On the way"
                                            ? styles.badgeOrange
                                            : styles.badgeRed,
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.badgeText,
                                        order.status === "Delivered"
                                            ? styles.badgeTextGreen
                                            : order.status === "On the way"
                                                ? styles.badgeTextOrange
                                                : styles.badgeTextRed,
                                    ]}
                                >
                                    {order.status}
                                </Text>
                            </View>
                        </View>

                        <Text style={styles.orderItems}>{order.items}</Text>

                        <View style={styles.cardFooter}>
                            <Text style={styles.orderPrice}>{order.price}</Text>
                            {order.tab === "Past" && (
                                <Pressable style={styles.reorderBtn}>
                                    <Text style={styles.reorderText}>Reorder</Text>
                                </Pressable>
                            )}
                            {order.tab === "Active" && (
                                <Text style={styles.eta}>Est. 12 min</Text>
                            )}
                        </View>
                    </View>
                ))}

                {filtered.length === 0 && (
                    <Text style={styles.empty}>No {activeTab.toLowerCase()} orders</Text>
                )}
            </ScrollView>
        </SafeAreaView>
    );
};

export default Orders;

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: "#111" },
    header: {
        padding: 20,
        paddingBottom: 12,
        backgroundColor: "#1a1a1a",
        borderBottomWidth: 0.5,
        borderBottomColor: "#2a2a2a",
    },
    headerTitle: { color: "#fff", fontSize: 24, fontWeight: "700" },
    headerSub: { color: "#888", fontSize: 13, marginTop: 2 },
    tabRow: {
        flexDirection: "row",
        gap: 8,
        padding: 14,
        paddingBottom: 8,
    },
    tab: {
        paddingHorizontal: 16,
        paddingVertical: 7,
        borderRadius: 20,
        backgroundColor: "#1e1e1e",
    },
    tabActive: { backgroundColor: "#ff6b00" },
    tabText: { color: "#888", fontSize: 13 },
    tabTextActive: { color: "#fff", fontWeight: "600" },
    list: { padding: 14, gap: 12 },
    card: {
        backgroundColor: "#1a1a1a",
        borderRadius: 16,
        padding: 16,
        borderWidth: 0.5,
        borderColor: "#2a2a2a",
    },
    cardTop: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 8,
    },
    restName: { color: "#fff", fontSize: 15, fontWeight: "600" },
    badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
    badgeGreen: { backgroundColor: "#0d1f0d" },
    badgeOrange: { backgroundColor: "#2a1200" },
    badgeRed: { backgroundColor: "#1f0d0d" },
    badgeText: { fontSize: 11, fontWeight: "600" },
    badgeTextGreen: { color: "#4ade80" },
    badgeTextOrange: { color: "#ff9a3c" },
    badgeTextRed: { color: "#f87171" },
    orderItems: { color: "#666", fontSize: 13, marginBottom: 12 },
    cardFooter: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    orderPrice: { color: "#ff6b00", fontSize: 15, fontWeight: "700" },
    reorderBtn: {
        backgroundColor: "#ff6b00",
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 10,
    },
    reorderText: { color: "#fff", fontSize: 13, fontWeight: "600" },
    eta: { color: "#888", fontSize: 13 },
    empty: {
        color: "#555",
        textAlign: "center",
        marginTop: 60,
        fontSize: 15,
    },
});