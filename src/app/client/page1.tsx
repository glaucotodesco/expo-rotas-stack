import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Page1() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Page 1</Text>
      <Text style={styles.subtitle}>Page 1</Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push("/professional/page2")}
      >
        <Text style={styles.buttonText}>Page 2</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={() => router.push("/page3")}>
        <Text style={styles.buttonText}>Page 3</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#b7bdc0", // Azul claro
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#0da014",
  },
  button: {
    width: 250, // largura fixa
    height: 50, // altura fixa
    backgroundColor: "#2563EB",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 8,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
