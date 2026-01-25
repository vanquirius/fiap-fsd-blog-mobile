import { useCallback, useState } from "react";
import {
    View,
    FlatList,
    ActivityIndicator,
    TouchableOpacity,
    Alert,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useFocusEffect } from "@react-navigation/native";

import { api } from "../../api/client";
import { AppText } from "../../components/AppText";
import { Card } from "../../components/Card";
import { spacing, colors } from "../../theme";
import { PostsStackParamList } from "../../navigation/PostsStack";

type Props = NativeStackScreenProps<
    PostsStackParamList,
    "TeachersList"
>;

type Teacher = {
    _id: string;
    username: string;
    name: string;
    type: string;
};

export function TeachersListScreen({ navigation }: Props) {
    const [teachers, setTeachers] = useState<Teacher[]>([]);
    const [loading, setLoading] = useState(false);

    useFocusEffect(
        useCallback(() => {
            let isActive = true;

            async function loadTeachers() {
                setLoading(true);
                try {
                    const res = await api.get("/teachers");
                    if (isActive) {
                        setTeachers(res.data);
                    }
                } catch (e) {
                    if (isActive) {
                        Alert.alert("Error", "Failed to load teachers");
                        setTeachers([]);
                    }
                } finally {
                    if (isActive) {
                        setLoading(false);
                    }
                }
            }

            loadTeachers();

            return () => {
                isActive = false;
            };
        }, [])
    );

    return (
        <View style={{ flex: 1, backgroundColor: colors.background }}>
            {/* Create Teacher */}
            <View style={{ padding: spacing.lg, paddingBottom: spacing.sm }}>
                <TouchableOpacity
                    onPress={() => navigation.navigate("CreateTeacher")}
                    style={{
                        backgroundColor: colors.accent,
                        borderRadius: 10,
                        paddingVertical: spacing.sm,
                        alignItems: "center",
                    }}
                >
                    <AppText color={colors.text.inverted}>
                        Create Teacher
                    </AppText>
                </TouchableOpacity>
            </View>

            {loading && teachers.length === 0 ? (
                <View style={{ flex: 1, justifyContent: "center" }}>
                    <ActivityIndicator color={colors.surface} />
                </View>
            ) : (
                <FlatList
                    data={teachers}
                    keyExtractor={(item) => item._id}
                    contentContainerStyle={{
                        padding: spacing.lg,
                        paddingTop: spacing.sm,
                    }}
                    renderItem={({ item }) => (
                        <Card>
                            <AppText
                                variant="title"
                                style={{ marginBottom: spacing.xs }}
                            >
                                {item.name}
                            </AppText>

                            <AppText
                                variant="meta"
                                color={colors.text.secondary}
                                style={{ marginBottom: spacing.xs }}
                            >
                                Username: {item.username}
                            </AppText>

                            <AppText
                                variant="meta"
                                color={colors.text.secondary}
                                style={{ marginBottom: spacing.md }}
                            >
                                Type: {item.type}
                            </AppText>

                            {/* Edit Teacher */}
                            <TouchableOpacity
                                onPress={() =>
                                    navigation.navigate("EditTeacher", {
                                        teacherId: item._id,
                                        currentName: item.name,
                                    })
                                }
                                style={{
                                    backgroundColor: "#2ecc71",
                                    borderRadius: 8,
                                    paddingVertical: spacing.xs,
                                    alignItems: "center",
                                }}
                            >
                                <AppText color={colors.text.inverted}>
                                    Edit
                                </AppText>
                            </TouchableOpacity>
                        </Card>
                    )}
                />
            )}
        </View>
    );
}