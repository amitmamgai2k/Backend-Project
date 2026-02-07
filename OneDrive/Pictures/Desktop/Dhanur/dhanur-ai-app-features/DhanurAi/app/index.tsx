import { View, Text, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";

export default function WelcomeScreen() {
    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <Text style={styles.emoji}>🏹</Text>
            <Text style={styles.title}>DhanurAI</Text>
            <Text style={styles.subtitle}>Welcome</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#1a1a2e",
        alignItems: "center",
        justifyContent: "center",
    },
    emoji: {
        fontSize: 80,
        marginBottom: 20,
    },
    title: {
        fontSize: 42,
        fontWeight: "bold",
        color: "#ffffff",
        letterSpacing: 3,
    },
    subtitle: {
        fontSize: 18,
        color: "#8b8b9e",
        marginTop: 10,
    },
});