import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEvent } from "expo";
import { router } from "expo-router";
import { useVideoPlayer, VideoView } from "expo-video";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

// --------------------------------------------------
// CHECKPOINTS
// --------------------------------------------------

const checkpoints = [
  {
    time: 13,
    question: "What is the Trace Sensor used for?",
    options: ["Detecting and following a line", "Producing sound", "Controlling the battery"],
    answer: "Detecting and following a line",
    explanation: "The Trace Sensor helps the Smart Car detect and follow a line.",
  },

  // {
  //   time: 160,
  //   question: "What is the main purpose of the copper pillars in the Smart Car assembly?",
  //   options: [
  //     "To provide physical support and spacing for components",
  //     "To detect obstacles",
  //     "To power the motors",
  //   ],
  //   answer: "To provide physical support and spacing for components",
  //   explanation: "The copper pillars provide support and spacing when mounting components.",
  // },

  // {
  //   time: 250,
  //   question: "Which direction should the motor belt-line end face when installing the motor?",
  //   options: ["Outward", "Inward", "Either direction"],
  //   answer: "Inward",
  //   explanation: "The motor belt-line end should face inward when installing the motor.",
  // },

  // {
  //   time: 370,
  //   question: "What is the role of the ESP32 in the Smart Car?",
  //   options: [
  //     "It acts as the car's controller or brain",
  //     "It is used only to hold the wheels",
  //     "It is used to detect the black line",
  //   ],
  //   answer: "It acts as the car's controller or brain",
  //   explanation: "The ESP32 acts as the controller or brain of the Smart Car.",
  // },

  // {
  //   time: 480,
  //   question: "Why is the servo connected to the ultrasonic sensor assembly?",
  //   options: [
  //     "To rotate the ultrasonic sensor and change its direction",
  //     "To power the motors",
  //     "To produce sound",
  //   ],
  //   answer: "To rotate the ultrasonic sensor and change its direction",
  //   explanation: "The servo allows the ultrasonic sensor assembly to rotate and change direction.",
  // },

  // {
  //   time: 570,
  //   question: "Which direction should the ultrasonic sensor face?",
  //   options: ["Directly forward", "Directly downward", "Toward the rear of the car"],
  //   answer: "Directly forward",
  //   explanation: "The ultrasonic sensor should face directly forward when installed.",
  // },

  // {
  //   time: 690,
  //   question: "Can the four Mecanum wheels be installed in any position?",
  //   options: [
  //     "Yes, their positions do not matter",
  //     "No, they must follow the correct direction shown in the guide",
  //     "Only the front wheels matter",
  //   ],
  //   answer: "No, they must follow the correct direction shown in the guide",
  //   explanation:
  //     "Mecanum wheels must be installed in the correct direction. Their positions cannot be chosen randomly.",
  // },

  // {
  //   time: 850,
  //   question: "Why is it important to check the wiring carefully before powering the Smart Car?",
  //   options: [
  //     "To make sure the components are connected correctly",
  //     "To make the wheels look better",
  //     "To increase the size of the battery",
  //   ],
  //   answer: "To make sure the components are connected correctly",
  //   explanation:
  //     "Checking the wiring helps ensure that the components are connected correctly before powering the Smart Car.",
  // },
];

// --------------------------------------------------
// LESSON THREE
// --------------------------------------------------

export default function LessonThreeScreen() {
  // --------------------------------------------------
  // VIDEO PLAYER
  // --------------------------------------------------

  const player = useVideoPlayer(require("../../assets/videos/smartcar-assembly.mp4"), (player) => {
    player.loop = false;

    // Send video time updates every 0.5 seconds
    player.timeUpdateEventInterval = 0.5;
  });

  // --------------------------------------------------
  // VIDEO TIME
  // --------------------------------------------------

  const { currentTime } = useEvent(player, "timeUpdate", {
    currentTime: 0,
    currentLiveTimestamp: 0,
    currentOffsetFromLive: 0,
    bufferedPosition: 0,
  });

  // --------------------------------------------------
  // STATES
  // --------------------------------------------------

  const [checkpointIndex, setCheckpointIndex] = useState(0);

  const [showQuestion, setShowQuestion] = useState(false);

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const [answered, setAnswered] = useState(false);

  const [completed, setCompleted] = useState(false);

  const [isPlaying, setIsPlaying] = useState(false);

  // --------------------------------------------------
  // CURRENT CHECKPOINT
  // --------------------------------------------------

  const currentCheckpoint = checkpoints[checkpointIndex];

  // --------------------------------------------------
  // WATCH VIDEO TIME
  // --------------------------------------------------

  useEffect(() => {
    // Don't check checkpoints while:
    // - A question is already showing
    // - The lesson is complete
    if (completed || showQuestion) {
      return;
    }

    if (!currentCheckpoint) {
      return;
    }

    // When video reaches checkpoint
    if (currentTime >= currentCheckpoint.time) {
      // Pause video
      player.pause();

      // Update our custom play button
      setIsPlaying(false);

      // Show question
      setShowQuestion(true);

      // Reset answer state
      setSelectedAnswer(null);

      setAnswered(false);
    }
  }, [currentTime, checkpointIndex, completed, showQuestion]);

  // --------------------------------------------------
  // PLAY / PAUSE
  // --------------------------------------------------

  const togglePlayPause = () => {
    // Don't allow playback control while:
    // - Question is showing
    // - Lesson is complete
    if (showQuestion || completed) {
      return;
    }

    if (isPlaying) {
      player.pause();

      setIsPlaying(false);
    } else {
      player.play();

      setIsPlaying(true);
    }
  };

  // --------------------------------------------------
  // ANSWER QUESTION
  // --------------------------------------------------

  const checkAnswer = (answer: string) => {
    setSelectedAnswer(answer);

    setAnswered(true);
  };

  // --------------------------------------------------
  // TRY AGAIN
  // --------------------------------------------------

  const tryAgain = () => {
    setSelectedAnswer(null);

    setAnswered(false);
  };

  // --------------------------------------------------
  // CONTINUE VIDEO
  // --------------------------------------------------

  const continueVideo = async () => {
    // Do not continue unless the correct answer was selected
    if (selectedAnswer !== currentCheckpoint.answer) {
      return;
    }

    // More checkpoints remaining
    if (checkpointIndex < checkpoints.length - 1) {
      setCheckpointIndex(checkpointIndex + 1);

      setShowQuestion(false);

      setSelectedAnswer(null);

      setAnswered(false);

      player.play();

      return;
    }

    // ------------------------------------------
    // TASK 1 COMPLETED
    // ------------------------------------------

    try {
      await AsyncStorage.setItem("task1Completed", "true");

      console.log("Task 1 completed and saved.");
    } catch (error) {
      console.log("Failed to save Task 1 completion:", error);
    }

    setShowQuestion(false);

    setCompleted(true);

    player.pause();
  };

  // --------------------------------------------------
  // BACK
  // --------------------------------------------------

  const goBack = () => {
    router.back();
  };

  // --------------------------------------------------
  // COMPLETED SCREEN
  // --------------------------------------------------

  if (completed) {
    return (
      <View style={styles.completedContainer}>
        <Text style={styles.completedIcon}>🎉</Text>

        <Text style={styles.completedTitle}>Smart Car Complete!</Text>

        <Text style={styles.completedText}>
          You have completed the ACEBOTT Smart Car assembly lesson.
        </Text>

        <View style={styles.scoreCard}>
          <Text style={styles.scoreNumber}>
            {checkpoints.length}/{checkpoints.length}
          </Text>

          <Text style={styles.scoreLabel}>CHECKPOINTS COMPLETED</Text>
        </View>

        <Pressable
          onPress={() => router.replace("/scene1")}
          style={({ pressed }) => [styles.nextButton, pressed && styles.nextButtonPressed]}
        >
          <Text style={styles.nextButtonText}>FINISH LESSON →</Text>
        </Pressable>
      </View>
    );
  }

  // --------------------------------------------------
  // MAIN SCREEN
  // --------------------------------------------------

  return (
    <View style={styles.container}>
      {/* HEADER */}

      <View style={styles.header}>
        <Pressable
          onPress={goBack}
          style={({ pressed }) => [styles.backButton, pressed && styles.buttonPressed]}
        >
          <Text style={styles.backText}>←</Text>
        </Pressable>

        <View style={styles.headerInfo}>
          <Text style={styles.eyebrow}>SCENE 01 • LESSON 03</Text>

          <Text style={styles.headerTitle}>Assemble Your</Text>

          <Text style={styles.headerTitle}>Smart Car</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* ------------------------------------------ */}
        {/* PROGRESS */}
        {/* ------------------------------------------ */}

        <View style={styles.progressContainer}>
          <Text style={styles.progressLabel}>
            Assembly Checkpoint {checkpointIndex + 1} of {checkpoints.length}
          </Text>

          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${((checkpointIndex + 1) / checkpoints.length) * 100}%`,
                },
              ]}
            />
          </View>
        </View>

        {/* ------------------------------------------ */}
        {/* INTRO */}
        {/* ------------------------------------------ */}

        <View style={styles.introCard}>
          <Text style={styles.introIcon}>🔧</Text>

          <Text style={styles.introTitle}>Build Your Smart Car</Text>

          <Text style={styles.introText}>
            Watch the assembly video carefully. EduPulse will pause at important moments and ask you
            questions.
          </Text>
        </View>

        {/* ------------------------------------------ */}
        {/* VIDEO */}
        {/* ------------------------------------------ */}

        <View style={styles.videoCard}>
          <VideoView
            player={player}
            style={styles.video}
            contentFit="contain"
            // IMPORTANT:
            // We don't use native controls because they
            // allow features such as speed and seeking.
            nativeControls={false}
          />

          {/* ---------------------------------------- */}
          {/* CUSTOM VIDEO CONTROLS */}
          {/* ---------------------------------------- */}

          <View style={styles.videoControls}>
            {/* PLAY / PAUSE */}

            <Pressable
              onPress={togglePlayPause}
              style={({ pressed }) => [styles.playButton, pressed && styles.playButtonPressed]}
            >
              <Text style={styles.playButtonText}>{isPlaying ? "⏸" : "▶"}</Text>
            </Pressable>

            {/* VIDEO TIME */}

            <Text style={styles.videoTime}>{formatTime(currentTime)}</Text>

            <Text style={styles.timeSeparator}>/</Text>

            <Text style={styles.videoDuration}>16:00</Text>
          </View>
        </View>

        {/* ------------------------------------------ */}
        {/* CHECKPOINT QUESTION */}
        {/* ------------------------------------------ */}

        {showQuestion && currentCheckpoint && (
          <View style={styles.questionCard}>
            <Text style={styles.questionLabel}>QUICK CHECK</Text>

            <Text style={styles.question}>{currentCheckpoint.question}</Text>

            {/* -------------------------------------- */}
            {/* ANSWER OPTIONS */}
            {/* -------------------------------------- */}

            {currentCheckpoint.options.map((option) => {
              const isSelected = selectedAnswer === option;

              const isCorrect = option === currentCheckpoint.answer;

              let buttonStyle = styles.answerButton;

              // Wrong selected answer
              if (answered && isSelected && !isCorrect) {
                buttonStyle = styles.wrongAnswer;
              }

              // Correct selected answer
              if (answered && isSelected && isCorrect) {
                buttonStyle = styles.correctAnswer;
              }

              return (
                <Pressable
                  key={option}
                  onPress={() => checkAnswer(option)}
                  style={({ pressed }) => [buttonStyle, pressed && styles.answerPressed]}
                >
                  <Text style={styles.answerText}>{option}</Text>
                </Pressable>
              );
            })}

            {/* -------------------------------------- */}
            {/* FEEDBACK */}
            {/* -------------------------------------- */}

            {answered && (
              <View
                style={[
                  styles.feedbackCard,

                  selectedAnswer === currentCheckpoint.answer
                    ? styles.correctFeedback
                    : styles.wrongFeedback,
                ]}
              >
                <Text style={styles.feedbackTitle}>
                  {selectedAnswer === currentCheckpoint.answer ? "🎉 Correct!" : "❌ Not quite!"}
                </Text>

                <Text style={styles.feedbackText}>
                  {selectedAnswer === currentCheckpoint.answer
                    ? currentCheckpoint.explanation
                    : "Review what you just saw and try again."}
                </Text>
              </View>
            )}

            {/* -------------------------------------- */}
            {/* TRY AGAIN */}
            {/* -------------------------------------- */}

            {answered && selectedAnswer !== currentCheckpoint.answer && (
              <Pressable
                onPress={tryAgain}
                style={({ pressed }) => [styles.retryButton, pressed && styles.nextButtonPressed]}
              >
                <Text style={styles.nextButtonText}>TRY AGAIN</Text>
              </Pressable>
            )}

            {/* -------------------------------------- */}
            {/* CONTINUE */}
            {/* -------------------------------------- */}

            {answered && selectedAnswer === currentCheckpoint.answer && (
              <Pressable
                onPress={continueVideo}
                style={({ pressed }) => [styles.nextButton, pressed && styles.nextButtonPressed]}
              >
                <Text style={styles.nextButtonText}>
                  {checkpointIndex === checkpoints.length - 1
                    ? "COMPLETE ASSEMBLY →"
                    : "CONTINUE VIDEO →"}
                </Text>
              </Pressable>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

// --------------------------------------------------
// FORMAT VIDEO TIME
// --------------------------------------------------

function formatTime(seconds: number) {
  const totalSeconds = Math.floor(seconds);

  const minutes = Math.floor(totalSeconds / 60);

  const remainingSeconds = totalSeconds % 60;

  return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  // ------------------------------------------------
  // HEADER
  // ------------------------------------------------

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

  // ------------------------------------------------
  // CONTENT
  // ------------------------------------------------

  content: {
    paddingHorizontal: 24,
    paddingBottom: 50,
  },

  // ------------------------------------------------
  // PROGRESS
  // ------------------------------------------------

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
    height: "100%",
    backgroundColor: "#62CB00",
  },

  // ------------------------------------------------
  // INTRO
  // ------------------------------------------------

  introCard: {
    backgroundColor: "#F7F9FC",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 20,
    padding: 22,
    marginBottom: 18,
  },

  introIcon: {
    fontSize: 45,
    textAlign: "center",
    marginBottom: 10,
  },

  introTitle: {
    color: "#031738",
    fontSize: 23,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },

  introText: {
    color: "#031738",
    fontSize: 15,
    lineHeight: 23,
    textAlign: "center",
  },

  // ------------------------------------------------
  // VIDEO
  // ------------------------------------------------

  videoCard: {
    backgroundColor: "#000000",
    borderRadius: 18,
    overflow: "hidden",
    marginBottom: 20,
    paddingBottom: 12,
  },

  video: {
    width: "100%",
    height: 220,
    backgroundColor: "#000000",
  },

  // ------------------------------------------------
  // CUSTOM VIDEO CONTROLS
  // ------------------------------------------------

  videoControls: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingTop: 10,
  },

  playButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#000000",
    borderWidth: 1,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  playButtonPressed: {
    backgroundColor: "#F0B20D",
  },

  playButtonText: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "bold",
  },

  videoTime: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },

  timeSeparator: {
    color: "#FFFFFF",
    fontSize: 14,
    marginHorizontal: 5,
  },

  videoDuration: {
    color: "#FFFFFF",
    fontSize: 14,
  },

  // ------------------------------------------------
  // QUESTION
  // ------------------------------------------------

  questionCard: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 18,
    padding: 20,
    marginBottom: 20,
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

  // ------------------------------------------------
  // ANSWERS
  // ------------------------------------------------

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
    textAlign: "center",
  },

  wrongAnswer: {
    backgroundColor: "#555555",
    borderWidth: 1,
    borderColor: "#999999",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 10,
  },

  correctAnswer: {
    backgroundColor: "#62CB00",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 10,
  },

  // ------------------------------------------------
  // FEEDBACK
  // ------------------------------------------------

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

  // ------------------------------------------------
  // RETRY
  // ------------------------------------------------

  retryButton: {
    backgroundColor: "#000000",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 5,
    marginBottom: 10,
  },

  // ------------------------------------------------
  // NEXT
  // ------------------------------------------------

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

  // ------------------------------------------------
  // COMPLETED
  // ------------------------------------------------

  completedContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },

  completedIcon: {
    fontSize: 70,
    marginBottom: 20,
  },

  completedTitle: {
    color: "#031738",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
  },

  completedText: {
    color: "#031738",
    opacity: 0.7,
    fontSize: 15,
    lineHeight: 23,
    textAlign: "center",
    marginBottom: 25,
  },

  scoreCard: {
    width: "100%",
    backgroundColor: "#F1F9EA",
    borderWidth: 1,
    borderColor: "#62CB00",
    borderRadius: 18,
    padding: 20,
    alignItems: "center",
    marginBottom: 25,
  },

  scoreNumber: {
    color: "#031738",
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 5,
  },

  scoreLabel: {
    color: "#62CB00",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1.5,
  },
});
