import { useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
  Image,
} from "react-native";
import { BlurView } from "expo-blur";

export default function App() {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.container}>
      {/* Background content to blur */}
      <Image
        source={{ uri: "https://picsum.photos/400/800" }}
        style={StyleSheet.absoluteFill}
      />
      <Text style={styles.title}>Expo Blur + Modal Repro</Text>
      <Pressable style={styles.button} onPress={() => setVisible(true)}>
        <Text style={styles.buttonText}>Open Modal</Text>
      </Pressable>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setVisible(false)}
      >
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={() => setVisible(false)}
        >
          {/*
            BUG: On Android, this BlurView does NOT blur.
            - blurMethod="dimezisBlurView" requires a blurTarget ref,
              but BlurTargetView cannot wrap content outside the Modal
              (Modal renders in a separate native window).
            - Without blurTarget, it falls back to "none" (gray overlay).
            - In previous expo-blur versions, dimezisBlurView worked
              inside Modals without any blurTarget setup.
          */}
          <BlurView
            intensity={25}
            tint="dark"
            blurMethod="dimezisBlurView"
            style={StyleSheet.absoluteFill}
          />
        </Pressable>

        <View style={styles.drawer} pointerEvents="box-none">
          <Text style={styles.drawerText}>
            Drawer content — the backdrop should be blurred but it is not on
            Android.
          </Text>
          <Pressable
            style={styles.button}
            onPress={() => setVisible(false)}
          >
            <Text style={styles.buttonText}>Close</Text>
          </Pressable>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1a1a2e",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#4a90d9",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  drawer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    alignItems: "center",
    gap: 16,
  },
  drawerText: {
    fontSize: 16,
    textAlign: "center",
    color: "#333",
  },
});
