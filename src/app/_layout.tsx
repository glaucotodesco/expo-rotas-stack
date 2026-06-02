import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="client/index" options={{ title: "Cliente" }} />
      <Stack.Screen
        name="professional/index"
        options={{ title: "Profissional" }}
      />
      <Stack.Screen name="client/page1" options={{ title: "Page 1" }} />
      <Stack.Screen name="professional/page2" options={{ title: "Page 2" }} />
      <Stack.Screen name="page3" options={{ title: "Page 3" }} />
    </Stack>
  );
}
