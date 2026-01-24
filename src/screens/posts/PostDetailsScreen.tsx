import { useEffect, useState } from "react";
import {
    ScrollView,
    ActivityIndicator,
    View,
    TextInput,
    TouchableOpacity,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { api } from "../../api/client";
import { PostsStackParamList } from "../../navigation/PostsStack";
import { AppText } from "../../components/AppText";
import { Card } from "../../components/Card";
import { spacing, colors } from "../../theme";

type Props = NativeStackScreenProps<
    PostsStackParamList,
    "PostDetails"
>;

type Comment = {
    author: string;
    text: string;
};

type Post = {
    title?: string;
    content?: string;
    author?: string;
    comments?: Comment[];
};

export function PostDetailsScreen({ route }: Props) {
    const { postId } = route.params;

    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);

    const [username, setUsername] = useState("");
    const [commentText, setCommentText] = useState("");
    const [submitting, setSubmitting] = useState(false);

    async function loadPost() {
        try {
            setLoading(true);
            const res = await api.get(`/posts/${postId}`);
            setPost(res.data);
        } finally {
            setLoading(false);
        }
    }

    async function handleSubmitComment() {
        if (!username.trim() || !commentText.trim()) {
            return;
        }

        try {
            setSubmitting(true);

            await api.post(`/posts/${postId}/comments`, {
                username,
                text: commentText,
            });

            setUsername("");
            setCommentText("");

            // Reload post to refresh comments
            await loadPost();
        } finally {
            setSubmitting(false);
        }
    }

    useEffect(() => {
        loadPost();
    }, [postId]);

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
            }}
        >
            <ScrollView
                style={{ flex: 1 }}
                contentContainerStyle={{
                    padding: spacing.lg,
                    flexGrow: 1,
                }}
            >
                {/* Post */}
                <Card>
                    <AppText
                        variant="title"
                        style={{ marginBottom: spacing.sm }}
                    >
                        {post.title}
                    </AppText>

                    <AppText
                        variant="meta"
                        color={colors.text.secondary}
                        style={{ marginBottom: spacing.md }}
                    >
                        Author: {post.author}
                    </AppText>

                    <AppText variant="body">
                        {post.content}
                    </AppText>
                </Card>

                {/* Comments */}
                <Card>
                    <AppText
                        variant="title"
                        style={{ marginBottom: spacing.sm }}
                    >
                        Comments
                    </AppText>

                    {post.comments && post.comments.length > 0 ? (
                        post.comments.map((comment, index) => (
                            <View
                                key={index}
                                style={{ marginBottom: spacing.md }}
                            >
                                <AppText
                                    variant="meta"
                                    color={colors.text.secondary}
                                >
                                    {comment.author}
                                </AppText>

                                <AppText variant="body">
                                    {comment.text}
                                </AppText>
                            </View>
                        ))
                    ) : (
                        <AppText
                            variant="meta"
                            color={colors.text.secondary}
                        >
                            No comments yet.
                        </AppText>
                    )}

                    {/* Add Comment */}
                    <View style={{ marginTop: spacing.lg }}>
                        <TextInput
                            placeholder="Your name"
                            placeholderTextColor={colors.text.secondary}
                            value={username}
                            onChangeText={setUsername}
                            style={{
                                backgroundColor: colors.surface,
                                borderRadius: 8,
                                padding: spacing.sm,
                                marginBottom: spacing.sm,
                                color: colors.text.primary,
                            }}
                        />

                        <TextInput
                            placeholder="Write a comment..."
                            placeholderTextColor={colors.text.secondary}
                            value={commentText}
                            onChangeText={setCommentText}
                            multiline
                            style={{
                                backgroundColor: colors.surface,
                                borderRadius: 8,
                                padding: spacing.sm,
                                minHeight: 80,
                                color: colors.text.primary,
                                marginBottom: spacing.sm,
                            }}
                        />

                        <TouchableOpacity
                            onPress={handleSubmitComment}
                            disabled={submitting}
                            style={{
                                backgroundColor: colors.primary,
                                borderRadius: 8,
                                paddingVertical: spacing.sm,
                                alignItems: "center",
                                opacity: submitting ? 0.7 : 1,
                            }}
                        >
                            <AppText color={colors.text.inverted}>
                                Post Comment
                            </AppText>
                        </TouchableOpacity>
                    </View>
                </Card>
            </ScrollView>
        </View>
    );
}