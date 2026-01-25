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
    "EditTeacher"
>;

export function EditTeacherScreen({ route, navigation }: Props) {
    const { teacherId, currentName } = route.params;

    const [name, setName] = useState(currentName);
    const [loading, setLoading] = useState(false);

    async function handleSave() {
        if (!name.trim()) {
            Alert.alert("Name cannot be empty");
            return;
        }

        setLoading(true);
        try {
            await api.put(`/teachers/${teacherId}`, {
                name,
            });

            Alert.alert("Success", "Teacher name updated");
            navigation.goBack();
        } catch (e) {
            Alert.alert("Error", "Failed to update teacher");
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
                value={name}
                onChangeText={setName}
                placeholder="Teacher name"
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
                onPress={handleSave}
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
                    Save Changes
                </AppText>
            </TouchableOpacity>
        </View>
    );
}