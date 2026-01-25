import React from "react";
import { waitFor, fireEvent } from "@testing-library/react-native";
import { PostDetailsScreen } from "../screens/posts/PostDetailsScreen";
import { renderWithProviders } from "../test-utils";
import { api } from "../api/client";

jest.mock("../api/client");

describe("PostDetailsScreen", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("loads post details and comments", async () => {
        (api.get as jest.Mock)
            .mockResolvedValueOnce({
                data: {
                    _id: "1",
                    title: "Post title",
                    content: "Post content",
                    author: "Author",
                },
            })
            .mockResolvedValueOnce({
                data: [
                    { _id: "c1", text: "Nice post", username: "user1" },
                ],
            });

        const { getByText } = renderWithProviders(
            <PostDetailsScreen
                route={{ params: { postId: "1" } } as any}
                navigation={{ goBack: jest.fn() } as any}
            />
        );

        await waitFor(() => {
            expect(getByText("Post title")).toBeTruthy();
            expect(getByText("Nice post")).toBeTruthy();
        });
    });

    it("calls delete API when delete button is pressed", async () => {
        (api.get as jest.Mock).mockResolvedValueOnce({
            data: {
                _id: "1",
                title: "Post title",
                content: "Post content",
                author: "Author",
            },
        });

        (api.delete as jest.Mock).mockResolvedValueOnce({});

        const goBack = jest.fn();

        const { getByText } = renderWithProviders(
            <PostDetailsScreen
                route={{ params: { postId: "1" } } as any}
                navigation={{ goBack } as any}
            />
        );

        await waitFor(() => getByText("Delete"));

        fireEvent.press(getByText("Delete"));

        await waitFor(() => {
            expect(api.delete).toHaveBeenCalledWith("/posts/1");
            expect(goBack).toHaveBeenCalled();
        });
    });
});