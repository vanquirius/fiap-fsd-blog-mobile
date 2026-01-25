import { useEffect, useMemo, useState } from "react";
import {
    View,
    ActivityIndicator,
    TouchableOpacity,
    Platform,
    TextInput,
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

type Comment = {
    _id?: string;
    id?: string;
    username?: string;
    text?: string;
};

export function PostDetailsScreen({ route, navigation }: Props) {
    const { postId } = route.params;

    const { token, userType, username, loading: authLoading } = useAuth();
    const canEdit = Boolean(token) && userType === "teacher";

    const [post, setPost] = useState<Post | null>(null);
    const [loadingPost, setLoadingPost] = useState(false);

    const [comments, setComments] = useState<Comment[]>([]);
    const [loadingComments, setLoadingComments] = useState(false);

    const [commentText, setCommentText] = useState("");
    const [submittingComment, setSubmittingComment] = useState(false);

    const commentUsername = useMemo(() => {
        return username ?? "anonymous";
    }, [username]);

    useEffect(() => {
        fetchPost();
        fetchComments();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    async function fetchPost() {
        setLoadingPost(true);
        try {
            const res = await api.get(`/posts/${postId}`);
            setPost(res.data);
        } finally {
            setLoadingPost(false);
        }
    }

    async function fetchComments() {
        setLoadingComments(true);
        try {
            const res = await api.get(`/posts/${postId}/comments`);
            setComments(Array.isArray(res.data) ? res.data : []);
        } finally {
            setLoadingComments(false);
        }
    }

    async function handleDelete() {
        const confirmed =
            Platform.OS === "web"
                ? window.confirm("Are you sure you want to delete this post?")
                : true;

        if (!confirmed) return;

        await api.delete(`/posts/${postId}`);
        navigation.goBack();
    }

    async function handleSubmitComment() {
        const text = commentText.trim();
        if (!text) return;

        setSubmittingComment(true);
        try {
            await api.post(`/posts/${postId}/comments`, {
                text,
                username: commentUsername,
            });

            setCommentText("");
            await fetchComments();
        } finally {
            setSubmittingComment(false);
        }
    }

    if (authLoading || loadingPost || !post) {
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
            {/* POST */}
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
                    <View style={{ flexDirection: "row", gap: spacing.sm }}>
                        <TouchableOpacity
                            onPress={() =>
                                navigation.navigate("EditPost", {
                                    postId: post._id,
                                    title: post.title,
                                    content: post.content,
                                })
                            }
                            style={{
                                flex: 1,
                                backgroundColor: "#2ecc71",
                                borderRadius: 8,
                                paddingVertical: spacing.sm,
                                alignItems: "center",
                            }}
                        >
                            <AppText color={colors.text.inverted}>Edit</AppText>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={handleDelete}
                            style={{
                                flex: 1,
                                backgroundColor: colors.danger,
                                borderRadius: 8,
                                paddingVertical: spacing.sm,
                                alignItems: "center",
                            }}
                        >
                            <AppText color={colors.text.inverted}>Delete</AppText>
                        </TouchableOpacity>
                    </View>
                )}
            </Card>

            {/* COMMENTS */}
            <Card>
                <AppText variant="subtitle" style={{ marginBottom: spacing.sm }}>
                    Comments
                </AppText>

                {/* Add Comment */}
                <View style={{ marginBottom: spacing.lg }}>
                    <TextInput
                        value={commentText}
                        onChangeText={setCommentText}
                        placeholder="Write a comment..."
                        placeholderTextColor={colors.text.secondary}
                        multiline
                        style={{
                            backgroundColor: "#FFFFFF",
                            borderColor: colors.border,
                            borderWidth: 1,
                            borderRadius: 10,
                            paddingHorizontal: spacing.md,
                            paddingVertical: spacing.sm,
                            minHeight: 90,
                            textAlignVertical: "top",
                            marginBottom: spacing.sm,
                            color: colors.text.primary,
                        }}
                    />

                    <TouchableOpacity
                        onPress={handleSubmitComment}
                        disabled={submittingComment || !commentText.trim()}
                        style={{
                            backgroundColor: colors.accent,
                            borderRadius: 10,
                            paddingVertical: spacing.sm,
                            alignItems: "center",
                            opacity:
                                submittingComment || !commentText.trim()
                                    ? 0.7
                                    : 1,
                        }}
                    >
                        <AppText color={colors.text.inverted}>
                            {submittingComment ? "Posting..." : "Post Comment"}
                        </AppText>
                    </TouchableOpacity>
                </View>

                {/* Comments List */}
                {loadingComments ? (
                    <ActivityIndicator color={colors.surface} />
                ) : comments.length === 0 ? (
                    <AppText variant="meta" color={colors.text.secondary}>
                        No comments yet.
                    </AppText>
                ) : (
                    comments.map((c, idx) => (
                        <View
                            key={c._id ?? c.id ?? idx}
                            style={{
                                borderTopWidth: idx === 0 ? 0 : 1,
                                borderTopColor: colors.border,
                                paddingTop: idx === 0 ? 0 : spacing.md,
                                marginTop: idx === 0 ? 0 : spacing.md,
                            }}
                        >
                            <AppText
                                variant="meta"
                                color={colors.text.secondary}
                                style={{ marginBottom: spacing.xs }}
                            >
                                {c.username ?? "anonymous"}
                            </AppText>
                            <AppText variant="body">{c.text}</AppText>
                        </View>
                    ))
                )}
            </Card>
        </View>
    );
}