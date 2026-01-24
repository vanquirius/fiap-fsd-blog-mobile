import { useState } from "react";
import {
    View,
    TextInput,
    TouchableOpacity,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { api } from "../../api/client";
import { AppText } from "../../components/AppText";
import { Card } from "../../components/Card";
import { spacing, colors } from "../../theme";
import { useAuth } from "../../auth/AuthContext";
import { PostsStackParamList } from "../../navigation/PostsStack";

type Props = NativeStackScreenProps<
    PostsStackParamList,
    "Login"
>;

export function LoginScreen({ navigation }: Props) {
    const { login } = useAuth();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleLogin() {
        try {
            setLoading(true);
            setError(null);

            const res = await api.post("/auth/login", {
                username,
                password,
            });

            const { token, username: returnedUsername, type } = res.data;

            await login(token, returnedUsername, type);
            navigation.goBack();
        } catch (e: any) {
            setError(
                e?.response?.data?.message ??
                e?.message ??
                "Login failed"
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
            <ScrollView
                contentContainerStyle={{
                    padding: spacing.lg,
                    paddingTop: spacing.xl, // ✅ top-anchored with breathing room
                }}
                keyboardShouldPersistTaps="handled"
            >
                <Card>
                    <AppText
                        variant="title"
                        style={{ marginBottom: spacing.md }}
                    >
                        Login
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
                        placeholder="Username"
                        placeholderTextColor={colors.text.secondary}
                        value={username}
                        onChangeText={setUsername}
                        autoCapitalize="none"
                        style={{
                            backgroundColor: colors.surface,
                            borderRadius: 10,
                            padding: spacing.sm,
                            marginBottom: spacing.sm,
                            color: colors.text.primary,
                        }}
                    />

                    <TextInput
                        placeholder="Password"
                        placeholderTextColor={colors.text.secondary}
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        style={{
                            backgroundColor: colors.surface,
                            borderRadius: 10,
                            padding: spacing.sm,
                            marginBottom: spacing.md,
                            color: colors.text.primary,
                        }}
                    />

                    <TouchableOpacity
                        onPress={handleLogin}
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
                                Login
                            </AppText>
                        )}
                    </TouchableOpacity>
                </Card>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}