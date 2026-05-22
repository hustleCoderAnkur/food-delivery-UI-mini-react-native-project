import React, { useState } from "react";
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
    ArrowLeft,
    Star,
    Clock3,
    Bike,
    Plus,
    Minus,
    ShoppingBag,
    Circle,
} from "lucide-react-native";

const MENU = [
    {
        id: 1,
        name: "Margherita Pizza",
        desc: "Tomato, mozzarella, basil",
        price: 349,
    },

    {
        id: 2,
        name: "Garlic Bread",
        desc: "With herb butter",
        price: 129,
    },

    {
        id: 3,
        name: "Pepperoni Pizza",
        desc: "Classic red sauce",
        price: 399,
    },

    {
        id: 4,
        name: "BBQ Chicken",
        desc: "Smoky BBQ sauce, onions",
        price: 429,
    },
];

const RestaurantDetail = ({ route, navigation }: any) => {
    const { restaurant } = route.params;

    const [cart, setCart] = useState<{
        [id: number]: number;
    }>({});

    const totalItems = Object.values(cart).reduce(
        (a, b) => a + b,
        0
    );

    const totalPrice = MENU.reduce(
        (acc, item) =>
            acc +
            item.price *
            (cart[item.id] ?? 0),
        0
    );

    const add = (id: number) =>
        setCart((prev) => ({
            ...prev,
            [id]: (prev[id] ?? 0) + 1,
        }));

    const remove = (id: number) =>
        setCart((prev) => {
            const next = { ...prev };

            if (next[id] > 1) next[id]--;
            else delete next[id];

            return next;
        });

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.cover}>
                <Image
                    source={{ uri: restaurant.image }}
                    style={styles.coverImage}
                />

                <View style={styles.overlay} />

                <Pressable
                    style={styles.backBtn}
                    onPress={() =>
                        navigation.goBack()
                    }
                >
                    <ArrowLeft
                        size={18}
                        color="#fff"
                    />
                </Pressable>

                <View style={styles.ratingBadge}>
                    <Star
                        size={12}
                        color="#fff"
                        fill="#fff"
                    />

                    <Text style={styles.ratingText}>
                        {restaurant.rating}
                    </Text>
                </View>
            </View>

            <ScrollView
                style={styles.scroll}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.infoBlock}>
                    <Text style={styles.restName}>
                        {restaurant.name}
                    </Text>

                    <Text style={styles.cuisine}>
                        {restaurant.cuisine}
                    </Text>

                    <View style={styles.metaRow}>
                        <View style={styles.metaPill}>
                            <Circle
                                size={8}
                                color="#4ade80"
                                fill="#4ade80"
                            />

                            <Text style={styles.metaText}>
                                Open now
                            </Text>
                        </View>

                        <View style={styles.metaPill}>
                            <Clock3
                                size={12}
                                color="#999"
                            />

                            <Text style={styles.metaText}>
                                25–35 min
                            </Text>
                        </View>

                        <View style={styles.metaPill}>
                            <Bike
                                size={12}
                                color="#999"
                            />

                            <Text style={styles.metaText}>
                                {restaurant.price} delivery
                            </Text>
                        </View>
                    </View>
                </View>

                <Text style={styles.sectionTitle}>
                    POPULAR ITEMS
                </Text>

                <View style={styles.menuList}>
                    {MENU.map((item) => (
                        <View
                            key={item.id}
                            style={styles.menuCard}
                        >
                            <View style={styles.menuLeft}>
                                <Text style={styles.itemName}>
                                    {item.name}
                                </Text>

                                <Text style={styles.itemDesc}>
                                    {item.desc}
                                </Text>

                                <Text style={styles.itemPrice}>
                                    ₹{item.price}
                                </Text>
                            </View>

                            <View style={styles.qtyControl}>
                                {cart[item.id] ? (
                                    <>
                                        <Pressable
                                            style={styles.qtyBtn}
                                            onPress={() =>
                                                remove(item.id)
                                            }
                                        >
                                            <Minus
                                                size={16}
                                                color="#fff"
                                            />
                                        </Pressable>

                                        <Text style={styles.qtyNum}>
                                            {cart[item.id]}
                                        </Text>
                                    </>
                                ) : null}

                                <Pressable
                                    style={styles.qtyBtn}
                                    onPress={() =>
                                        add(item.id)
                                    }
                                >
                                    <Plus
                                        size={16}
                                        color="#fff"
                                    />
                                </Pressable>
                            </View>
                        </View>
                    ))}
                </View>

                <View style={{ height: 120 }} />
            </ScrollView>

            {totalItems > 0 && (
                <Pressable
                    style={styles.cartBar}
                    onPress={() =>
                        navigation.navigate("Cart", {
                            restaurant,
                            cart,
                            menu: MENU,
                            totalItems,
                            totalPrice,
                        })
                    }
                >
                    <View style={styles.cartLeft}>
                        <View style={styles.cartBadge}>
                            <Text
                                style={styles.cartBadgeText}
                            >
                                {totalItems}
                            </Text>
                        </View>

                        <Text style={styles.cartBarText}>
                            Go to Cart
                        </Text>
                    </View>

                    <View style={styles.cartRight}>
                        <ShoppingBag
                            size={18}
                            color="#fff"
                        />

                        <Text style={styles.cartTotal}>
                            ₹{totalPrice}
                        </Text>
                    </View>
                </Pressable>
            )}
        </SafeAreaView>
    );
};

export default RestaurantDetail;

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: "#0f0f0f",
    },

    cover: {
        height: 320,
        position: "relative",
    },

    coverImage: {
        width: "100%",
        height: "100%",
        position: "absolute",
    },

    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor:
            "rgba(0,0,0,0.35)",
    },

    backBtn: {
        position: "absolute",
        top: 20,
        left: 20,
        width: 42,
        height: 42,
        borderRadius: 14,
        backgroundColor:
            "rgba(0,0,0,0.45)",
        justifyContent: "center",
        alignItems: "center",
    },

    ratingBadge: {
        position: "absolute",
        top: 20,
        right: 20,
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        backgroundColor: "#ff6b00",
        paddingHorizontal: 12,
        paddingVertical: 7,
        borderRadius: 999,
    },

    ratingText: {
        color: "#fff",
        fontSize: 12,
        fontWeight: "700",
    },

    scroll: { flex: 1 },

    infoBlock: {
        padding: 22,
        paddingBottom: 12,
    },

    restName: {
        color: "#fff",
        fontSize: 30,
        fontWeight: "900",
        marginBottom: 6,
    },

    cuisine: {
        color: "#777",
        fontSize: 14,
        marginBottom: 14,
    },

    metaRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
    },

    metaPill: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        backgroundColor: "#171717",
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: "#262626",
    },

    metaText: {
        color: "#999",
        fontSize: 12,
    },

    sectionTitle: {
        color: "#555",
        fontSize: 11,
        fontWeight: "700",
        letterSpacing: 1,
        paddingHorizontal: 22,
        marginBottom: 14,
    },

    menuList: {
        paddingHorizontal: 16,
        gap: 12,
    },

    menuCard: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#171717",
        borderRadius: 20,
        padding: 16,
        borderWidth: 1,
        borderColor: "#262626",
    },

    menuLeft: {
        flex: 1,
        marginRight: 14,
    },

    itemName: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "700",
        marginBottom: 4,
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

    qtyControl: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },

    qtyBtn: {
        backgroundColor: "#ff6b00",
        width: 34,
        height: 34,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
    },

    qtyNum: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "700",
        minWidth: 16,
        textAlign: "center",
    },

    cartBar: {
        position: "absolute",
        bottom: 24,
        left: 20,
        right: 20,
        backgroundColor: "#ff6b00",
        borderRadius: 18,
        padding: 18,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    cartLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },

    cartRight: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },

    cartBadge: {
        backgroundColor: "#ffffff25",
        width: 28,
        height: 28,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
    },

    cartBadgeText: {
        color: "#fff",
        fontWeight: "800",
        fontSize: 13,
    },

    cartBarText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "800",
    },

    cartTotal: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "700",
    },
});