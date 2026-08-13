import { router } from "expo-router";
import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function LessonOneScreen() {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);

  const checkAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    setAnswered(true);
  };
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

        <View style={styles.headerInfo}>
          <Text style={styles.eyebrow}>SCENE 01 • LESSON 01</Text>

          <Text style={styles.headerTitle}>Understand the</Text>

          <Text style={styles.headerTitle}>Smart Car</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Lesson progress */}
        <View style={styles.progressContainer}>
          <Text style={styles.progressLabel}>Lesson 1 of 3</Text>

          <View style={styles.progressBackground}>
            <View style={styles.progressFill} />
          </View>
        </View>

        {/* Main lesson */}
        <View style={styles.lessonCard}>
          <Text style={styles.lessonTitle}>The Brain of the Smart Car</Text>

          <Text style={styles.lessonText}>
            Before assembling the Smart Car, we need to understand what makes it intelligent.
          </Text>

          <Image
            source={require("../../assets/images/esp32-board.png")}
            style={styles.esp32Image}
            resizeMode="contain"
          />

          <View style={styles.brainBadge}>
            <Text style={styles.brainBadgeText}>🧠 ESP32 Max V1.0</Text>
          </View>

          <Text style={styles.lessonText}>
            The ESP32 controller board is the brain of the Smart Car. It receives information from
            sensors, processes it, and controls the motors and other components.
          </Text>
        </View>

        {/* Important concept */}
        <View style={styles.conceptCard}>
          <View style={styles.conceptIcon}>
            <Text style={styles.conceptEmoji}>🧠</Text>
          </View>

          <View style={styles.conceptInfo}>
            <Text style={styles.conceptTitle}>The Brain of the Smart Car</Text>

            <Text style={styles.conceptText}>
              The ACEBOTT Smart Car uses an ESP32 controller board as its brain.
            </Text>
          </View>
        </View>

        {/* Check understanding */}
        <View style={styles.questionCard}>
          {/* How it works */}
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>How does it work?</Text>

            <View style={styles.flow}>
              <View style={styles.flowItem}>
                <Text style={styles.flowIcon}>📡</Text>
                <Text style={styles.flowLabel}>Sensors</Text>
                <Text style={styles.flowSmall}>Detect</Text>
              </View>

              <Text style={styles.arrow}>→</Text>

              <View style={styles.flowCenter}>
                <Text style={styles.flowIcon}>🧠</Text>
                <Text style={styles.flowLabel}>ESP32</Text>
                <Text style={styles.flowSmall}>Thinks</Text>
              </View>

              <Text style={styles.arrow}>→</Text>

              <View style={styles.flowItem}>
                <Text style={styles.flowIcon}>⚙️</Text>
                <Text style={styles.flowLabel}>Motors</Text>
                <Text style={styles.flowSmall}>Move</Text>
              </View>
            </View>
          </View>
          <Text style={styles.questionLabel}>QUICK CHECK</Text>

          <Text style={styles.question}>Which controller acts as the brain of the Smart Car?</Text>

          <Pressable
            disabled={answered}
            onPress={() => checkAnswer("Arduino Uno")}
            style={[styles.answerButton, selectedAnswer === "Arduino Uno" && styles.selectedAnswer]}
          >
            <Text style={styles.answerText}>Arduino Uno</Text>
          </Pressable>

          <Pressable
            disabled={answered}
            onPress={() => checkAnswer("ESP32")}
            style={[styles.answerButton, selectedAnswer === "ESP32" && styles.correctAnswer]}
          >
            <Text style={styles.answerText}>ESP32</Text>
          </Pressable>

          <Pressable
            disabled={answered}
            onPress={() => checkAnswer("Raspberry Pi")}
            style={[
              styles.answerButton,
              selectedAnswer === "Raspberry Pi" && styles.selectedAnswer,
            ]}
          >
            <Text style={styles.answerText}>Raspberry Pi</Text>
          </Pressable>
          {answered && (
            <View
              style={[
                styles.feedbackCard,
                selectedAnswer === "ESP32" ? styles.correctFeedback : styles.wrongFeedback,
              ]}
            >
              <Text style={styles.feedbackTitle}>
                {selectedAnswer === "ESP32" ? "🎉 Correct!" : "Not quite!"}
              </Text>

              <Text style={styles.feedbackText}>
                {selectedAnswer === "ESP32"
                  ? "The ESP32 acts as the brain of the Smart Car."
                  : "The correct answer is ESP32. Try to remember it before continuing."}
              </Text>
            </View>
          )}
          {answered && selectedAnswer === "ESP32" && (
            <Pressable
              style={({ pressed }) => [styles.nextButton, pressed && styles.nextButtonPressed]}
              onPress={() => router.push("/lesson2")}
            >
              <Text style={styles.nextButtonText}>NEXT LESSON →</Text>
            </Pressable>
          )}
        </View>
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
    paddingBottom: 15,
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
    fontSize: 24,
    fontWeight: "bold",
  },

  content: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },

  progressContainer: {
    marginBottom: 20,
  },

  progressLabel: {
    color: "#031738",
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 8,
  },

  progressBackground: {
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 10,
    overflow: "hidden",
  },

  progressFill: {
    width: "33%",
    height: "100%",
    backgroundColor: "#62CB00",
  },

  lessonCard: {
    backgroundColor: "#F7F9FC",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 20,
    padding: 22,
    marginBottom: 18,
  },

  icon: {
    fontSize: 55,
    textAlign: "center",
    marginBottom: 15,
  },

  lessonTitle: {
    color: "#031738",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
  },

  lessonText: {
    color: "#031738",
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 12,
  },

  conceptCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#62CB00",
    borderRadius: 18,
    padding: 18,
    marginBottom: 25,
  },

  conceptIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: "#F1F9EA",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },

  conceptEmoji: {
    fontSize: 28,
  },

  conceptInfo: {
    flex: 1,
  },

  conceptTitle: {
    color: "#031738",
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 5,
  },

  conceptText: {
    color: "#031738",
    opacity: 0.7,
    fontSize: 13,
    lineHeight: 19,
  },

  questionCard: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 18,
    padding: 20,
  },

  questionLabel: {
    color: "#62CB00",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1.5,
    marginBottom: 10,
  },

  question: {
    color: "#031738",
    fontSize: 18,
    fontWeight: "bold",
    lineHeight: 25,
    marginBottom: 18,
  },

  answerButton: {
    backgroundColor: "#000000",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 10,
  },

  answerPressed: {
    backgroundColor: "#F0B20D",
  },

  answerText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },
  selectedAnswer: {
    backgroundColor: "#555555",
  },

  correctAnswer: {
    backgroundColor: "#62CB00",
  },

  feedbackCard: {
    borderRadius: 14,
    padding: 16,
    marginTop: 5,
    marginBottom: 15,
  },

  correctFeedback: {
    backgroundColor: "#F1F9EA",
    borderWidth: 1,
    borderColor: "#62CB00",
  },

  wrongFeedback: {
    backgroundColor: "#F5F5F5",
    borderWidth: 1,
    borderColor: "#999999",
  },

  feedbackTitle: {
    color: "#031738",
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 5,
  },

  feedbackText: {
    color: "#031738",
    fontSize: 14,
    lineHeight: 20,
  },

  nextButton: {
    backgroundColor: "#000000",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 5,
  },

  nextButtonPressed: {
    backgroundColor: "#F0B20D",
  },

  nextButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },
  esp32Image: {
    width: "100%",
    height: 220,
    marginVertical: 18,
  },

  brainBadge: {
    alignSelf: "center",
    backgroundColor: "#F1F9EA",
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8,
    marginBottom: 15,
  },

  brainBadgeText: {
    color: "#031738",
    fontWeight: "bold",
    fontSize: 14,
  },

  infoCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 18,
    padding: 20,
    marginBottom: 25,
  },

  infoTitle: {
    color: "#031738",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },

  flow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  flowItem: {
    alignItems: "center",
    flex: 1,
  },

  flowCenter: {
    alignItems: "center",
    flex: 1,
    backgroundColor: "#F1F9EA",
    borderRadius: 14,
    paddingVertical: 12,
  },

  flowIcon: {
    fontSize: 30,
    marginBottom: 6,
  },

  flowLabel: {
    color: "#031738",
    fontWeight: "bold",
    fontSize: 13,
  },

  flowSmall: {
    color: "#64748B",
    fontSize: 11,
    marginTop: 2,
  },

  arrow: {
    color: "#62CB00",
    fontSize: 24,
    fontWeight: "bold",
  },
});
