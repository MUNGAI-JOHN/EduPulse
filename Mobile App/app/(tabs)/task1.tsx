import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function TaskOneScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [styles.backButton, pressed && styles.buttonPressed]}
        >
          <Text style={styles.backText}>←</Text>
        </Pressable>

        <View>
          <Text style={styles.eyebrow}>SCENE 01 • MAIN TASK 1</Text>

          <Text style={styles.headerTitle}>Assemble the</Text>

          <Text style={styles.headerTitle}>Smart Car</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Task Hero */}
        <View style={styles.heroCard}>
          <Text style={styles.robot}>🚗</Text>

          <Text style={styles.title}>Assemble Your Smart Car</Text>

          <Text style={styles.description}>
            Assemble a smart car according to the materials and instructions provided.
          </Text>
        </View>

        {/* Task Information */}
        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>Task Information</Text>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Difficulty</Text>

            <Text style={styles.difficulty}>⭐⭐⭐⭐</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Reward</Text>

            <Text style={styles.reward}>🥈 Silver Medal</Text>
          </View>
        </View>

        {/* Learning Steps */}
        <Text style={styles.sectionTitle}>Before You Begin</Text>

        <View style={styles.stepCard}>
          <View style={styles.stepNumber}>
            <Text style={styles.stepNumberText}>1</Text>
          </View>

          <View style={styles.stepInfo}>
            <Text style={styles.stepTitle}>Check your kit</Text>

            <Text style={styles.stepDescription}>
              Make sure the required materials and equipment are ready before assembly.
            </Text>
          </View>
        </View>

        <View style={styles.stepCard}>
          <View style={styles.stepNumber}>
            <Text style={styles.stepNumberText}>2</Text>
          </View>

          <View style={styles.stepInfo}>
            <Text style={styles.stepTitle}>Understand the car structure</Text>

            <Text style={styles.stepDescription}>
              Identify the important parts of the Smart Car before beginning assembly.
            </Text>
          </View>
        </View>

        <View style={styles.stepCard}>
          <View style={styles.stepNumber}>
            <Text style={styles.stepNumberText}>3</Text>
          </View>

          <View style={styles.stepInfo}>
            <Text style={styles.stepTitle}>Follow the assembly instructions</Text>

            <Text style={styles.stepDescription}>
              Follow the provided construction drawings and assembly instructions.
            </Text>
          </View>
        </View>

        {/* Start Button */}
        <Pressable
          style={({ pressed }) => [styles.startButton, pressed && styles.buttonPressedLarge]}
          onPress={() => router.push("/lesson1")}
        >
          <Text style={styles.startButtonText}>START TASK</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 55,
    paddingBottom: 20,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#000000",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },

  buttonPressed: {
    backgroundColor: "#F0B20D",
  },

  backText: {
    color: "#FFFFFF",
    fontSize: 25,
  },

  eyebrow: {
    color: "#62CB00",
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 1.5,
  },

  headerTitle: {
    color: "#031738",
    fontSize: 25,
    fontWeight: "bold",
  },

  content: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },

  heroCard: {
    backgroundColor: "#F7F9FC",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 25,
    alignItems: "center",
    marginBottom: 20,
  },

  robot: {
    fontSize: 60,
    marginBottom: 12,
  },

  title: {
    color: "#031738",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },

  description: {
    color: "#031738",
    opacity: 0.7,
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
  },

  infoCard: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 18,
    marginBottom: 25,
  },

  sectionTitle: {
    color: "#031738",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },

  infoLabel: {
    color: "#031738",
    fontSize: 15,
    opacity: 0.7,
  },

  difficulty: {
    fontSize: 15,
  },

  reward: {
    color: "#031738",
    fontWeight: "bold",
  },

  stepCard: {
    flexDirection: "row",
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    marginBottom: 12,
  },

  stepNumber: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#62CB00",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },

  stepNumberText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  stepInfo: {
    flex: 1,
  },

  stepTitle: {
    color: "#031738",
    fontSize: 16,
    fontWeight: "bold",
  },

  stepDescription: {
    color: "#031738",
    opacity: 0.65,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
  },

  startButton: {
    backgroundColor: "#000000",
    borderRadius: 14,
    paddingVertical: 17,
    alignItems: "center",
    marginTop: 20,
  },

  buttonPressedLarge: {
    backgroundColor: "#F0B20D",
  },

  startButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
