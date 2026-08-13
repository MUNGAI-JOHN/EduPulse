import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const tasks = [
  {
    id: 1,
    title: "Assemble the Smart Car",
    description: "Assemble a smart car according to the materials and instructions provided.",
    difficulty: "⭐⭐⭐⭐",
    reward: "🥈 Silver",
  },
  {
    id: 2,
    title: "Master ESP32 Usage",
    description: "Learn to program the ESP32 and test your program using ACECode.",
    difficulty: "Side Task",
    reward: "🥉 Bronze",
  },
];

export default function SceneOneScreen() {
  const [task1Completed, setTask1Completed] = useState(false);
  useFocusEffect(
    useCallback(() => {
      const checkTask1Completion = async () => {
        try {
          const completed = await AsyncStorage.getItem("task1Completed");

          setTask1Completed(completed === "true");
        } catch (error) {
          console.log("Failed to read Task 1 completion:", error);
        }
      };

      checkTask1Completion();
    }, [])
  );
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
          <Text style={styles.eyebrow}>SCENE 01</Text>

          <Text style={styles.headerTitle}>Build Your Own</Text>

          <Text style={styles.headerTitle}>Smart Car</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Introduction */}
        <View style={styles.introCard}>
          <Text style={styles.robotIcon}>🚗</Text>

          <Text style={styles.introTitle}>Your Robotics Journey Begins</Text>

          <Text style={styles.introText}>
            In this scene, you will start by building your Smart Car and learning how its ESP32
            controller works.
          </Text>
        </View>

        {/* Tasks */}
        <Text style={styles.sectionTitle}>Scene Tasks</Text>

        {tasks.map((task) => (
          <Pressable
            key={task.id}
            disabled={task.id === 2 && !task1Completed}
            onPress={() => {
              if (task.id === 1) {
                router.push("/task1");
              }

              if (task.id === 2 && task1Completed) {
                router.push("/master-esp32");
              }
            }}
            style={({ pressed }) => [
              styles.taskCard,

              task.id === 2 && !task1Completed && styles.lockedTaskCard,

              pressed && task.id === 1 && styles.taskCardPressed,

              pressed && task.id === 2 && task1Completed && styles.taskCardPressed,
            ]}
          >
            <View
              style={[
                styles.taskNumber,
                task.id === 2 && !task1Completed && styles.lockedTaskNumber,
              ]}
            >
              <Text style={styles.taskNumberText}>
                {task.id === 2 && !task1Completed ? "🔒" : task.id}
              </Text>
            </View>

            <View style={styles.taskInfo}>
              <Text
                style={[
                  styles.taskTitle,
                  task.id === 2 && !task1Completed && styles.lockedTaskText,
                ]}
              >
                {task.title}
              </Text>

              <Text
                style={[
                  styles.taskDescription,
                  task.id === 2 && !task1Completed && styles.lockedTaskText,
                ]}
              >
                {task.description}
              </Text>

              <View style={styles.taskDetails}>
                <Text
                  style={[
                    styles.difficulty,
                    task.id === 2 && !task1Completed && styles.lockedTaskText,
                  ]}
                >
                  {task.difficulty}
                </Text>

                <Text style={styles.reward}>{task.reward}</Text>
              </View>

              <Text
                style={[styles.taskStatus, task.id === 2 && !task1Completed && styles.lockedStatus]}
              >
                {task.id === 1
                  ? task1Completed
                    ? "✓ COMPLETED"
                    : "START TASK →"
                  : task1Completed
                    ? "START TASK →"
                    : "🔒 COMPLETE TASK 1 FIRST"}
              </Text>
            </View>
          </Pressable>
        ))}

        {/* Progress */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Scene Progress</Text>

            <Text style={styles.progressPercentage}>{task1Completed ? "50%" : "0%"}</Text>
          </View>

          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progressFill,
                {
                  width: task1Completed ? "50%" : "0%",
                },
              ]}
            />
          </View>

          <Text style={styles.progressText}>
            {task1Completed ? "1 of 2 tasks completed" : "0 of 2 tasks completed"}
          </Text>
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
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 2,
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

  introCard: {
    backgroundColor: "#F7F9FC",
    borderRadius: 18,
    padding: 22,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
    marginBottom: 28,
  },

  robotIcon: {
    fontSize: 48,
    marginBottom: 12,
  },

  introTitle: {
    color: "#031738",
    fontSize: 21,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },

  introText: {
    color: "#031738",
    opacity: 0.7,
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
  },

  sectionTitle: {
    color: "#031738",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },

  taskCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
  },

  taskCardPressed: {
    borderColor: "#F0B20D",
    backgroundColor: "#FFFDF5",
  },

  taskNumber: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#62CB00",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  taskNumberText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  taskInfo: {
    flex: 1,
  },

  taskTitle: {
    color: "#031738",
    fontSize: 17,
    fontWeight: "bold",
  },

  taskDescription: {
    color: "#031738",
    opacity: 0.65,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 5,
  },

  taskDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  difficulty: {
    color: "#62CB00",
    fontSize: 12,
    fontWeight: "bold",
  },

  reward: {
    color: "#031738",
    fontSize: 12,
    fontWeight: "bold",
  },

  progressCard: {
    marginTop: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 18,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  progressTitle: {
    color: "#031738",
    fontSize: 17,
    fontWeight: "bold",
  },

  progressBackground: {
    height: 9,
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
    opacity: 0.65,
    fontSize: 12,
    marginTop: 8,
  },
  lockedTaskCard: {
    backgroundColor: "#F5F6F8",
    opacity: 0.65,
  },

  lockedTaskNumber: {
    backgroundColor: "#D1D5DB",
  },

  lockedTaskText: {
    color: "#6B7280",
  },

  taskStatus: {
    color: "#62CB00",
    fontSize: 11,
    fontWeight: "bold",
    marginTop: 8,
  },

  lockedStatus: {
    color: "#6B7280",
  },

  progressPercentage: {
    color: "#62CB00",
    fontSize: 13,
    fontWeight: "bold",
    marginTop: 8,
  },
});
