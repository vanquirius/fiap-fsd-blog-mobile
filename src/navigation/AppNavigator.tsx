import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { TouchableOpacity, StyleSheet } from "react-native";

import { PostsStack } from "./PostsStack";
import { LoginScreen } from "../screens/auth/LoginScreen";
import { AppText } from "../components/AppText";
import { useAuth } from "../auth/AuthContext";
import { colors } from "../theme";

export type RootStackParamList = {
    Posts: undefined;
    Login: undefined;
};

const Root = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
    const { token, logout } = useAuth();

    return (
        <NavigationContainer>
            <Root.Navigator
                initialRouteName="Posts"
                screenOptions={({ navigation }) => ({
                    headerRight: () =>
                        token ? (
                            <TouchableOpacity
                                onPress={logout}
                                style={[styles.authButton, styles.logout]}
                            >
                                <AppText color={colors.text.inverted}>
                                    Logout
                                </AppText>
                            </TouchableOpacity>
                        ) : (
                            <TouchableOpacity
                                onPress={() => navigation.navigate("Login")}
                                style={[styles.authButton, styles.login]}
                            >
                                <AppText color={colors.text.inverted}>
                                    Login
                                </AppText>
                            </TouchableOpacity>
                        ),
                })}
            >
                <Root.Screen
                    name="Posts"
                    component={PostsStack}
                    options={{
                        headerShown: true,
                        title: "Educational Blog", // ✅ changed
                    }}
                />

                <Root.Screen
                    name="Login"
                    component={LoginScreen}
                    options={{ title: "Login" }}
                />
            </Root.Navigator>
        </NavigationContainer>
    );
}

const styles = StyleSheet.create({
    authButton: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 12,
        marginRight: 8,
        minWidth: 80,
        alignItems: "center",
    },
    login: {
        backgroundColor: colors.accent,
    },
    logout: {
        backgroundColor: colors.danger,
    },
});