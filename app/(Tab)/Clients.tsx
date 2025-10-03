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
  // Import Platform for better permission handling clarity
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";

const AddClientScreen = () => {
  const [clientName, setClientName] = useState("");
  const [location, setLocation] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [selectedImage, setSelectedImage] = useState(null); // Use null for no image

  // Open gallery
  const pickImage = async () => {
    // NOTE: Permissions checks should be added here for a robust app (see my previous answer).

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    // FIX: Ensure it wasn't cancelled AND that the assets array exists and has an item.
    if (!result.canceled && result.assets && result.assets.length > 0) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  // Open camera
  const openCamera = async () => {
    // NOTE: Permissions checks should be added here for a robust app (see my previous answer).

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    // FIX: Ensure it wasn't cancelled AND that the assets array exists and has an item.
    if (!result.canceled && result.assets && result.assets.length > 0) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const handleSaveClient = () => {
    if (!clientName || !location || !pinCode) {
      Alert.alert("Error", "Please fill all fields!");
      return;
    }
    // Logic to save data (e.g., API call, local storage) would go here
    Alert.alert("Success", `Client "${clientName}" saved successfully!`);

    // Clear the form fields
    setClientName("");
    setLocation("");
    setPinCode("");
    setSelectedImage(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Add Client</Text>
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
          placeholder="Location"
          placeholderTextColor="#A9A9A9"
          value={location}
          onChangeText={setLocation}
        />
        <TextInput
          style={styles.input}
          placeholder="Pin Code"
          placeholderTextColor="#A9A9A9"
          keyboardType="numeric"
          value={pinCode}
          onChangeText={setPinCode}
          // Added a maxLength for typical pin codes (e.g., 6 digits)
          maxLength={10}
        />
      </View>

      {/* Map / Profile Image Display */}
      <View style={styles.mapContainer}>
        {selectedImage ? (
          <Image
            source={{ uri: selectedImage }}
            style={styles.mapImage}
            resizeMode="cover"
          />
        ) : (
          <Image
            // NOTE: Ensure this path is correct for your project
            source={require("../../assets/images/profile.jpg")}
            style={styles.mapImage}
            resizeMode="cover"
          />
        )}
      </View>

      {/* Media Buttons */}
      <View style={styles.mediaButtonsContainer}>
        <TouchableOpacity style={styles.mediaButton} onPress={openCamera}>
          {/* FIX: Using correct Ionicons component and name */}
          <Ionicons name="camera-outline" size={30} color="#55448C" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.mediaButton} onPress={pickImage}>
          {/* FIX: Using correct Ionicons component and name */}
          <Ionicons name="image-outline" size={30} color="#55448C" />
        </TouchableOpacity>
      </View>

      {/* Save Client Button */}
      <TouchableOpacity
        style={styles.saveClientButton}
        onPress={handleSaveClient}
      >
        <Text style={styles.saveClientButtonText}>Save Client</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EBEBEB" },
  header: { padding: 16, justifyContent: "center", alignItems: "center" },
  headerTitle: { fontSize: 24, fontWeight: "bold", color: "#55448C" },
  inputSection: { paddingHorizontal: 20, marginTop: 20 },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
    color: "#333",
  },
  mapContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    marginHorizontal: 20,
    marginTop: 10,
    height: 180,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  mapImage: { width: "100%", height: "100%", borderRadius: 12 },
  mediaButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 20,
    marginTop: 20,
  },
  mediaButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    width: "45%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  saveClientButton: {
    backgroundColor: "#7A64C2",
    borderRadius: 25,
    paddingVertical: 15,
    marginHorizontal: 20,
    marginTop: "auto",
    marginBottom: 20,
    alignItems: "center",
  },
  saveClientButtonText: { color: "#FFFFFF", fontSize: 18, fontWeight: "bold" },
  navBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#FFFFFF",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#D3D3D3",
  },
  navItem: { alignItems: "center" },
  navText: { fontSize: 12, color: "#8A8A8A", marginTop: 4 },
  activeNavItem: {},
  activeNavText: { color: "#55448C", fontWeight: "bold" },
});

export default AddClientScreen;
