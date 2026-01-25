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
    "StudentsList"
>;

type Student = {
    _id: string;
    username: string;
    name: string;
    type: string;
};

export function StudentsListScreen({ navigation }: Props) {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(false);

    useFocusEffect(
        useCallback(() => {
            let isActive = true;

            async function loadStudents() {
                setLoading(true);
                try {
                    const res = await api.get("/students");
                    if (isActive) {
                        setStudents(res.data);
                    }
                } catch (e) {
                    if (isActive) {
                        Alert.alert("Error", "Failed to load students");
                        setStudents([]);
                    }
                } finally {
                    if (isActive) {
                        setLoading(false);
                    }
                }
            }

            loadStudents();

            return () => {
                isActive = false;
            };
        }, [])
    );

    return (
        <View style={{ flex: 1, backgroundColor: colors.background }}>
            {/* Create Student */}
            <View style={{ padding: spacing.lg, paddingBottom: spacing.sm }}>
                <TouchableOpacity
                    onPress={() => navigation.navigate("CreateStudent")}
                    style={{
                        backgroundColor: colors.accent,
                        borderRadius: 10,
                        paddingVertical: spacing.sm,
                        alignItems: "center",
                    }}
                >
                    <AppText color={colors.text.inverted}>
                        Create Student
                    </AppText>
                </TouchableOpacity>
            </View>

            {loading && students.length === 0 ? (
                <View style={{ flex: 1, justifyContent: "center" }}>
                    <ActivityIndicator color={colors.surface} />
                </View>
            ) : (
                <FlatList
                    data={students}
                    keyExtractor={(item) => item._id}
                    contentContainerStyle={{
                        padding: spacing.lg,
                        paddingTop: spacing.sm,
                    }}
                    renderItem={({ item }) => (
                        <Card>
                            <AppText variant="title" style={{ marginBottom: spacing.xs }}>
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

                            {/* Edit Student */}
                            <TouchableOpacity
                                onPress={() =>
                                    navigation.navigate("EditStudent", {
                                        studentId: item._id,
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