import React, { useState } from "react";
import {
  View,
  TextInput,
  Button,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "visits";

export default function Task() {
  const router = useRouter();

  const [taskName, setTaskName] = useState("");
  const [type, setType] = useState("");
  const [notes, setNotes] = useState("");
  const [date, setDate] = useState(new Date());
  const [showDate, setShowDate] = useState(false);
  const [imageUri, setImageUri] = useState<string | null>(null);

  // Open camera
  const openCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      alert("Camera permission is required");
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      quality: 0.7,
      base64: false,
    });
    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  // Pick from gallery
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      alert("Gallery permission is required");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      quality: 0.7,
      base64: false,
    });
    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  // Save task and go back to Visits
  const handleSave = async () => {
    const newTask = {
      taskName,
      type,
      notes,
      date: date.toDateString(),
      image: imageUri,
    };

    try {
      // Save to AsyncStorage
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      const tasks = stored ? JSON.parse(stored) : [];
      const updatedTasks = [newTask, ...tasks];
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks));

      // Navigate back to Visits screen
      router.push({
        pathname: "/VisitScreen", // Make sure this matches your Visits.tsx path
        params: { newTask: JSON.stringify(newTask) },
      });
    } catch (e) {
      console.log("Error saving task", e);
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => {
                if (router.canGoBack()) router.back();
                else router.replace("/VisitScreen");
              }}
            >
              <Ionicons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
            <Text style={styles.headerText}>New Task</Text>
          </View>

          {/* Task Inputs */}
          <TextInput
            placeholder="Task Name"
            placeholderTextColor="#888"
            value={taskName}
            onChangeText={setTaskName}
            style={styles.input}
          />
          <TextInput
            placeholder="Type"
            placeholderTextColor="#888"
            value={type}
            onChangeText={setType}
            style={styles.input}
          />
          <TextInput
            placeholder="Notes"
            placeholderTextColor="#888"
            value={notes}
            onChangeText={setNotes}
            style={styles.input}
          />

          {/* Date Picker */}
          <TouchableOpacity
            onPress={() => setShowDate(true)}
            style={styles.datePicker}
          >
            <Text style={{ color: "#fff" }}>
              📅 Select Due Date: {date.toDateString()}
            </Text>
          </TouchableOpacity>

          {showDate && (
            <DateTimePicker
              value={date}
              mode="date"
              display="default"
              onChange={(event, selectedDate) => {
                setShowDate(false);
                if (selectedDate) setDate(selectedDate);
              }}
            />
          )}

          {/* Camera & Gallery buttons */}
          <View style={styles.imageButtons}>
            <Button title="📷 Camera" onPress={openCamera} />
            <Button title="📂 Gallery" onPress={pickImage} />
          </View>

          {/* Preview selected image */}
          {imageUri && (
            <Image source={{ uri: imageUri }} style={styles.imagePreview} />
          )}

          {/* Save Button */}
          <Button title="Save Task" color="#3B82F6" onPress={handleSave} />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#000" },
  header: { flexDirection: "row", marginBottom: 30, alignItems: "center" },
  headerText: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "bold",
    marginLeft: 20,
  },
  input: {
    backgroundColor: "#333",
    color: "#fff",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },
  datePicker: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  imageButtons: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  imagePreview: {
    width: 120,
    height: 120,
    alignSelf: "center",
    marginBottom: 20,
    borderRadius: 10,
  },
});
