import { NavigationContainer } from "@react-navigation/native";
import { PostsStack } from "./PostsStack";

export function AppNavigator() {
    return (
        <NavigationContainer>
            <PostsStack />
        </NavigationContainer>
    );
}