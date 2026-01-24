import { useState } from "react";
import {
    View,
    TextInput,
    TouchableOpacity,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { api } from "../../api/client";
import { PostsStackParamList } from "../../navigation/PostsStack";
import { AppText } from "../../components/AppText";
import { Card } from "../../components/Card";
import { spacing, colors } from "../../theme";

type Props = NativeStackScreenProps<
    PostsStackParamList,
    "EditPost"
>;

export function EditPostScreen({ route, navigation }: Props) {
    const { postId, title: initialTitle, content: initialContent } =
        route.params;

    const [title, setTitle] = useState(initialTitle);
    const [content, setContent] = useState(initialContent);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSave() {
        if (!title.trim() || !content.trim()) {
            setError("Title and content are required.");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            await api.put(`/posts/${postId}`, {
                title,
                content,
            });

            navigation.goBack();
        } catch (e: any) {
            setError(
                e?.response?.data?.message ??
                e?.message ??
                "Failed to update post"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: colors.background }}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <View style={{ padding: spacing.lg }}>
                <Card>
                    <AppText variant="title" style={{ marginBottom: spacing.md }}>
                        Edit Post
                    </AppText>

                    {error && (
                        <AppText
                            variant="meta"
                            color={colors.danger}
                            style={{ marginBottom: spacing.sm }}
                        >
                            {error}
                        </AppText>
                    )}

                    <TextInput
                        value={title}
                        onChangeText={setTitle}
                        placeholder="Title"
                        placeholderTextColor={colors.text.secondary}
                        style={{
                            backgroundColor: colors.surface,
                            borderRadius: 8,
                            padding: spacing.sm,
                            marginBottom: spacing.sm,
                            color: colors.text.primary,
                        }}
                    />

                    <TextInput
                        value={content}
                        onChangeText={setContent}
                        placeholder="Content"
                        placeholderTextColor={colors.text.secondary}
                        multiline
                        style={{
                            backgroundColor: colors.surface,
                            borderRadius: 8,
                            padding: spacing.sm,
                            minHeight: 160,
                            color: colors.text.primary,
                            marginBottom: spacing.md,
                        }}
                    />

                    <TouchableOpacity
                        onPress={handleSave}
                        disabled={loading}
                        style={{
                            backgroundColor: colors.accent,
                            borderRadius: 8,
                            paddingVertical: spacing.sm,
                            alignItems: "center",
                            opacity: loading ? 0.7 : 1,
                        }}
                    >
                        {loading ? (
                            <ActivityIndicator color={colors.text.inverted} />
                        ) : (
                            <AppText color={colors.text.inverted}>
                                Save Changes
                            </AppText>
                        )}
                    </TouchableOpacity>
                </Card>
            </View>
        </KeyboardAvoidingView>
    );
}