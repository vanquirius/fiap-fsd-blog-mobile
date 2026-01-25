import React from "react";
import { fireEvent, waitFor } from "@testing-library/react-native";
import { PostsListScreen } from "../screens/posts/PostsListScreen";
import { renderWithProviders } from "../test-utils";
import { api } from "../api/client";

jest.mock("../api/client");

const mockPosts = [
    {
        _id: "1",
        title: "First Post",
        content: "Hello world",
        author: "Author",
    },
    {
        _id: "2",
        title: "Second Post",
        content: "Another content",
        author: "Author",
    },
];

const mockNavigation = {
    navigate: jest.fn(),
};

const mockRoute = {
    key: "PostsList",
    name: "PostsList",
    params: undefined,
};

describe("PostsListScreen", () => {
    it("filters posts by search text", async () => {
        (api.get as jest.Mock).mockResolvedValueOnce({ data: mockPosts });

        const { getByPlaceholderText, queryByText } = renderWithProviders(
            <PostsListScreen
                navigation={mockNavigation as any}
                route={mockRoute as any}
            />
        );

        await waitFor(() => {
            expect(queryByText("First Post")).toBeTruthy();
            expect(queryByText("Second Post")).toBeTruthy();
        });

        fireEvent.changeText(
            getByPlaceholderText("Search posts"),
            "Second"
        );

        expect(queryByText("First Post")).toBeNull();
        expect(queryByText("Second Post")).toBeTruthy();
    });
});