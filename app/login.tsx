import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useColorScheme } from "@/hooks/use-color-scheme";
import {
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity
} from "react-native";

export default function LoginScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ThemedView style={styles.content}>
        <ThemedText style={styles.title}>Barber Shop</ThemedText>
        <ThemedText style={styles.subtitle}>Login to your account</ThemedText>

        <TextInput
          style={[
            styles.input,
            {
              color: isDark ? "#fff" : "#000",
              borderColor: isDark ? "#444" : "#ddd",
              backgroundColor: isDark ? "#1a1a1a" : "#f5f5f5",
            },
          ]}
          placeholder="Email"
          placeholderTextColor={isDark ? "#888" : "#999"}
        />

        <TextInput
          style={[
            styles.input,
            {
              color: isDark ? "#fff" : "#000",
              borderColor: isDark ? "#444" : "#ddd",
              backgroundColor: isDark ? "#1a1a1a" : "#f5f5f5",
            },
          ]}
          placeholder="Password"
          placeholderTextColor={isDark ? "#888" : "#999"}
          secureTextEntry
        />

        <TouchableOpacity style={styles.loginButton}>
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>

        <Text style={[styles.signupText, { color: isDark ? "#888" : "#666" }]}>
          Don't have an account? <Text style={styles.signupLink}>Sign up</Text>
        </Text>
      </ThemedView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 30,
    textAlign: "center",
    opacity: 0.7,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  loginButton: {
    backgroundColor: "#007AFF",
    height: 50,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  signupText: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 14,
  },
  signupLink: {
    color: "#007AFF",
    fontWeight: "bold",
  },
});
