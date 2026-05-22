import React, { useState } from "react";

import {
    View,
    Text,
    Image,
    StyleSheet,
    ScrollView,
    Pressable,
    SafeAreaView,
    TextInput,
} from "react-native";

import {
    Search,
    Star,
    Clock3,
    Flame,
    ChevronRight,
    Bike,
    Pizza,
    Beef,
    Soup,
    Sandwich,
    CookingPot,
} from "lucide-react-native";

const RESTAURANTS = [
    {
        id: "1",
        name: "Burger House",
        cuisine: "American • Burgers",
        rating: 4.8,
        time: "20-30 min",
        price: "₹25",
        image:
            "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop",
        tag: "Popular",
    },

    {
        id: "2",
        name: "Pizza Palace",
        cuisine: "Italian • Pizza",
        rating: 4.6,
        time: "25-35 min",
        price: "₹20",
        image:
            "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop",
        tag: "Top Rated",
    },

    {
        id: "3",
        name: "Sushi & Co.",
        cuisine: "Japanese • Sushi",
        rating: 4.9,
        time: "30-45 min",
        price: "₹35",
        image:
            "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=1200&auto=format&fit=crop",
        tag: "New",
    },

    {
        id: "4",
        name: "Taco Fiesta",
        cuisine: "Mexican • Tacos",
        rating: 4.5,
        time: "15-25 min",
        price: "₹15",
        image:
            "https://plus.unsplash.com/premium_photo-1679231521293-e13146411fb2?q=80&w=1170&auto=format&fit=crop",
        tag: null,
    },
];

const CATEGORIES = [
    { name: "Burgers", icon: Beef },
    { name: "Pizza", icon: Pizza },
    { name: "Sushi", icon: Sandwich },
    { name: "Tacos", icon: Soup },
    { name: "Noodles", icon: CookingPot },
];

const Home = ({ navigation }: any) => {
    const [search, setSearch] =
        useState("");

    const filteredRestaurants =
        RESTAURANTS.filter((r) =>
            r.name
                .toLowerCase()
                .includes(
                    search.toLowerCase()
                )
        );

    return (
        <SafeAreaView style={styles.safe}>
            <ScrollView
                style={styles.container}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>
                            Good afternoon
                        </Text>

                        <Text style={styles.heading}>
                            What are you{"\n"} craving
                            today?
                        </Text>
                    </View>

                    <Image
                        source={require("../assets/images/ankur.png")}
                        style={styles.avatar}
                    />
                </View>

                <View style={styles.searchBar}>
                    <Search size={18} color="#888" />

                    <TextInput
                        value={search}
                        onChangeText={setSearch}
                        placeholder="Search restaurants..."
                        placeholderTextColor="#666"
                        style={styles.searchInput}
                    />
                </View>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={
                        styles.categories
                    }
                >
                    {CATEGORIES.map((cat, idx) => {
                        const Icon = cat.icon;

                        return (
                            <Pressable
                                key={idx}
                                style={[
                                    styles.categoryChip,
                                    idx === 0 &&
                                    styles.categoryActive,
                                ]}
                            >
                                <View
                                    style={
                                        styles.categoryInner
                                    }
                                >
                                    <Icon
                                        size={15}
                                        color={
                                            idx === 0
                                                ? "#fff"
                                                : "#888"
                                        }
                                    />

                                    <Text
                                        style={[
                                            styles.categoryText,
                                            idx === 0 &&
                                            styles.categoryTextActive,
                                        ]}
                                    >
                                        {cat.name}
                                    </Text>
                                </View>
                            </Pressable>
                        );
                    })}
                </ScrollView>

                <View style={styles.banner}>
                    <View
                        style={
                            styles.bannerTextWrap
                        }
                    >
                        <View style={styles.bannerTag}>
                            <Flame
                                size={12}
                                color="#ff6b00"
                            />

                            <Text
                                style={
                                    styles.bannerTagText
                                }
                            >
                                Today's Deal
                            </Text>
                        </View>

                        <Text
                            style={styles.bannerTitle}
                        >
                            Free delivery{"\n"} on
                            your first order
                        </Text>

                        <Pressable
                            style={styles.bannerBtn}
                        >
                            <Text
                                style={
                                    styles.bannerBtnText
                                }
                            >
                                Order Now
                            </Text>
                        </Pressable>
                    </View>

                    <View
                        style={
                            styles.bannerIconWrap
                        }
                    >
                        <Bike
                            size={52}
                            color="#ff6b00"
                            strokeWidth={2}
                        />
                    </View>
                </View>

                <View style={styles.sectionHeader}>
                    <Text
                        style={styles.sectionTitle}
                    >
                        Nearby Restaurants
                    </Text>

                    <Pressable style={styles.seeAll}>
                        <Text
                            style={styles.seeAllText}
                        >
                            See all
                        </Text>

                        <ChevronRight
                            size={14}
                            color="#ff6b00"
                        />
                    </Pressable>
                </View>

                {filteredRestaurants.length >
                    0 ? (
                    filteredRestaurants.map((r) => (
                        <Pressable
                            key={r.id}
                            style={styles.card}
                            onPress={() =>
                                navigation.navigate(
                                    "RestaurantDetail",
                                    { restaurant: r }
                                )
                            }
                        >
                            <View style={styles.cardImage}>
                                <Image
                                    source={{ uri: r.image }}
                                    style={styles.foodImage}
                                />

                                {r.tag && (
                                    <View
                                        style={styles.cardTag}
                                    >
                                        <Text
                                            style={
                                                styles.cardTagText
                                            }
                                        >
                                            {r.tag}
                                        </Text>
                                    </View>
                                )}
                            </View>

                            <View style={styles.cardBody}>
                                <View style={styles.cardTop}>
                                    <Text
                                        style={styles.cardName}
                                    >
                                        {r.name}
                                    </Text>

                                    <View
                                        style={
                                            styles.ratingBadge
                                        }
                                    >
                                        <Star
                                            size={11}
                                            color="#ff6b00"
                                            fill="#ff6b00"
                                        />

                                        <Text
                                            style={
                                                styles.ratingText
                                            }
                                        >
                                            {r.rating}
                                        </Text>
                                    </View>
                                </View>

                                <Text
                                    style={styles.cardCuisine}
                                >
                                    {r.cuisine}
                                </Text>

                                <View style={styles.cardMeta}>
                                    <View
                                        style={styles.metaItem}
                                    >
                                        <Clock3
                                            size={12}
                                            color="#888"
                                        />

                                        <Text
                                            style={
                                                styles.metaText
                                            }
                                        >
                                            {r.time}
                                        </Text>
                                    </View>

                                    <View style={styles.dot} />

                                    <Text
                                        style={styles.metaText}
                                    >
                                        From {r.price}
                                    </Text>
                                </View>
                            </View>
                        </Pressable>
                    ))
                ) : (
                    <View style={styles.emptyWrap}>
                        <Text style={styles.emptyText}>
                            No restaurants found
                        </Text>
                    </View>
                )}

                <View style={{ height: 30 }} />
            </ScrollView>
        </SafeAreaView>
    );
};

export default Home;

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: "#0f0f0f",
    },

    container: {
        flex: 1,
        backgroundColor: "#0f0f0f",
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        paddingHorizontal: 24,
        paddingTop: 24,
        paddingBottom: 20,
    },

    greeting: {
        fontSize: 14,
        color: "#888",
        marginBottom: 6,
    },

    heading: {
        fontSize: 28,
        fontWeight: "900",
        color: "#fff",
        letterSpacing: -0.5,
        lineHeight: 34,
    },

    avatar: {
        width: 56,
        height: 56,
        borderRadius: 32,
    },

    searchBar: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#1c1c1c",
        marginHorizontal: 20,
        borderRadius: 16,
        paddingHorizontal: 16,
        height: 54,
        gap: 10,
        borderWidth: 1,
        borderColor: "#2a2a2a",
        marginBottom: 20,
    },

    searchInput: {
        flex: 1,
        color: "#fff",
        fontSize: 14,
    },

    categories: {
        paddingHorizontal: 20,
        gap: 10,
        paddingBottom: 20,
    },

    categoryChip: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 99,
        backgroundColor: "#1c1c1c",
        borderWidth: 1,
        borderColor: "#2a2a2a",
    },

    categoryActive: {
        backgroundColor: "#ff6b00",
        borderColor: "#ff6b00",
    },

    categoryInner: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },

    categoryText: {
        fontSize: 13,
        fontWeight: "600",
        color: "#888",
    },

    categoryTextActive: {
        color: "#fff",
    },

    banner: {
        marginHorizontal: 20,
        backgroundColor: "#1a0f00",
        borderRadius: 24,
        padding: 22,
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#3a2000",
        marginBottom: 28,
    },

    bannerTextWrap: {
        flex: 1,
    },

    bannerTag: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        marginBottom: 10,
    },

    bannerTagText: {
        fontSize: 11,
        fontWeight: "700",
        color: "#ff6b00",
        textTransform: "uppercase",
    },

    bannerTitle: {
        fontSize: 20,
        fontWeight: "900",
        color: "#fff",
        lineHeight: 26,
        marginBottom: 16,
    },

    bannerBtn: {
        alignSelf: "flex-start",
        backgroundColor: "#ff6b00",
        borderRadius: 99,
        paddingHorizontal: 18,
        paddingVertical: 10,
    },

    bannerBtnText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 13,
    },

    bannerIconWrap: {
        width: 90,
        height: 90,
        borderRadius: 999,
        backgroundColor: "#2a1400",
        justifyContent: "center",
        alignItems: "center",
    },

    sectionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        marginBottom: 14,
    },

    sectionTitle: {
        fontSize: 20,
        fontWeight: "800",
        color: "#fff",
    },

    seeAll: {
        flexDirection: "row",
        alignItems: "center",
        gap: 2,
    },

    seeAllText: {
        fontSize: 13,
        color: "#ff6b00",
        fontWeight: "600",
    },

    card: {
        marginHorizontal: 20,
        backgroundColor: "#1c1c1c",
        borderRadius: 20,
        marginBottom: 14,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: "#2a2a2a",
    },

    cardImage: {
        height: 200,
        backgroundColor: "#2a2a2a",
        position: "relative",
    },

    foodImage: {
        width: "100%",
        height: "100%",
    },

    cardTag: {
        position: "absolute",
        top: 12,
        left: 12,
        backgroundColor: "#ff6b00",
        borderRadius: 99,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },

    cardTagText: {
        color: "#fff",
        fontSize: 11,
        fontWeight: "700",
    },

    cardBody: {
        padding: 16,
    },

    cardTop: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    cardName: {
        fontSize: 18,
        fontWeight: "800",
        color: "#fff",
    },

    ratingBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        backgroundColor:
            "rgba(255,107,0,0.12)",
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 99,
    },

    ratingText: {
        fontSize: 12,
        fontWeight: "700",
        color: "#ff6b00",
    },

    cardCuisine: {
        fontSize: 13,
        color: "#888",
        marginTop: 4,
        marginBottom: 10,
    },

    cardMeta: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },

    metaItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },

    metaText: {
        fontSize: 12,
        color: "#888",
    },

    dot: {
        width: 3,
        height: 3,
        borderRadius: 99,
        backgroundColor: "#555",
    },

    emptyWrap: {
        paddingVertical: 80,
        justifyContent: "center",
        alignItems: "center",
    },

    emptyText: {
        color: "#666",
        fontSize: 16,
        fontWeight: "600",
    },
});