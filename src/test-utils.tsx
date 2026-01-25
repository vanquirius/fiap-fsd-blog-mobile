import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { render } from "@testing-library/react-native";
import { AuthProvider } from "./auth/AuthContext";

export function renderWithProviders(ui: React.ReactElement) {
    return render(
        <AuthProvider>
            <NavigationContainer>
                {ui}
            </NavigationContainer>
        </AuthProvider>
    );
}