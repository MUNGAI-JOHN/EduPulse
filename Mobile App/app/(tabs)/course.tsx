import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function CourseScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.eyebrow}>EDUPULSE COURSE</Text>

        <Text style={styles.title}>Smart Car</Text>

        <Text style={styles.subtitle}>ESP32</Text>

        <Text style={styles.description}>
          Build, program and explore your Smart Car through a seven-scene robotics adventure.
        </Text>
      </View>

      {/* Progress Card */}
      <View style={styles.progressCard}>
        <Text style={styles.cardTitle}>Your Progress</Text>

        <View style={styles.progressBackground}>
          <View style={styles.progressFill} />
        </View>

        <Text style={styles.progressText}>0% Complete</Text>

        <View style={styles.medals}>
          <Text style={styles.medal}>🥉 0</Text>

          <Text style={styles.medal}>🥈 0</Text>

          <Text style={styles.medal}>🥇 0</Text>
        </View>
      </View>

      {/* Adventure Preview */}
      <View style={styles.adventureCard}>
        <View style={styles.adventureIconContainer}>
          <Text style={styles.adventureIcon}>🚀</Text>
        </View>

        <View style={styles.adventureInfo}>
          <Text style={styles.adventureTitle}>Smart Car Adventure</Text>

          <Text style={styles.adventureDescription}>7 scenes • Multiple missions</Text>
        </View>
      </View>

      {/* Start Adventure Button */}
      <Pressable
        style={({ pressed }) => [styles.startButton, pressed && styles.startButtonPressed]}
        onPress={() => router.push("/adventure")}
      >
        <Text style={styles.startButtonText}>START ADVENTURE</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 24,
  },

  header: {
    marginTop: 50,
    marginBottom: 30,
  },

  eyebrow: {
    color: "#62CB00",
    fontSize: 13,
    fontWeight: "bold",
    letterSpacing: 2,
    marginBottom: 8,
  },

  title: {
    color: "#031738",
    fontSize: 40,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#62CB00",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
  },

  description: {
    color: "#031738",
    fontSize: 16,
    lineHeight: 24,
    opacity: 0.8,
  },

  progressCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 18,
    padding: 20,
    marginBottom: 20,

    // Small shadow for the card
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 2,
  },

  cardTitle: {
    color: "#031738",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },

  progressBackground: {
    height: 10,
    backgroundColor: "#E5E7EB",
    borderRadius: 10,
    overflow: "hidden",
  },

  progressFill: {
    width: "0%",
    height: "100%",
    backgroundColor: "#62CB00",
  },

  progressText: {
    color: "#031738",
    marginTop: 8,
    fontSize: 13,
  },

  medals: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
  },

  medal: {
    fontSize: 16,
  },

  adventureCard: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "#F7F9FC",

    borderWidth: 1,
    borderColor: "#E5E7EB",

    borderRadius: 18,

    padding: 20,
    marginBottom: 25,
  },

  adventureIconContainer: {
    marginRight: 15,
  },

  adventureIcon: {
    fontSize: 38,
  },

  adventureInfo: {
    flex: 1,
  },

  adventureTitle: {
    color: "#031738",
    fontSize: 18,
    fontWeight: "bold",
  },

  adventureDescription: {
    color: "#031738",
    opacity: 0.65,
    marginTop: 5,
  },

  startButton: {
    backgroundColor: "#000000",
    borderRadius: 14,
    paddingVertical: 17,
    alignItems: "center",

    marginTop: "auto",
    marginBottom: 20,
  },

  startButtonPressed: {
    backgroundColor: "#F0B20D",
  },

  startButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
