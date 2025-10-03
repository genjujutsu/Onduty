import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
} from "react-native";

const ProfileScreen = () => {
  const handleUpdateProfile = () => {
    console.log("Update Profile button pressed");
  };

  const handleLogOut = () => {
    console.log("Log Out button pressed");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
<Ionicons name="arrow-back-circle" size={30} color="#7A64C2" />

        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      {/* Profile Picture Section */}
      <View style={styles.profileSection}>
        <View style={styles.profileImageContainer}>
          <Image
            source={require("../../assets/images/profile.jpg")}
            style={styles.profileImage}
          />
          <TouchableOpacity style={styles.addIcon}>
<Ionicons name="arrow-back-circle" size={30} color="#7A64C2" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Profile Info Cards */}
      <View style={styles.infoCardsContainer}>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>User Name :</Text>
          <Text style={styles.infoValue}>Maryam Ann</Text>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>User Mail :</Text>
          <Text style={styles.infoValue}>abc@gmail.com</Text>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Mobile Number :</Text>
          <Text style={styles.infoValue}>8888888888</Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={styles.updateButton}
          onPress={handleUpdateProfile}
        >
          <Text style={styles.buttonText}>Update Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogOut}>
          <Text style={styles.buttonText}>Log Out</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EBEBEB" },
  header: { flexDirection: "row", alignItems: "center", padding: 16 },
  backButton: { paddingRight: 10 },
  headerTitle: { fontSize: 24, fontWeight: "bold", color: "#55448C" },
  profileSection: { alignItems: "center", marginVertical: 20 },
  profileImageContainer: { position: "relative", width: 120, height: 120 },
  profileImage: {
    width: "100%",
    height: "100%",
    borderRadius: 60,
    borderWidth: 2,
    borderColor: "#7A64C2",
  },
  addIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#fff",
    borderRadius: 15,
  },
  infoCardsContainer: { marginHorizontal: 20 },
  infoCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  infoLabel: { fontSize: 14, color: "#8A8A8A", marginBottom: 5 },
  infoValue: { fontSize: 16, color: "#333", fontWeight: "bold" },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginHorizontal: 20,
    marginTop: "auto",
    marginBottom: 20,
  },
  updateButton: {
    backgroundColor: "#7A64C2",
    borderRadius: 25,
    paddingVertical: 15,
    width: "45%",
    alignItems: "center",
  },
  logoutButton: {
    backgroundColor: "#7A64C2",
    borderRadius: 25,
    paddingVertical: 15,
    width: "45%",
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});

export default ProfileScreen;
