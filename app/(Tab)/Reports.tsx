import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

// Task type
interface Task {
  id: string;
  title: string;
  status: string;
  dueDate: string;
}

const ReportScreen = () => {
  const [clientName, setClientName] = useState("");
  const [purpose, setPurpose] = useState("");
  const [notes, setNotes] = useState("");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [recentReports, setRecentReports] = useState<Task[]>([]); // ✅ fixed initialization

  // Open gallery
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  // Open camera
  const openCamera = async () => {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const handleSubmit = () => {
    if (!clientName.trim()) {
      Alert.alert("Error", "Client name is required.");
      return;
    }

    const newReport: Task = {
      id: Math.random().toString(),
      title: clientName,
      dueDate: new Date().toISOString(),
      status: "Completed",
    };

    const updatedReports = [newReport, ...recentReports];
    setRecentReports(updatedReports);

    Alert.alert("Success", "Report submitted successfully!");

    setClientName("");
    setPurpose("");
    setNotes("");
    setSelectedImage(null);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Report</Text>
          <TouchableOpacity>

<Ionicons name="arrow-back-circle" size={30} color="#7A64C2" />
          </TouchableOpacity>
        </View>

        {/* Input Fields */}
        <View style={styles.inputSection}>
          <TextInput
            style={styles.input}
            placeholder="Client Name"
            placeholderTextColor="#A9A9A9"
            value={clientName}
            onChangeText={setClientName}
          />
          <TextInput
            style={styles.input}
            placeholder="Purpose"
            placeholderTextColor="#A9A9A9"
            value={purpose}
            onChangeText={setPurpose}
          />
          <TextInput
            style={[styles.input, styles.notesInput]}
            placeholder="Notes"
            placeholderTextColor="#A9A9A9"
            multiline
            textAlignVertical="top"
            value={notes}
            onChangeText={setNotes}
          />
        </View>

        {/* Media Buttons */}
        <View style={styles.mediaButtonsContainer}>
          <TouchableOpacity style={styles.mediaButton} onPress={openCamera}>
            <Text style={{ color: "white", fontSize: 20 }}>📷</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.mediaButton} onPress={pickImage}>
            <Text style={{ color: "white", fontSize: 20 }}>📁</Text>
          </TouchableOpacity>
        </View>

        {selectedImage && (
          <Image
            source={{ uri: selectedImage }}
            style={{
              width: 200,
              height: 200,
              marginTop: 20,
              alignSelf: "center",
            }}
          />
        )}

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Add Task</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EBEBEB" },
  header: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#D3D3D3",
  },
  headerTitle: {
    flex: 1,
    fontSize: 24,
    fontWeight: "bold",
    color: "#55448C",
    textAlign: "center",
    marginRight: 24,
  },
  inputSection: { paddingHorizontal: 20, marginTop: 20 },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
    color: "#333",
  },
  notesInput: { height: 150 },
  mediaButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 20,
    marginTop: 10,
  },
  mediaButton: {
    backgroundColor: "#55448C",
    borderRadius: 12,
    padding: 20,
    width: "45%",
    alignItems: "center",
    justifyContent: "center",
  },
  submitButton: {
    backgroundColor: "#7A64C2",
    borderRadius: 25,
    paddingVertical: 15,
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 20,
    alignItems: "center",
  },
  submitButtonText: { color: "#FFFFFF", fontSize: 18, fontWeight: "bold" },
});

export default ReportScreen;
