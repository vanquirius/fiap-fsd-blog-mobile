import { Text, TextProps } from "react-native";
import { colors, typography } from "../theme";

type Variant = "title" | "subtitle" | "body" | "meta";

type Props = TextProps & {
    variant?: Variant;
    color?: string;
};

export function AppText({
                            variant = "body",
                            color = colors.text.primary,
                            style,
                            ...props
                        }: Props) {
    return (
        <Text
            {...props}
            style={[
                typography[variant],
                { color },
                style,
            ]}
        />
    );
}