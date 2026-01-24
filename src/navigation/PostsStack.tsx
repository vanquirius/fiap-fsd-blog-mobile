import { createStackNavigator } from "@react-navigation/stack";
import { View, Pressable } from "react-native";

import { PostsListScreen } from "../screens/posts/PostsListScreen";
import { PostDetailsScreen } from "../screens/posts/PostDetailsScreen";
import { LoginScreen } from "../screens/auth/LoginScreen";
import { CreatePostScreen } from "../screens/posts/CreatePostScreen";
import { EditPostScreen } from "../screens/posts/EditPostScreen";

import { colors } from "../theme";
import { AppText } from "../components/AppText";
import { useAuth } from "../auth/AuthContext";

export type PostsStackParamList = {
    PostsList: undefined;
    PostDetails: { postId: string };
    Login: undefined;
    CreatePost: undefined;
    EditPost: {
        postId: string;
        title: string;
        content: string;
    };
};

const Stack = createStackNavigator<PostsStackParamList>();

export function PostsStack() {
    const { token, logout } = useAuth();

    return (
        <Stack.Navigator
            screenOptions={({ navigation }) => ({
                headerStyle: {
                    backgroundColor: colors.surface,
                    elevation: 0,
                    shadowOpacity: 0,
                },
                headerTintColor: colors.primary,
                headerTitleStyle: {
                    fontWeight: "700",
                    fontSize: 18,
                },
                headerRight: () => (
                    <View style={{ marginRight: 12 }}>
                        {token ? (
                            <Pressable
                                onPress={logout}
                                style={({ pressed }) => ({
                                    backgroundColor: colors.danger,
                                    paddingHorizontal: 12,
                                    paddingVertical: 6,
                                    borderRadius: 8,
                                    opacity: pressed ? 0.85 : 1,
                                })}
                            >
                                <AppText color={colors.text.inverted}>
                                    Logout
                                </AppText>
                            </Pressable>
                        ) : (
                            <Pressable
                                onPress={() => navigation.navigate("Login")}
                                style={({ pressed }) => ({
                                    backgroundColor: colors.primary,
                                    paddingHorizontal: 12,
                                    paddingVertical: 6,
                                    borderRadius: 8,
                                    opacity: pressed ? 0.85 : 1,
                                })}
                            >
                                <AppText color={colors.text.inverted}>
                                    Login
                                </AppText>
                            </Pressable>
                        )}
                    </View>
                ),
            })}
        >
            <Stack.Screen
                name="PostsList"
                component={PostsListScreen}
                options={{ title: "Educational Blog" }}
            />
            <Stack.Screen
                name="PostDetails"
                component={PostDetailsScreen}
                options={{ title: "Post" }}
            />
            <Stack.Screen
                name="CreatePost"
                component={CreatePostScreen}
                options={{ title: "Create Post" }}
            />
            <Stack.Screen
                name="EditPost"
                component={EditPostScreen}
                options={{ title: "Edit Post" }}
            />
            <Stack.Screen
                name="Login"
                component={LoginScreen}
                options={{ title: "Login" }}
            />
        </Stack.Navigator>
    );
}