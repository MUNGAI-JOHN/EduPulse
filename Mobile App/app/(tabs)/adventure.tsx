import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const scenes = [
  {
    id: 1,
    icon: "🚗",
    title: "Build Your Own Smart Car",
    description: "Build the Smart Car and master the ESP32.",
    unlocked: true,
  },
  {
    id: 2,
    icon: "🛣️",
    title: "Leave for Celestia Canyons",
    description: "Learn how to control the movement of your Smart Car.",
    unlocked: false,
  },
  {
    id: 3,
    icon: "🌲",
    title: "Through the Dark Forest",
    description: "Illuminate the forest and control light brightness.",
    unlocked: false,
  },
  {
    id: 4,
    icon: "☄️",
    title: "Across the Starfall",
    description: "Use sensors and teach the Smart Car to avoid obstacles.",
    unlocked: false,
  },
  {
    id: 5,
    icon: "🏔️",
    title: "Crossing the Sky-reaching Cliff",
    description: "Master intelligent line patrol.",
    unlocked: false,
  },
  {
    id: 6,
    icon: "🎵",
    title: "Pacify the Monster",
    description: "Make the Smart Car play music.",
    unlocked: false,
  },
  {
    id: 7,
    icon: "📡",
    title: "To the Abyss",
    description: "Control the Smart Car using remote and wireless methods.",
    unlocked: false,
  },
];

export default function AdventureScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
        >
          <Text style={styles.backText}>←</Text>
        </Pressable>

        <View style={styles.headerText}>
          <Text style={styles.eyebrow}>SMART CAR</Text>

          <Text style={styles.title}>Adventure</Text>

          <Text style={styles.subtitle}>7 Scenes</Text>
        </View>
      </View>

      {/* Adventure Map */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.sceneList}>
        {scenes.map((scene, index) => (
          <View key={scene.id}>
            <Pressable
              disabled={!scene.unlocked}
              onPress={() => {
                if (scene.id === 1) {
                  router.push("/scene1");
                }
              }}
              style={({ pressed }) => [
                styles.sceneCard,

                !scene.unlocked && styles.lockedCard,

                pressed && scene.unlocked && styles.sceneCardPressed,
              ]}
            >
              {/* Scene Number */}
              <View style={[styles.sceneNumber, !scene.unlocked && styles.lockedNumber]}>
                <Text style={styles.sceneNumberText}>{scene.id}</Text>
              </View>

              {/* Icon */}
              <View style={[styles.iconContainer, !scene.unlocked && styles.lockedIconContainer]}>
                <Text style={styles.sceneIcon}>{scene.unlocked ? scene.icon : "🔒"}</Text>
              </View>

              {/* Text */}
              <View style={styles.sceneInfo}>
                <Text style={[styles.sceneTitle, !scene.unlocked && styles.lockedText]}>
                  {scene.title}
                </Text>

                <Text style={[styles.sceneDescription, !scene.unlocked && styles.lockedText]}>
                  {scene.description}
                </Text>

                <Text style={[styles.sceneStatus, !scene.unlocked && styles.lockedText]}>
                  {scene.unlocked ? "START SCENE" : "Complete previous scene"}
                </Text>
              </View>
            </Pressable>

            {/* Connection line */}
            {index < scenes.length - 1 && <View style={styles.connectionLine} />}
          </View>
        ))}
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

  backButtonPressed: {
    backgroundColor: "#F0B20D",
  },

  backText: {
    color: "#FFFFFF",
    fontSize: 25,
  },

  headerText: {
    flex: 1,
  },

  eyebrow: {
    color: "#62CB00",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 2,
  },

  title: {
    color: "#031738",
    fontSize: 30,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#031738",
    opacity: 0.6,
    fontSize: 14,
    marginTop: 2,
  },

  sceneList: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },

  sceneCard: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "#FFFFFF",

    borderWidth: 1,
    borderColor: "#E5E7EB",

    borderRadius: 18,

    padding: 16,

    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 4,

    elevation: 2,
  },

  sceneCardPressed: {
    borderColor: "#F0B20D",
    backgroundColor: "#FFFDF5",
  },

  lockedCard: {
    backgroundColor: "#F5F6F8",
    opacity: 0.65,
  },

  sceneNumber: {
    width: 32,
    height: 32,

    borderRadius: 16,

    backgroundColor: "#62CB00",

    alignItems: "center",
    justifyContent: "center",

    marginRight: 10,
  },

  lockedNumber: {
    backgroundColor: "#D1D5DB",
  },

  sceneNumberText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },

  iconContainer: {
    width: 52,
    height: 52,

    borderRadius: 14,

    backgroundColor: "#F1F9EA",

    alignItems: "center",
    justifyContent: "center",

    marginRight: 14,
  },

  lockedIconContainer: {
    backgroundColor: "#E5E7EB",
  },

  sceneIcon: {
    fontSize: 27,
  },

  sceneInfo: {
    flex: 1,
  },

  sceneTitle: {
    color: "#031738",
    fontSize: 16,
    fontWeight: "bold",
    lineHeight: 21,
  },

  sceneDescription: {
    color: "#031738",
    opacity: 0.65,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 4,
  },

  sceneStatus: {
    color: "#62CB00",
    fontSize: 11,
    fontWeight: "bold",
    marginTop: 8,
  },

  lockedText: {
    color: "#6B7280",
  },

  connectionLine: {
    width: 3,
    height: 22,

    backgroundColor: "#62CB00",

    alignSelf: "center",
  },
});
