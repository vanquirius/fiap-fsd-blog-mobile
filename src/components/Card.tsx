import { View, ViewProps } from "react-native";
import { colors, spacing } from "../theme";

export function Card({ style, ...props }: ViewProps) {
    return (
        <View
            {...props}
            style={[
                {
                    backgroundColor: colors.surface,
                    borderRadius: 16,
                    padding: spacing.lg,
                    marginBottom: spacing.lg,

                    // Subtle elevation to match web cards
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 6 },
                    shadowOpacity: 0.08,
                    shadowRadius: 12,
                    elevation: 4,
                },
                style,
            ]}
        />
    );
}