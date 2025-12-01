import React, { useRef } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";
import {
  KeyboardAwareScrollView,
  KeyboardAwareScrollViewRef,
} from "react-native-keyboard-controller";

export default function SimpleForm() {
  const scrollViewRef = useRef<KeyboardAwareScrollViewRef>(null);

  const handleSubmit = () => {
    scrollViewRef.current?.scrollTo({ x: 0, y: 0, animated: true });
    console.log("Form submitted!");
  };

  return (
    <KeyboardAwareScrollView
      ref={scrollViewRef}
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      keyboardShouldPersistTaps="handled"
      bottomOffset={20}
    >
      <View style={styles.inputContainer}>
        <TextInput style={styles.input} placeholder="Nom" />
        <TextInput
          style={styles.input}
          placeholder="Email"
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder="Mot de passe"
          secureTextEntry
        />
        <Button title="Envoyer" onPress={handleSubmit} />
      </View>
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  contentContainer: { padding: 20 },
  inputContainer: { flex: 1, justifyContent: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
});
