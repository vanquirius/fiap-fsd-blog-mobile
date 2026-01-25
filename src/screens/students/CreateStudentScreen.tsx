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
    "CreateStudent"
>;

export function CreateStudentScreen({ navigation }: Props) {
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleCreateStudent() {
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
                type: "student",
            });

            Alert.alert("Success", "Student created successfully");
            navigation.goBack();
        } catch (e) {
            Alert.alert("Error", "Failed to create student");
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
                    marginBottom: spacing.lg,
                }}
                placeholderTextColor="#666666"
            />

            <TouchableOpacity
                onPress={handleCreateStudent}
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
                    Create Student
                </AppText>
            </TouchableOpacity>
        </View>
    );
}