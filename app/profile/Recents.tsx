import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import type { RootStackParamList } from "./Navigation";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

// Corrected type name for clarity
type RecentsScreenProps = NativeStackScreenProps<RootStackParamList, "Recents">;

const RecentsScreen: React.FC<RecentsScreenProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Icon name="arrow-left-circle" size={30} color="#7A64C2" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Recent</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      {/* Information Card */}
      <View style={styles.infoCard}>
        <Text style={styles.infoText}>Client Name</Text>
        <Text style={styles.infoText}>Purpose</Text>
        <Text style={styles.infoText}>Notes</Text>
      </View>

      {/* Navigation Bar */}
      <View style={styles.navBar}>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="view-dashboard" size={24} color="#8A8A8A" />
          <Text style={styles.navText}>Dashboard</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="file-document" size={24} color="#8A8A8A" />
          <Text style={styles.navText}>Visits</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navItem, styles.activeNavItem]}>
          <Icon name="file-document" size={24} color="#55448C" />
          <Text style={[styles.navText, styles.activeNavText]}>Reports</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="handshake" size={24} color="#8A8A8A" />
          <Text style={styles.navText}>Clients</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EBEBEB",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#55448C",
    flex: 1,
    textAlign: "center",
  },
  headerPlaceholder: {
    width: 40, // To align the title in the center by occupying the same space as the back button
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    marginHorizontal: 20,
    marginTop: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  infoText: {
    fontSize: 16,
    color: "#333",
    marginBottom: 10,
  },
  navBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#FFFFFF",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#D3D3D3",
    marginTop: "auto", // Pushes the nav bar to the bottom
  },
  navItem: {
    alignItems: "center",
  },
  navText: {
    fontSize: 12,
    color: "#8A8A8A",
    marginTop: 4,
  },
  activeNavItem: {},
  activeNavText: {
    color: "#55448C",
    fontWeight: "bold",
  },
});

export default RecentsScreen;
