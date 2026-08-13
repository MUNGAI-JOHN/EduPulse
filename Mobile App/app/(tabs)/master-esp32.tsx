import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const steps = [
  {
    id: 1,
    icon: "🧠",
    title: "Understand the ESP32",
    description: "Learn what the ESP32 is and why it is the brain of the Smart Car.",
  },
  {
    id: 2,
    icon: "🔌",
    title: "Explore the ESP32 Board",
    description: "Identify the important parts and connections on the ESP32.",
  },
  {
    id: 3,
    icon: "💻",
    title: "Open ACECode",
    description: "Learn how ACECode is used to create programs for the Smart Car.",
  },
  {
    id: 4,
    icon: "🔗",
    title: "Connect the Smart Car",
    description: "Prepare the Smart Car and ESP32 before uploading a program.",
  },
  {
    id: 5,
    icon: "⬆️",
    title: "Upload a Program",
    description: "Learn how to send your program from ACECode to the ESP32.",
  },
  {
    id: 6,
    icon: "🚗",
    title: "Test the Smart Car",
    description: "Run the program and check whether the Smart Car responds correctly.",
  },
];

export default function MasterESP32Screen() {
  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [styles.backButton, pressed && styles.buttonPressed]}
        >
          <Text style={styles.backText}>←</Text>
        </Pressable>

        <View style={styles.headerInfo}>
          <Text style={styles.eyebrow}>SCENE 01 • TASK 02</Text>

          <Text style={styles.headerTitle}>Master ESP32</Text>

          <Text style={styles.headerTitle}>Usage</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* INTRO CARD */}
        <View style={styles.introCard}>
          <View style={styles.brainCircle}>
            <Text style={styles.brainIcon}>🧠</Text>
          </View>

          <Text style={styles.introTitle}>Master ESP32 Usage</Text>

          <Text style={styles.introText}>
            The ESP32 is the brain of your Smart Car. In this task, you will learn how to
            understand, program and test it using ACECode.
          </Text>
        </View>

        {/* MISSION */}
        <View style={styles.missionCard}>
          <Text style={styles.missionLabel}>YOUR MISSION</Text>

          <Text style={styles.missionTitle}>Take control of your Smart Car</Text>

          <Text style={styles.missionText}>
            Complete all six steps and successfully run a program on the Smart Car.
          </Text>
        </View>

        {/* STEPS */}
        <Text style={styles.sectionTitle}>Task Steps</Text>

        {steps.map((step, index) => (
          <View key={step.id} style={styles.stepWrapper}>
            <Pressable
              style={({ pressed }) => [styles.stepCard, pressed && styles.stepCardPressed]}
            >
              {/* NUMBER */}
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{step.id}</Text>
              </View>

              {/* ICON */}
              <View style={styles.stepIconContainer}>
                <Text style={styles.stepIcon}>{step.icon}</Text>
              </View>

              {/* INFORMATION */}
              <View style={styles.stepInfo}>
                <Text style={styles.stepTitle}>{step.title}</Text>

                <Text style={styles.stepDescription}>{step.description}</Text>
              </View>
            </Pressable>

            {/* CONNECTION */}
            {index < steps.length - 1 && <View style={styles.stepLine} />}
          </View>
        ))}

        {/* START TASK */}
        <Pressable
          onPress={() => router.push("/esp32-step1")}
          style={({ pressed }) => [styles.startButton, pressed && styles.startButtonPressed]}
        >
          <Text style={styles.startButtonText}>START TASK →</Text>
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

  // HEADER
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

  headerInfo: {
    flex: 1,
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

  // CONTENT
  content: {
    paddingHorizontal: 24,
    paddingBottom: 50,
  },

  // INTRO
  introCard: {
    backgroundColor: "#F7F9FC",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    marginBottom: 18,
  },

  brainCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#F1F9EA",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },

  brainIcon: {
    fontSize: 42,
  },

  introTitle: {
    color: "#031738",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },

  introText: {
    color: "#031738",
    opacity: 0.7,
    fontSize: 15,
    lineHeight: 23,
    textAlign: "center",
  },

  // MISSION
  missionCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#62CB00",
    borderRadius: 18,
    padding: 20,
    marginBottom: 28,
  },

  missionLabel: {
    color: "#62CB00",
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 1.5,
    marginBottom: 8,
  },

  missionTitle: {
    color: "#031738",
    fontSize: 19,
    fontWeight: "bold",
    marginBottom: 7,
  },

  missionText: {
    color: "#031738",
    opacity: 0.7,
    fontSize: 14,
    lineHeight: 21,
  },

  // SECTION
  sectionTitle: {
    color: "#031738",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },

  // STEPS
  stepWrapper: {
    alignItems: "center",
  },

  stepCard: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 15,
  },

  stepCardPressed: {
    borderColor: "#F0B20D",
    backgroundColor: "#FFFDF5",
  },

  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#62CB00",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  stepNumberText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "bold",
  },

  stepIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 13,
    backgroundColor: "#F1F9EA",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  stepIcon: {
    fontSize: 24,
  },

  stepInfo: {
    flex: 1,
  },

  stepTitle: {
    color: "#031738",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },

  stepDescription: {
    color: "#031738",
    opacity: 0.65,
    fontSize: 12,
    lineHeight: 17,
  },

  stepLine: {
    width: 3,
    height: 18,
    backgroundColor: "#62CB00",
  },

  // START
  startButton: {
    backgroundColor: "#000000",
    borderRadius: 14,
    paddingVertical: 17,
    alignItems: "center",
    marginTop: 25,
  },

  startButtonPressed: {
    backgroundColor: "#F0B20D",
  },

  startButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },
});
