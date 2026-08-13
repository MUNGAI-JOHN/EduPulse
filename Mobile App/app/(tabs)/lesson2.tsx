import { router } from "expo-router";
import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function LessonTwoScreen() {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);

  const checkAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    setAnswered(true);
  };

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
          <Text style={styles.eyebrow}>SCENE 01 • LESSON 02</Text>

          <Text style={styles.headerTitle}>Know Your</Text>

          <Text style={styles.headerTitle}>Components</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* PROGRESS */}

        <View style={styles.progressContainer}>
          <Text style={styles.progressLabel}>Lesson 2 of 3</Text>

          <View style={styles.progressBackground}>
            <View style={styles.progressFill} />
          </View>
        </View>

        {/* INTRO */}

        <View style={styles.introCard}>
          <Text style={styles.introIcon}>🧩</Text>

          <Text style={styles.introTitle}>Meet Your Smart Car Kit</Text>

          <Text style={styles.introText}>
            Before we build the Smart Car, let's understand the components that make it work.
          </Text>
        </View>

        {/* COMPONENT IMAGE */}

        <View style={styles.imageCard}>
          <Text style={styles.imageTitle}>Smart Car Components</Text>

          <Image
            source={require("../../assets/images/smartcar-components.png")}
            style={styles.componentImage}
            resizeMode="contain"
          />
        </View>

        {/* IMPORTANT COMPONENTS */}

        <Text style={styles.sectionTitle}>What Does Each Component Do?</Text>

        <Text style={styles.sectionSubtitle}>
          Learn the job of each important part before you start assembling the car.
        </Text>

        {/* ESP32 */}

        <View style={styles.componentCard}>
          <View style={styles.componentIcon}>
            <Text style={styles.emoji}>🧠</Text>
          </View>

          <View style={styles.componentInfo}>
            <Text style={styles.componentName}>ESP32 Max V1.0</Text>

            <Text style={styles.componentPurpose}>The brain of the Smart Car.</Text>

            <Text style={styles.componentDescription}>
              It processes information from the sensors and controls the car's actions.
            </Text>
          </View>
        </View>

        {/* MOTORS */}

        <View style={styles.componentCard}>
          <View style={styles.componentIcon}>
            <Text style={styles.emoji}>⚙️</Text>
          </View>

          <View style={styles.componentInfo}>
            <Text style={styles.componentName}>TT DC Geared Motors</Text>

            <Text style={styles.componentPurpose}>Make the Smart Car move.</Text>

            <Text style={styles.componentDescription}>
              The motors provide the mechanical movement needed to drive the wheels.
            </Text>
          </View>
        </View>

        {/* MECANUM WHEELS */}

        <View style={styles.componentCard}>
          <View style={styles.componentIcon}>
            <Text style={styles.emoji}>🛞</Text>
          </View>

          <View style={styles.componentInfo}>
            <Text style={styles.componentName}>Mecanum Wheels</Text>

            <Text style={styles.componentPurpose}>Help control the direction of movement.</Text>

            <Text style={styles.componentDescription}>
              Their special wheel design allows the Smart Car to perform different movement
              directions.
            </Text>
          </View>
        </View>

        {/* ULTRASONIC */}

        <View style={styles.componentCard}>
          <View style={styles.componentIcon}>
            <Text style={styles.emoji}>👀</Text>
          </View>

          <View style={styles.componentInfo}>
            <Text style={styles.componentName}>Ultrasonic Sensor</Text>

            <Text style={styles.componentPurpose}>Detects obstacles in front of the car.</Text>

            <Text style={styles.componentDescription}>
              It sends an ultrasonic signal and receives the reflected signal to determine distance.
            </Text>
          </View>
        </View>

        {/* TRACKING SENSOR */}

        <View style={styles.componentCard}>
          <View style={styles.componentIcon}>
            <Text style={styles.emoji}>〰️</Text>
          </View>

          <View style={styles.componentInfo}>
            <Text style={styles.componentName}>Trace Sensor</Text>

            <Text style={styles.componentPurpose}>Helps the car follow a line.</Text>

            <Text style={styles.componentDescription}>
              The sensor uses infrared detection to recognize differences between surfaces and
              support line tracking.
            </Text>
          </View>
        </View>

        {/* SERVO */}

        <View style={styles.componentCard}>
          <View style={styles.componentIcon}>
            <Text style={styles.emoji}>🔄</Text>
          </View>

          <View style={styles.componentInfo}>
            <Text style={styles.componentName}>Servo SG90</Text>

            <Text style={styles.componentPurpose}>
              Controls the angle of the ultrasonic sensor.
            </Text>

            <Text style={styles.componentDescription}>
              The servo can rotate to different angles, allowing the ultrasonic sensor to look in
              different directions.
            </Text>
          </View>
        </View>

        {/* IR RECEIVER */}

        <View style={styles.componentCard}>
          <View style={styles.componentIcon}>
            <Text style={styles.emoji}>📡</Text>
          </View>

          <View style={styles.componentInfo}>
            <Text style={styles.componentName}>IR Receiver + Remote</Text>

            <Text style={styles.componentPurpose}>Allows the car to receive remote commands.</Text>

            <Text style={styles.componentDescription}>
              The remote sends infrared signals and the receiver detects those commands.
            </Text>
          </View>
        </View>

        {/* LED */}

        <View style={styles.componentCard}>
          <View style={styles.componentIcon}>
            <Text style={styles.emoji}>💡</Text>
          </View>

          <View style={styles.componentInfo}>
            <Text style={styles.componentName}>Blue LED Module</Text>

            <Text style={styles.componentPurpose}>Provides a visual indicator.</Text>

            <Text style={styles.componentDescription}>
              The LED can be controlled by the ESP32 to provide visual feedback.
            </Text>
          </View>
        </View>

        {/* BUZZER */}

        <View style={styles.componentCard}>
          <View style={styles.componentIcon}>
            <Text style={styles.emoji}>🔊</Text>
          </View>

          <View style={styles.componentInfo}>
            <Text style={styles.componentName}>P-Buzzer Module</Text>

            <Text style={styles.componentPurpose}>Produces sound.</Text>

            <Text style={styles.componentDescription}>
              The buzzer can provide audible feedback when programmed by the ESP32.
            </Text>
          </View>
        </View>

        {/* ASSEMBLY HARDWARE */}

        <View style={styles.hardwareCard}>
          <Text style={styles.hardwareTitle}>🧰 Assembly Hardware</Text>

          <Text style={styles.hardwareText}>
            Your kit also contains screws, nuts, copper pillars, brackets, couplers, cable ties,
            tape and tools. These parts are used to physically assemble and secure the Smart Car.
          </Text>
        </View>

        {/* QUICK CHECK */}

        <View style={styles.questionCard}>
          <Text style={styles.questionLabel}>QUICK CHECK</Text>

          <Text style={styles.question}>
            Which component helps the Smart Car detect obstacles in front of it?
          </Text>

          <Pressable
            disabled={answered}
            onPress={() => checkAnswer("Trace Sensor")}
            style={[
              styles.answerButton,
              selectedAnswer === "Trace Sensor" && styles.selectedAnswer,
            ]}
          >
            <Text style={styles.answerText}>Trace Sensor</Text>
          </Pressable>

          <Pressable
            disabled={answered}
            onPress={() => checkAnswer("Ultrasonic Sensor")}
            style={[
              styles.answerButton,
              selectedAnswer === "Ultrasonic Sensor" && styles.correctAnswer,
            ]}
          >
            <Text style={styles.answerText}>Ultrasonic Sensor</Text>
          </Pressable>

          <Pressable
            disabled={answered}
            onPress={() => checkAnswer("Blue LED")}
            style={[styles.answerButton, selectedAnswer === "Blue LED" && styles.selectedAnswer]}
          >
            <Text style={styles.answerText}>Blue LED</Text>
          </Pressable>

          {answered && (
            <View
              style={[
                styles.feedbackCard,
                selectedAnswer === "Ultrasonic Sensor"
                  ? styles.correctFeedback
                  : styles.wrongFeedback,
              ]}
            >
              <Text style={styles.feedbackTitle}>
                {selectedAnswer === "Ultrasonic Sensor" ? "🎉 Correct!" : "Not quite!"}
              </Text>

              <Text style={styles.feedbackText}>
                {selectedAnswer === "Ultrasonic Sensor"
                  ? "The ultrasonic sensor detects obstacles and can be used to measure the distance to objects in front of the car."
                  : "The correct answer is the Ultrasonic Sensor. Remember: it helps the Smart Car detect obstacles."}
              </Text>
            </View>
          )}

          {/* NEXT LESSON */}

          {answered && selectedAnswer === "Ultrasonic Sensor" && (
            <Pressable
              style={({ pressed }) => [styles.nextButton, pressed && styles.nextButtonPressed]}
              onPress={() => router.push("/lesson3")}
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
    paddingBottom: 45,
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
    width: "66%",
    height: "100%",
    backgroundColor: "#62CB00",
  },

  introCard: {
    backgroundColor: "#F1F9EA",
    borderWidth: 1,
    borderColor: "#C8E9AD",
    borderRadius: 20,
    padding: 22,
    marginBottom: 18,
    alignItems: "center",
  },

  introIcon: {
    fontSize: 45,
    marginBottom: 10,
  },

  introTitle: {
    color: "#031738",
    fontSize: 23,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },

  introText: {
    color: "#031738",
    opacity: 0.7,
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center",
  },

  imageCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 20,
    padding: 15,
    marginBottom: 28,
  },

  imageTitle: {
    color: "#031738",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  componentImage: {
    width: "100%",
    height: 280,
  },

  sectionTitle: {
    color: "#031738",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 6,
  },

  sectionSubtitle: {
    color: "#031738",
    opacity: 0.6,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 18,
  },

  componentCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 17,
    padding: 17,
    marginBottom: 12,
  },

  componentIcon: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: "#F1F9EA",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  emoji: {
    fontSize: 27,
  },

  componentInfo: {
    flex: 1,
  },

  componentName: {
    color: "#031738",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },

  componentPurpose: {
    color: "#62CB00",
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 5,
  },

  componentDescription: {
    color: "#031738",
    opacity: 0.65,
    fontSize: 13,
    lineHeight: 19,
  },

  hardwareCard: {
    backgroundColor: "#F7F9FC",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 17,
    padding: 18,
    marginTop: 8,
    marginBottom: 25,
  },

  hardwareTitle: {
    color: "#031738",
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 8,
  },

  hardwareText: {
    color: "#031738",
    opacity: 0.65,
    fontSize: 13,
    lineHeight: 20,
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
});
