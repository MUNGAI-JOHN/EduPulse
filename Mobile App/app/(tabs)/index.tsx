import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>
          <Text style={styles.edu}>Edu</Text>
          <Text style={styles.pulse}>Pulse</Text>
        </Text>
        <Text style={styles.tagline}>Learn. Engage. Prove It.</Text>
      </View>
      <Pressable
        style={({ pressed }) => [styles.startButton, pressed && styles.startButtonPressed]}
        onPress={() => router.push("/course")}
      >
        <Text style={styles.startButtonText}>START LEARNING</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#ffffff",
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 50,
  },

  logo: {
    fontSize: 42,
    fontWeight: "bold",
    marginBottom: 12,
  },
  edu: {
    color: "#031738",
  },

  pulse: {
    color: "#62CB00",
  },

  tagline: {
    fontSize: 18,
    textAlign: "center",
  },

  startButton: {
    width: "80%",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#000000",
  },
  startButtonPressed: {
    backgroundColor: "#F0B20D",
  },

  startButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
