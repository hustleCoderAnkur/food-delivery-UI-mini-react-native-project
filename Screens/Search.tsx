import React, { useState } from "react";

import {
    View,
    Text,
    StyleSheet,
    TextInput,
    ScrollView,
    Pressable,
    SafeAreaView,
} from "react-native";

import {
    Search,
    Flame,
    Zap,
    Wallet,
    Pizza,
    Beef,
    IceCreamCone,
    Soup,
    MapPin,
} from "lucide-react-native";

const FILTERS = [
    { name: "All", icon: Search },
    { name: "Fast", icon: Zap },
    { name: "Cheap", icon: Wallet },
    { name: "Trending", icon: Flame },
];

const CATEGORIES = [
    { icon: Pizza, name: "Pizza", count: 24 },
    { icon: Beef, name: "Burgers", count: 18 },
    { icon: Soup, name: "Biryani", count: 31 },
    {
        icon: IceCreamCone,
        name: "Desserts",
        count: 12,
    },
];

const TRENDING = [
    {
        icon: Pizza,
        name: "Pizza Palace",
        sub: "Italian • 1.2 km",
        tag: "Popular",
    },

    {
        icon: Soup,
        name: "Biryani Hub",
        sub: "Indian • 0.8 km",
        tag: "Fast",
    },

    {
        icon: Beef,
        name: "Burger Station",
        sub: "Fast food • 2 km",
        tag: "Budget",
    },
];

const SearchScreen = () => {
    const [query, setQuery] =
        useState("");

    const [activeFilter, setActiveFilter] =
        useState("All");

    return (
        <SafeAreaView style={styles.safe}>
            <ScrollView
                contentContainerStyle={
                    styles.content
                }
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.header}>
                    <Text style={styles.heading}>
                        Explore
                    </Text>

                    <View style={styles.searchBox}>
                        <Search
                            size={18}
                            color="#888"
                        />

                        <TextInput
                            style={styles.input}
                            placeholder="Search restaurants, dishes..."
                            placeholderTextColor="#555"
                            value={query}
                            onChangeText={setQuery}
                        />
                    </View>
                </View>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={
                        styles.filterRow
                    }
                >
                    {FILTERS.map((f) => {
                        const Icon = f.icon;

                        return (
                            <Pressable
                                key={f.name}
                                style={[
                                    styles.chip,
                                    activeFilter ===
                                    f.name &&
                                    styles.chipActive,
                                ]}
                                onPress={() =>
                                    setActiveFilter(f.name)
                                }
                            >
                                <View
                                    style={styles.chipInner}
                                >
                                    <Icon
                                        size={14}
                                        color={
                                            activeFilter ===
                                                f.name
                                                ? "#ff6b00"
                                                : "#888"
                                        }
                                    />

                                    <Text
                                        style={[
                                            styles.chipText,
                                            activeFilter ===
                                            f.name &&
                                            styles.chipTextActive,
                                        ]}
                                    >
                                        {f.name}
                                    </Text>
                                </View>
                            </Pressable>
                        );
                    })}
                </ScrollView>

                <View style={styles.catGrid}>
                    {CATEGORIES.map((c) => {
                        const Icon = c.icon;

                        return (
                            <Pressable
                                key={c.name}
                                style={styles.catCard}
                            >
                                <View
                                    style={
                                        styles.catIconWrap
                                    }
                                >
                                    <Icon
                                        size={28}
                                        color="#ff6b00"
                                        strokeWidth={2}
                                    />
                                </View>

                                <Text style={styles.catName}>
                                    {c.name}
                                </Text>

                                <Text
                                    style={styles.catCount}
                                >
                                    {c.count} places
                                </Text>
                            </Pressable>
                        );
                    })}
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>
                        TRENDING NEAR YOU
                    </Text>
                </View>

                <View style={styles.trendingList}>
                    {TRENDING.map((r) => {
                        const Icon = r.icon;

                        return (
                            <Pressable
                                key={r.name}
                                style={styles.trendRow}
                            >
                                <View
                                    style={styles.trendIcon}
                                >
                                    <Icon
                                        size={22}
                                        color="#ff6b00"
                                    />
                                </View>

                                <View
                                    style={styles.trendInfo}
                                >
                                    <Text
                                        style={styles.trendName}
                                    >
                                        {r.name}
                                    </Text>

                                    <View
                                        style={styles.subRow}
                                    >
                                        <MapPin
                                            size={11}
                                            color="#666"
                                        />

                                        <Text
                                            style={styles.trendSub}
                                        >
                                            {r.sub}
                                        </Text>
                                    </View>
                                </View>

                                <View style={styles.tagWrap}>
                                    <Text
                                        style={styles.trendTag}
                                    >
                                        {r.tag}
                                    </Text>
                                </View>
                            </Pressable>
                        );
                    })}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default SearchScreen;

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: "#0f0f0f",
    },

    content: {
        paddingBottom: 40,
    },

    header: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 16,
    },

    heading: {
        color: "#fff",
        fontSize: 30,
        fontWeight: "900",
        marginBottom: 18,
        letterSpacing: -0.8,
    },

    searchBox: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        backgroundColor: "#1a1a1a",
        borderRadius: 18,
        paddingHorizontal: 16,
        height: 56,
        borderWidth: 1,
        borderColor: "#262626",
    },

    input: {
        flex: 1,
        color: "#fff",
        fontSize: 14,
    },

    filterRow: {
        paddingHorizontal: 16,
        gap: 10,
        paddingBottom: 24,
    },

    chip: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 999,
        backgroundColor: "#171717",
        borderWidth: 1,
        borderColor: "#262626",
    },

    chipActive: {
        backgroundColor: "#1f0d00",
        borderColor: "#ff6b00",
    },

    chipInner: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },

    chipText: {
        color: "#888",
        fontSize: 13,
        fontWeight: "600",
    },

    chipTextActive: {
        color: "#ff6b00",
    },

    catGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        rowGap: 14,
    },

    catCard: {
        width: "48%",
        backgroundColor: "#171717",
        borderRadius: 22,
        padding: 18,
        borderWidth: 1,
        borderColor: "#262626",
    },

    catIconWrap: {
        width: 54,
        height: 54,
        borderRadius: 18,
        backgroundColor: "#1f0d00",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 14,
    },

    catName: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "700",
        marginBottom: 4,
    },

    catCount: {
        color: "#666",
        fontSize: 12,
    },

    sectionHeader: {
        paddingHorizontal: 20,
        marginTop: 28,
        marginBottom: 14,
    },

    sectionTitle: {
        color: "#555",
        fontSize: 11,
        fontWeight: "700",
        letterSpacing: 1.2,
    },

    trendingList: {
        paddingHorizontal: 16,
        gap: 12,
    },

    trendRow: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#171717",
        borderRadius: 20,
        padding: 14,
        borderWidth: 1,
        borderColor: "#262626",
    },

    trendIcon: {
        width: 54,
        height: 54,
        borderRadius: 16,
        backgroundColor: "#1f0d00",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 14,
    },

    trendInfo: {
        flex: 1,
    },

    trendName: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "700",
        marginBottom: 6,
    },

    subRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },

    trendSub: {
        color: "#666",
        fontSize: 12,
    },

    tagWrap: {
        backgroundColor: "#1f0d00",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 999,
    },

    trendTag: {
        color: "#ff6b00",
        fontSize: 11,
        fontWeight: "700",
    },
});