import { useState } from "react";
import {
    View,
    TouchableOpacity,
    Alert,
    TextInput,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { api } from "../../api/client";
import { AppText } from "../../components/AppText";
import { spacing, colors } from "../../theme";
import { PostsStackParamList } from "../../navigation/PostsStack";

type Props = NativeStackScreenProps<
    PostsStackParamList,
    "CreateTeacher"
>;

export function CreateTeacherScreen({ navigation }: Props) {
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleCreateTeacher() {
        if (!name || !username || !password) {
            Alert.alert("All fields are required");
            return;
        }

        setLoading(true);
        try {
            await api.post("/auth/register", {
                name,
                username,
                password,
                type: "teacher",
            });

            Alert.alert("Success", "Teacher created successfully");
            navigation.goBack();
        } catch (e) {
            Alert.alert("Error", "Failed to create teacher");
        } finally {
            setLoading(false);
        }
    }

    return (
        <View
            style={{
                flex: 1,
                padding: spacing.lg,
                backgroundColor: colors.background,
            }}
        >
            <TextInput
                placeholder="Name"
                value={name}
                onChangeText={setName}
                style={{
                    backgroundColor: "#ffffff",
                    borderWidth: 1,
                    borderColor: colors.border,
                    borderRadius: 8,
                    padding: spacing.sm,
                    color: "#000000",
                    marginBottom: spacing.sm,
                }}
                placeholderTextColor="#666666"

            />

            <TextInput
                placeholder="Username"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                style={{
                    backgroundColor: "#ffffff",
                    borderWidth: 1,
                    borderColor: colors.border,
                    borderRadius: 8,
                    padding: spacing.sm,
                    color: "#000000",
                    marginBottom: spacing.sm,
                }}
                placeholderTextColor="#666666"
            />

            <TextInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                style={{
                    backgroundColor: "#ffffff",
                    borderWidth: 1,
                    borderColor: colors.border,
                    borderRadius: 8,
                    padding: spacing.sm,
                    color: "#000000",
                    marginBottom: spacing.sm,
                }}
                placeholderTextColor="#666666"
            />

            <TouchableOpacity
                onPress={handleCreateTeacher}
                disabled={loading}
                style={{
                    backgroundColor: colors.accent,
                    borderRadius: 10,
                    paddingVertical: spacing.sm,
                    alignItems: "center",
                    opacity: loading ? 0.7 : 1,
                }}
            >
                <AppText color={colors.text.inverted}>
                    Create Teacher
                </AppText>
            </TouchableOpacity>
        </View>
    );
}