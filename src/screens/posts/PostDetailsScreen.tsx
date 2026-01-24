import { useEffect, useState } from "react";
import {
    View,
    ActivityIndicator,
    TouchableOpacity,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { api } from "../../api/client";
import { PostsStackParamList } from "../../navigation/PostsStack";
import { AppText } from "../../components/AppText";
import { Card } from "../../components/Card";
import { spacing, colors } from "../../theme";
import { useAuth } from "../../auth/AuthContext";

type Props = NativeStackScreenProps<PostsStackParamList, "PostDetails">;

type Post = {
    _id: string;
    title: string;
    content: string;
    author: string;
};

export function PostDetailsScreen({ route, navigation }: Props) {
    const { postId } = route.params;

    const { token, userType } = useAuth();
    const canEdit = Boolean(token) && userType === "teacher";

    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchPost();
    }, []);

    async function fetchPost() {
        setLoading(true);
        try {
            const res = await api.get(`/posts/${postId}`);
            setPost(res.data);
        } finally {
            setLoading(false);
        }
    }

    if (loading || !post) {
        return (
            <View
                style={{
                    flex: 1,
                    backgroundColor: colors.background,
                    justifyContent: "center",
                }}
            >
                <ActivityIndicator color={colors.surface} />
            </View>
        );
    }

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: colors.background,
                padding: spacing.lg,
            }}
        >
            <Card>
                <AppText variant="title" style={{ marginBottom: spacing.sm }}>
                    {post.title}
                </AppText>

                <AppText
                    variant="meta"
                    color={colors.text.secondary}
                    style={{ marginBottom: spacing.md }}
                >
                    Author: {post.author}
                </AppText>

                <AppText variant="body" style={{ marginBottom: spacing.lg }}>
                    {post.content}
                </AppText>

                {canEdit && (
                    <TouchableOpacity
                        onPress={() =>
                            navigation.navigate("EditPost", {
                                postId: post._id,
                                title: post.title,
                                content: post.content,
                            })
                        }
                        style={{
                            backgroundColor: colors.accent,
                            borderRadius: 8,
                            paddingVertical: spacing.sm,
                            alignItems: "center",
                        }}
                    >
                        <AppText color={colors.text.inverted}>Edit</AppText>
                    </TouchableOpacity>
                )}
            </Card>
        </View>
    );
}