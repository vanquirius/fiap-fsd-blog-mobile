module.exports = {
    preset: "jest-expo",
    clearMocks: true,
    testEnvironment: "node",
    transformIgnorePatterns: [
        "node_modules/(?!(jest-)?react-native" +
        "|@react-native" +
        "|react-native" +
        "|expo(nent)?" +
        "|@expo(nent)?" +
        "|expo-modules-core" +
        "|@react-navigation" +
        ")/",
    ],
};