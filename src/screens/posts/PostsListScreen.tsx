import { useCallback, useState } from "react";
import {
    FlatList,
    TouchableOpacity,
    ActivityIndicator,
    View,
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
    const { token, userType } = useAuth();
    const canEdit = Boolean(token) && userType === "teacher";

    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(false);

    useFocusEffect(
        useCallback(() => {
            fetchAllPosts();
        }, [])
    );

    async function fetchAllPosts() {
        setLoading(true);
        try {
            const res = await api.get("/posts");
            setPosts(res.data);
        } finally {
            setLoading(false);
        }
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.background }}>
            {/* Create Post Button (teacher only) */}
            {canEdit && (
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
                        <AppText color={colors.text.inverted}>Create Post</AppText>
                    </TouchableOpacity>
                </View>
            )}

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
                    renderItem={({ item }) => (
                        <Card>
                            {/* Tap the card to open details */}
                            <TouchableOpacity
                                activeOpacity={0.85}
                                onPress={() =>
                                    navigation.navigate("PostDetails", { postId: item._id })
                                }
                            >
                                <AppText variant="title" style={{ marginBottom: spacing.xs }}>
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
                                    style={{ marginBottom: spacing.md }}
                                >
                                    {item.content}
                                </AppText>
                            </TouchableOpacity>

                            {/* Edit button inside the post card (teacher only) */}
                            {canEdit && (
                                <TouchableOpacity
                                    onPress={() =>
                                        navigation.navigate("EditPost", {
                                            postId: item._id,
                                            title: item.title,
                                            content: item.content,
                                        })
                                    }
                                    style={{
                                        backgroundColor: colors.accent,
                                        borderRadius: 8,
                                        paddingVertical: spacing.xs,
                                        alignItems: "center",
                                    }}
                                >
                                    <AppText color={colors.text.inverted}>Edit</AppText>
                                </TouchableOpacity>
                            )}
                        </Card>
                    )}
                />
            )}
        </View>
    );
}