import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { PostsListScreen } from "../screens/posts/PostsListScreen";
import { PostDetailsScreen } from "../screens/posts/PostDetailsScreen";
import { CreatePostScreen } from "../screens/posts/CreatePostScreen";
import { EditPostScreen } from "../screens/posts/EditPostScreen";

import { TeachersListScreen } from "../screens/teachers/TeachersListScreen";
import { CreateTeacherScreen } from "../screens/teachers/CreateTeacherScreen";
import { EditTeacherScreen } from "../screens/teachers/EditTeacherScreen";

import { StudentsListScreen } from "../screens/students/StudentsListScreen";
import { CreateStudentScreen } from "../screens/students/CreateStudentScreen";
import { EditStudentScreen } from "../screens/students/EditStudentScreen";

export type PostsStackParamList = {
    PostsList: undefined;
    PostDetails: { postId: string };

    CreatePost: undefined;
    EditPost: { postId: string; title: string; content: string };

    TeachersList: undefined;
    CreateTeacher: undefined;
    EditTeacher: { teacherId: string };

    StudentsList: undefined;
    CreateStudent: undefined;
    EditStudent: { studentId: string; currentName: string };
};

const Stack = createNativeStackNavigator<PostsStackParamList>();

export function PostsStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {/* ROOT */}
            <Stack.Screen
                name="PostsList"
                component={PostsListScreen}
            />

            {/* POSTS */}
            <Stack.Screen
                name="PostDetails"
                component={PostDetailsScreen}
                options={{ headerShown: true, title: "Post" }}
            />

            <Stack.Screen
                name="CreatePost"
                component={CreatePostScreen}
                options={{ headerShown: true, title: "Create Post" }}
            />

            <Stack.Screen
                name="EditPost"
                component={EditPostScreen}
                options={{ headerShown: true, title: "Edit Post" }}
            />

            {/* TEACHERS */}
            <Stack.Screen
                name="TeachersList"
                component={TeachersListScreen}
                options={{ headerShown: true, title: "Teachers" }}
            />

            <Stack.Screen
                name="CreateTeacher"
                component={CreateTeacherScreen}
                options={{ headerShown: true, title: "Create Teacher" }}
            />

            <Stack.Screen
                name="EditTeacher"
                component={EditTeacherScreen}
                options={{ headerShown: true, title: "Edit Teacher" }}
            />

            {/* STUDENTS */}
            <Stack.Screen
                name="StudentsList"
                component={StudentsListScreen}
                options={{ headerShown: true, title: "Students" }}
            />

            <Stack.Screen
                name="CreateStudent"
                component={CreateStudentScreen}
                options={{ headerShown: true, title: "Create Student" }}
            />

            <Stack.Screen
                name="EditStudent"
                component={EditStudentScreen}
                options={{ headerShown: true, title: "Edit Student" }}
            />
        </Stack.Navigator>
    );
}