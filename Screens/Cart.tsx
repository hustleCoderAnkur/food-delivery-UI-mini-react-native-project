import React from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Pressable,
    SafeAreaView,
    Image,
} from "react-native";

import {
    ShoppingBag,
    Plus,
    Minus,
    Bike,
    ArrowLeft,
    Clock3,
    ShieldCheck,
} from "lucide-react-native";

const Cart = ({ route, navigation }: any) => {
    const { restaurant, cart, menu, totalItems, totalPrice } = route.params;

    const delivery = 49;
    const taxes = 28;
    const finalTotal = totalPrice + delivery + taxes;

    const selectedItems = menu.filter(
        (item: any) => cart[item.id]
    );

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <Pressable
                        style={styles.backBtn}
                        onPress={() => navigation.goBack()}
                    >
                        <ArrowLeft size={18} color="#fff" />
                    </Pressable>

                    <View style={styles.flex}>
                        <Text style={styles.headerTitle}>
                            Your Cart
                        </Text>

                        <Text style={styles.restaurantName}>
                            {restaurant.name}
                        </Text>
                    </View>
                </View>

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scroll}
                >
                    <View style={styles.restaurantCard}>
                        <Image
                            source={{ uri: restaurant.image }}
                            style={styles.restImage}
                        />

                        <View style={styles.overlay} />

                        <View style={styles.restContent}>
                            <Text style={styles.restTitle}>
                                {restaurant.name}
                            </Text>

                            <Text style={styles.restCuisine}>
                                {restaurant.cuisine}
                            </Text>

                            <View style={styles.deliveryRow}>
                                <View style={styles.metaPill}>
                                    <Clock3 size={12} color="#fff" />

                                    <Text style={styles.metaText}>
                                        25-35 min
                                    </Text>
                                </View>

                                <View style={styles.metaPill}>
                                    <Bike size={12} color="#fff" />

                                    <Text style={styles.metaText}>
                                        ₹49 delivery
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </View>

                    <Text style={styles.sectionTitle}>
                        ORDER ITEMS
                    </Text>

                    {selectedItems.map((item: any) => (
                        <View
                            key={item.id}
                            style={styles.itemCard}
                        >
                            <View style={styles.itemLeft}>
                                <View style={styles.foodIcon}>
                                    <ShoppingBag
                                        size={24}
                                        color="#ff6b00"
                                    />
                                </View>

                                <View style={styles.flex}>
                                    <Text style={styles.itemName}>
                                        {item.name}
                                    </Text>

                                    <Text style={styles.itemDesc}>
                                        {item.desc}
                                    </Text>

                                    <Text style={styles.itemPrice}>
                                        ₹
                                        {item.price *
                                            cart[item.id]}
                                    </Text>
                                </View>
                            </View>

                            <View style={styles.qtyControls}>
                                <Pressable style={styles.qtyBtn}>
                                    <Minus
                                        size={14}
                                        color="#fff"
                                    />
                                </Pressable>

                                <Text style={styles.qty}>
                                    {cart[item.id]}
                                </Text>

                                <Pressable style={styles.qtyBtn}>
                                    <Plus
                                        size={14}
                                        color="#fff"
                                    />
                                </Pressable>
                            </View>
                        </View>
                    ))}

                    <View style={styles.promoCard}>
                        <ShieldCheck
                            size={18}
                            color="#4ade80"
                        />

                        <Text style={styles.promoText}>
                            Your order is eligible for
                            free cancellation
                        </Text>
                    </View>

                    <View style={styles.summaryCard}>
                        <Text style={styles.summaryTitle}>
                            Payment Summary
                        </Text>

                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>
                                Items ({totalItems})
                            </Text>

                            <Text style={styles.summaryValue}>
                                ₹{totalPrice}
                            </Text>
                        </View>

                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>
                                Delivery Fee
                            </Text>

                            <Text style={styles.summaryValue}>
                                ₹{delivery}
                            </Text>
                        </View>

                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>
                                Taxes & Charges
                            </Text>

                            <Text style={styles.summaryValue}>
                                ₹{taxes}
                            </Text>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.summaryRow}>
                            <Text style={styles.totalLabel}>
                                Total Amount
                            </Text>

                            <Text style={styles.totalValue}>
                                ₹{finalTotal}
                            </Text>
                        </View>
                    </View>

                    <View style={{ height: 120 }} />
                </ScrollView>

                <View style={styles.footer}>
                    <Pressable style={styles.checkoutBtn}>
                        <View style={styles.checkoutLeft}>
                            <ShoppingBag
                                size={20}
                                color="#fff"
                            />

                            <Text style={styles.checkoutText}>
                                Place Order
                            </Text>
                        </View>

                        <View style={styles.checkoutPill}>
                            <Text
                                style={styles.checkoutPillText}
                            >
                                ₹{finalTotal}
                            </Text>
                        </View>
                    </Pressable>
                </View>
            </View>
        </SafeAreaView>
    );
};

export default Cart;

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: "#0f0f0f",
    },

    container: { flex: 1 },

    flex: { flex: 1 },

    header: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
        paddingHorizontal: 20,
        paddingTop: 18,
        paddingBottom: 18,
    },

    backBtn: {
        width: 42,
        height: 42,
        borderRadius: 14,
        backgroundColor: "#1c1c1c",
        justifyContent: "center",
        alignItems: "center",
    },

    headerTitle: {
        fontSize: 30,
        fontWeight: "900",
        color: "#fff",
    },

    restaurantName: {
        color: "#777",
        fontSize: 13,
        marginTop: 2,
    },

    scroll: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },

    restaurantCard: {
        height: 220,
        borderRadius: 28,
        overflow: "hidden",
        marginBottom: 28,
        position: "relative",
    },

    restImage: {
        width: "100%",
        height: "100%",
        position: "absolute",
    },

    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor:
            "rgba(0,0,0,0.45)",
    },

    restContent: {
        flex: 1,
        justifyContent: "flex-end",
        padding: 22,
    },

    restTitle: {
        color: "#fff",
        fontSize: 28,
        fontWeight: "900",
    },

    restCuisine: {
        color: "#ddd",
        fontSize: 14,
        marginTop: 4,
        marginBottom: 14,
    },

    deliveryRow: {
        flexDirection: "row",
        gap: 10,
    },

    metaPill: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        backgroundColor:
            "rgba(255,255,255,0.15)",
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 999,
    },

    metaText: {
        color: "#fff",
        fontSize: 12,
        fontWeight: "600",
    },

    sectionTitle: {
        color: "#666",
        fontSize: 11,
        fontWeight: "700",
        letterSpacing: 1,
        marginBottom: 14,
    },

    itemCard: {
        backgroundColor: "#1a1a1a",
        borderRadius: 22,
        padding: 16,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: "#262626",
    },

    itemLeft: {
        flexDirection: "row",
        gap: 14,
        marginBottom: 16,
    },

    foodIcon: {
        width: 64,
        height: 64,
        borderRadius: 20,
        backgroundColor: "#2a1400",
        justifyContent: "center",
        alignItems: "center",
    },

    itemName: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "800",
        marginBottom: 5,
    },

    itemDesc: {
        color: "#666",
        fontSize: 12,
        marginBottom: 8,
    },

    itemPrice: {
        color: "#ff6b00",
        fontSize: 15,
        fontWeight: "800",
    },

    qtyControls: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-end",
        gap: 12,
    },

    qtyBtn: {
        width: 34,
        height: 34,
        borderRadius: 12,
        backgroundColor: "#ff6b00",
        justifyContent: "center",
        alignItems: "center",
    },

    qty: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "800",
        minWidth: 20,
        textAlign: "center",
    },

    promoCard: {
        backgroundColor: "#122017",
        borderRadius: 18,
        padding: 16,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginBottom: 20,
        borderWidth: 1,
        borderColor:
            "rgba(74,222,128,0.15)",
    },

    promoText: {
        color: "#4ade80",
        fontSize: 13,
        fontWeight: "600",
        flex: 1,
    },

    summaryCard: {
        backgroundColor: "#1a1a1a",
        borderRadius: 24,
        padding: 20,
        borderWidth: 1,
        borderColor: "#262626",
    },

    summaryTitle: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "800",
        marginBottom: 18,
    },

    summaryRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 14,
    },

    summaryLabel: {
        color: "#888",
        fontSize: 14,
    },

    summaryValue: {
        color: "#ddd",
        fontSize: 14,
        fontWeight: "600",
    },

    divider: {
        height: 1,
        backgroundColor: "#2a2a2a",
        marginBottom: 16,
        marginTop: 4,
    },

    totalLabel: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "800",
    },

    totalValue: {
        color: "#ff6b00",
        fontSize: 22,
        fontWeight: "900",
    },

    footer: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        padding: 20,
        paddingBottom: 34,
        backgroundColor: "#0f0f0f",
        borderTopWidth: 1,
        borderColor: "#1c1c1c",
    },

    checkoutBtn: {
        height: 66,
        borderRadius: 22,
        backgroundColor: "#ff6b00",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
    },

    checkoutLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },

    checkoutText: {
        color: "#fff",
        fontSize: 17,
        fontWeight: "800",
    },

    checkoutPill: {
        backgroundColor:
            "rgba(0,0,0,0.2)",
        borderRadius: 999,
        paddingHorizontal: 14,
        paddingVertical: 8,
    },

    checkoutPillText: {
        color: "#fff",
        fontSize: 14,
        fontWeight: "800",
    },
});