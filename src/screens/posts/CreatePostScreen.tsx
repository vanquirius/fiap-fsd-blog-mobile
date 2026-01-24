import { useState } from "react";
import {
    View,
    TextInput,
    TouchableOpacity,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    TouchableWithoutFeedback,
    Keyboard,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { api } from "../../api/client";
import { PostsStackParamList } from "../../navigation/PostsStack";
import { AppText } from "../../components/AppText";
import { Card } from "../../components/Card";
import { spacing, colors } from "../../theme";
import { useAuth } from "../../auth/AuthContext";

type Props = NativeStackScreenProps<
    PostsStackParamList,
    "CreatePost"
>;

export function CreatePostScreen({ navigation }: Props) {
    const { username } = useAuth(); // ✅ we already have it

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleCreatePost() {
        if (!title.trim() || !content.trim()) {
            setError("Title and content are required.");
            return;
        }

        if (!username) {
            setError("You must be logged in to create a post.");
            return;
        }

        try {
            setLoading(true);
            setError(null);

            await api.post("/posts", {
                title,
                content,
                author: username, // 🔥 THIS IS THE FIX
            });

            navigation.goBack();
        } catch (e: any) {
            setError(
                e?.response?.data?.message ??
                e?.message ??
                "Failed to create post"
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
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <ScrollView
                    contentContainerStyle={{
                        padding: spacing.lg,
                    }}
                    keyboardShouldPersistTaps="handled"
                >
                    <Card>
                        <AppText
                            variant="title"
                            style={{ marginBottom: spacing.md }}
                        >
                            Create Post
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
                            placeholder="Title"
                            placeholderTextColor={colors.text.secondary}
                            value={title}
                            onChangeText={setTitle}
                            style={{
                                backgroundColor: colors.surface,
                                borderRadius: 8,
                                padding: spacing.sm,
                                marginBottom: spacing.sm,
                                color: colors.text.primary,
                            }}
                        />

                        <TextInput
                            placeholder="Content"
                            placeholderTextColor={colors.text.secondary}
                            value={content}
                            onChangeText={setContent}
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
                            onPress={handleCreatePost}
                            disabled={loading}
                            style={{
                                backgroundColor: colors.primary,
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
                                    Create Post
                                </AppText>
                            )}
                        </TouchableOpacity>
                    </Card>
                </ScrollView>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    );
}