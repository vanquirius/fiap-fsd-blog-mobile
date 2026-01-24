import { useCallback, useRef, useState } from "react";
import {
    FlatList,
    TouchableOpacity,
    ActivityIndicator,
    View,
    TextInput,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useFocusEffect } from "@react-navigation/native";

import { api } from "../../api/client";
import { PostsStackParamList } from "../../navigation/PostsStack";
import { AppText } from "../../components/AppText";
import { Card } from "../../components/Card";
import { spacing, colors } from "../../theme";
import { useAuth } from "../../auth/AuthContext";

type Props = NativeStackScreenProps<
    PostsStackParamList,
    "PostsList"
>;

type Post = {
    _id: string;
    title: string;
    content: string;
    author: string;
};

export function PostsListScreen({ navigation }: Props) {
    const { token } = useAuth();

    const [posts, setPosts] = useState<Post[]>([]);
    const [query, setQuery] = useState("");
    const [loading, setLoading] = useState(false);

    // ✅ React Native timeout = number
    const debounceRef = useRef<number | null>(null);
    const requestIdRef = useRef(0);

    useFocusEffect(
        useCallback(() => {
            fetchAllPosts();

            // cleanup pending debounce on blur
            return () => {
                if (debounceRef.current) {
                    clearTimeout(debounceRef.current);
                }
            };
        }, [])
    );

    function scheduleSearch(text: string) {
        if (debounceRef.current !== null) {
            clearTimeout(debounceRef.current);
        }

        debounceRef.current = setTimeout(() => {
            const trimmed = text.trim();

            if (trimmed === "") {
                fetchAllPosts();
            } else {
                fetchSearchPosts(trimmed);
            }
        }, 350);
    }

    async function fetchAllPosts() {
        const requestId = ++requestIdRef.current;
        setLoading(true);

        try {
            const res = await api.get("/posts");
            if (requestId !== requestIdRef.current) return;
            setPosts(res.data);
        } finally {
            if (requestId === requestIdRef.current) {
                setLoading(false);
            }
        }
    }

    async function fetchSearchPosts(text: string) {
        const requestId = ++requestIdRef.current;
        setLoading(true);

        try {
            const res = await api.get("/posts/search", {
                params: { q: text },
            });
            if (requestId !== requestIdRef.current) return;
            setPosts(res.data);
        } finally {
            if (requestId === requestIdRef.current) {
                setLoading(false);
            }
        }
    }

    function handleChangeText(text: string) {
        setQuery(text);
        scheduleSearch(text);
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.background }}>
            {/* Create Post Button */}
            {token && (
                <View style={{ padding: spacing.lg, paddingBottom: spacing.sm }}>
                    <TouchableOpacity
                        onPress={() => navigation.navigate("CreatePost")}
                        style={{
                            backgroundColor: colors.accent,
                            borderRadius: 10,
                            paddingVertical: spacing.sm,
                            alignItems: "center",
                        }}
                    >
                        <AppText color={colors.text.inverted}>
                            Create Post
                        </AppText>
                    </TouchableOpacity>
                </View>
            )}

            {/* Search Bar */}
            <View
                style={{
                    paddingHorizontal: spacing.lg,
                    paddingTop: spacing.lg,
                    paddingBottom: spacing.sm,
                }}
            >
                <TextInput
                    placeholder="Search posts..."
                    placeholderTextColor={colors.text.secondary}
                    value={query}
                    onChangeText={handleChangeText}
                    autoCorrect={false}
                    autoCapitalize="none"
                    style={{
                        backgroundColor: colors.surface,
                        borderRadius: 12,
                        paddingHorizontal: spacing.md,
                        paddingVertical: spacing.sm,
                        fontSize: 15,
                        color: colors.text.primary,
                    }}
                />
            </View>

            {loading && posts.length === 0 ? (
                <View style={{ flex: 1, justifyContent: "center" }}>
                    <ActivityIndicator color={colors.surface} />
                </View>
            ) : (
                <FlatList
                    data={posts}
                    keyExtractor={(item) => item._id}
                    contentContainerStyle={{
                        padding: spacing.lg,
                        paddingTop: spacing.sm,
                    }}
                    ListEmptyComponent={
                        <AppText
                            variant="meta"
                            color={colors.text.inverted}
                            style={{ textAlign: "center", marginTop: spacing.xl }}
                        >
                            No posts found.
                        </AppText>
                    }
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            activeOpacity={0.85}
                            onPress={() =>
                                navigation.navigate("PostDetails", {
                                    postId: item._id,
                                })
                            }
                        >
                            <Card>
                                <AppText
                                    variant="title"
                                    style={{ marginBottom: spacing.xs }}
                                >
                                    {item.title}
                                </AppText>

                                <AppText
                                    variant="meta"
                                    color={colors.text.secondary}
                                    style={{ marginBottom: spacing.sm }}
                                >
                                    Author: {item.author}
                                </AppText>

                                <AppText
                                    variant="body"
                                    color={colors.text.secondary}
                                    numberOfLines={3}
                                >
                                    {item.content}
                                </AppText>
                            </Card>
                        </TouchableOpacity>
                    )}
                />
            )}
        </View>
    );
}