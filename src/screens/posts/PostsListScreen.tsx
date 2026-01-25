import { useCallback, useMemo, useState } from "react";
import {
    FlatList,
    TouchableOpacity,
    ActivityIndicator,
    View,
    Platform,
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

type Props = NativeStackScreenProps<PostsStackParamList, "PostsList">;

type Post = {
    _id: string;
    title: string;
    content: string;
    author: string;
};

export function PostsListScreen({ navigation }: Props) {
    const { token, userType, loading: authLoading } = useAuth();
    const canEdit = Boolean(token) && userType === "teacher";

    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");

    useFocusEffect(
        useCallback(() => {
            loadPosts();
        }, [])
    );

    async function loadPosts() {
        setLoading(true);
        try {
            const res = await api.get("/posts");
            setPosts(res.data);
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(postId: string) {
        const confirmed =
            Platform.OS === "web"
                ? window.confirm("Delete this post?")
                : true;

        if (!confirmed) return;

        await api.delete(`/posts/${postId}`);
        setPosts((prev) => prev.filter((p) => p._id !== postId));
    }

    const filteredPosts = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return posts;

        return posts.filter(
            (p) =>
                p.title.toLowerCase().includes(q) ||
                p.content.toLowerCase().includes(q)
        );
    }, [posts, search]);

    return (
        <View style={{ flex: 1, backgroundColor: colors.background }}>
            {authLoading ? (
                <View style={{ flex: 1, justifyContent: "center" }}>
                    <ActivityIndicator color={colors.surface} />
                </View>
            ) : (
                <>
                    {/* TOP BUTTONS */}
                    {canEdit && (
                        <View
                            style={{
                                padding: spacing.lg,
                                paddingBottom: spacing.sm,
                            }}
                        >
                            <TouchableOpacity
                                onPress={() =>
                                    navigation.navigate("CreatePost")
                                }
                                style={{
                                    backgroundColor: colors.accent,
                                    borderRadius: 10,
                                    paddingVertical: spacing.sm,
                                    alignItems: "center",
                                    marginBottom: spacing.sm,
                                }}
                            >
                                <AppText color={colors.text.inverted}>
                                    Create Post
                                </AppText>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={() =>
                                    navigation.navigate("TeachersList")
                                }
                                style={{
                                    backgroundColor: "#34495e",
                                    borderRadius: 10,
                                    paddingVertical: spacing.sm,
                                    alignItems: "center",
                                    marginBottom: spacing.sm,
                                }}
                            >
                                <AppText color={colors.text.inverted}>
                                    Teacher Management
                                </AppText>
                            </TouchableOpacity>

                            {/* ✅ RESTORED */}
                            <TouchableOpacity
                                onPress={() =>
                                    navigation.navigate("StudentsList")
                                }
                                style={{
                                    backgroundColor: "#2c3e50",
                                    borderRadius: 10,
                                    paddingVertical: spacing.sm,
                                    alignItems: "center",
                                }}
                            >
                                <AppText color={colors.text.inverted}>
                                    Student Management
                                </AppText>
                            </TouchableOpacity>
                        </View>
                    )}

                    {/* SEARCH BAR */}
                    <View
                        style={{
                            paddingHorizontal: spacing.lg,
                            paddingBottom: spacing.sm,
                        }}
                    >
                        <TextInput
                            value={search}
                            onChangeText={setSearch}
                            placeholder="Search posts..."
                            placeholderTextColor={colors.text.secondary}
                            style={{
                                backgroundColor: "#fff",
                                borderRadius: 10,
                                paddingHorizontal: spacing.md,
                                paddingVertical: spacing.sm,
                                borderWidth: 1,
                                borderColor: colors.border,
                                color: colors.text.primary,
                            }}
                        />
                    </View>

                    {loading && posts.length === 0 ? (
                        <ActivityIndicator />
                    ) : (
                        <FlatList
                            data={filteredPosts}
                            keyExtractor={(item) => item._id}
                            contentContainerStyle={{
                                padding: spacing.lg,
                            }}
                            renderItem={({ item }) => (
                                <Card>
                                    <TouchableOpacity
                                        onPress={() =>
                                            navigation.navigate(
                                                "PostDetails",
                                                {
                                                    postId: item._id,
                                                }
                                            )
                                        }
                                    >
                                        <AppText variant="title">
                                            {item.title}
                                        </AppText>

                                        <AppText
                                            variant="meta"
                                            color={
                                                colors.text.secondary
                                            }
                                        >
                                            Author: {item.author}
                                        </AppText>

                                        <AppText numberOfLines={3}>
                                            {item.content}
                                        </AppText>
                                    </TouchableOpacity>

                                    {canEdit && (
                                        <View
                                            style={{
                                                flexDirection: "row",
                                                gap: spacing.sm,
                                                marginTop: spacing.md,
                                            }}
                                        >
                                            <TouchableOpacity
                                                onPress={() =>
                                                    navigation.navigate(
                                                        "EditPost",
                                                        {
                                                            postId:
                                                            item._id,
                                                            title:
                                                            item.title,
                                                            content:
                                                            item.content,
                                                        }
                                                    )
                                                }
                                                style={{
                                                    flex: 1,
                                                    backgroundColor:
                                                        "#2ecc71",
                                                    borderRadius: 8,
                                                    paddingVertical:
                                                    spacing.xs,
                                                    alignItems: "center",
                                                }}
                                            >
                                                <AppText
                                                    color={
                                                        colors.text
                                                            .inverted
                                                    }
                                                >
                                                    Edit
                                                </AppText>
                                            </TouchableOpacity>

                                            <TouchableOpacity
                                                onPress={() =>
                                                    handleDelete(
                                                        item._id
                                                    )
                                                }
                                                style={{
                                                    flex: 1,
                                                    backgroundColor:
                                                    colors.danger,
                                                    borderRadius: 8,
                                                    paddingVertical:
                                                    spacing.xs,
                                                    alignItems: "center",
                                                }}
                                            >
                                                <AppText
                                                    color={
                                                        colors.text
                                                            .inverted
                                                    }
                                                >
                                                    Delete
                                                </AppText>
                                            </TouchableOpacity>
                                        </View>
                                    )}
                                </Card>
                            )}
                        />
                    )}
                </>
            )}
        </View>
    );
}