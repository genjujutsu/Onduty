// Dashboard.tsx
import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Alert,
  Modal,
  Pressable,
} from "react-native";
import { MaterialCommunityIcons, FontAwesome5 } from "@expo/vector-icons";
import { router } from "expo-router";

// Flexible Card component
type CardProps = {
  title: string;
  value: string;
  icon?: React.ReactNode; // optional, can be JSX.Element, string, etc.
};

const Card: React.FC<CardProps> = ({ title, value, icon }) => (
  <View style={styles.card}>
    <Text style={styles.cardTitle}>{title}</Text>
    <View style={styles.cardContent}>
      {icon && <View style={{ marginRight: 10 }}>{icon}</View>}
      <Text style={styles.cardValue}>{value}</Text>
    </View>
  </View>
);

const Dashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [status, setStatus] = useState("Not Clocked In");
  const [currentTime, setCurrentTime] = useState("");
  const [hasNotification, setHasNotification] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [currentTask, setCurrentTask] = useState({
    title: "Task Title",
    description: "Task Description",
    status: "Pending",
    dueDate: "No Due Date",
  });

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, "0");
      const minutes = now.getMinutes().toString().padStart(2, "0");
      setCurrentTime(`${hours}:${minutes}`);
    };
    const timer = setInterval(updateTime, 60000);
    updateTime();
    return () => clearInterval(timer);
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setStatus("Working");
    setHasNotification(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setStatus("Not Clocked In");
    setHasNotification(true);
    setModalVisible(true);
  };

  const handleCheckIn = () => {
    Alert.alert("Client Check-in", "Client Check-in functionality goes here!");
  };

  // -----------------------------------------------------------
  // The modified functions to navigate with parameters
  // -----------------------------------------------------------
  const handleTaskCompleted = () => {
    setModalVisible(false);
    // Navigate to VisitScreen and pass the new status
    router.push({
      pathname: "/VisitScreen", // Fixed: Removed the leading slash
      params: { taskId: "123", taskStatus: "Completed" },
    });
  };

  const handleTaskIncomplete = () => {
    setModalVisible(false);
    // Navigate to VisitScreen and pass the new status
    router.push({
      pathname: "/VisitScreen", // Fixed: Removed the leading slash
      params: { taskId: "123", taskStatus: "Pending" },
    });
  };

  const handleTaskReschedule = () => {
    setModalVisible(false);
    // Navigate to VisitScreen and pass the new status
    router.push({
      pathname: "/VisitScreen", // Fixed: Removed the leading slash
      params: { taskId: "123", taskStatus: "In Process" },
    });
  };
  // -----------------------------------------------------------

  return (
    <View style={styles.container}>
      {/* Task Status Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <MaterialCommunityIcons name="close" size={24} color="#888" />
            </TouchableOpacity>

            <Text style={styles.modalHeader}>
              Hey User, is your Task Completed?
            </Text>

            <View style={styles.taskDetailsContainer}>
              <Text style={styles.taskTitle}>{currentTask.title}</Text>
              <Text style={styles.taskDueDate}>
                Due : {currentTask.dueDate}
              </Text>
            </View>

            <View style={styles.modalButtonContainer}>
              <Pressable
                style={[styles.modalButton, styles.buttonGreen]}
                onPress={handleTaskCompleted}
              >
                <Text style={styles.buttonTextWhite}>Yes</Text>
              </Pressable>

              <Pressable
                style={[styles.modalButton, styles.buttonRed]}
                onPress={handleTaskIncomplete}
              >
                <Text style={styles.buttonTextWhite}>No</Text>
              </Pressable>
            </View>

            <Pressable
              style={[styles.modalButton, styles.buttonYellow]}
              onPress={handleTaskReschedule}
            >
              <Text style={styles.buttonTextWhite}>Reschedule</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Header */}
      <View style={styles.header}>
        <View>
          <TouchableOpacity
            style={{ flexDirection: "row" }}
            onPress={() => {
              // Note: This path might also need to be adjusted based on your file structure
              router.push("/profile/Profile");
            }}
          >
            <Image
              source={require("../../assets/images/profile.jpg")}
              style={styles.profileImage}
            />
            <View>
              <Text style={styles.welcomeText}>Welcome</Text>
              <Text style={styles.subtitleText}>Lets start todays work</Text>
            </View>
          </TouchableOpacity>
        </View>
        <View style={styles.bellContainer}>
          <MaterialCommunityIcons
            name="bell-outline"
            size={24}
            color={hasNotification ? "#6A5ACD" : "gray"}
          />
          {hasNotification && <View style={styles.notificationBadge} />}
        </View>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <Card
          title="Total Tasks Completed"
          value="4"
          icon={<FontAwesome5 name="check-circle" size={24} color="#6A5ACD" />}
        />
        <Card
          title="Total Client Visits"
          value="3"
          icon={<FontAwesome5 name="handshake" size={24} color="#6A5ACD" />}
        />
      </View>

      {/* Clock */}
      <Text style={styles.clockText}>{currentTime}</Text>

      {/* Login/Logout Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.button,
            isLoggedIn ? styles.activeButton : styles.disabledButton,
          ]}
          onPress={handleLogin}
          disabled={isLoggedIn}
        >
          <Text style={styles.buttonText}>Log In</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.button,
            !isLoggedIn ? styles.activeButton : styles.disabledButton,
          ]}
          onPress={handleLogout}
          disabled={!isLoggedIn}
        >
          <Text style={styles.buttonText}>Log Out</Text>
        </TouchableOpacity>
      </View>

      {/* Status Card */}
      <View style={styles.statusCard}>
        <Text style={styles.statusTitle}>Status</Text>
        <View style={styles.statusContent}>
          <View
            style={[
              styles.statusIndicator,
              isLoggedIn ? styles.statusWorking : styles.statusNotWorking,
            ]}
          />
          <View>
            <Text style={styles.statusText}>{status}</Text>
            <Text style={styles.statusSubtext}>
              {isLoggedIn
                ? "You are currently on clock"
                : "You are currently clocked out"}
            </Text>
          </View>
        </View>
      </View>

      {/* Map Section */}
      <View style={styles.mapContainer}>
        <View style={styles.mapHeader}>
          <Text style={styles.mapTitle}>Your Location</Text>
          <Text style={styles.mapTitle}>Citrux Health</Text>
        </View>
        <View style={styles.mapPlaceholder}>
          <Image
            source={require("../../assets/images/map.jpg")}
            style={styles.mapImage}
          />
          <Text style={styles.mapPlaceholderText}>
            Tap Client Check-in to show your location
          </Text>
        </View>
      </View>

      {/* Client Check-in Button */}
      <TouchableOpacity style={styles.checkInButton} onPress={handleCheckIn}>
        <Text style={styles.checkInButtonText}>Client Check-in</Text>
      </TouchableOpacity>

      {/* Navigate to Visits with currentTask */}
    </View>
  );
};

// Keep all your existing styles (omitted here for brevity, use the previous styles)

// Keep your existing styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5", padding: 20 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 40,
  },
  profileImage: { width: 50, height: 50, borderRadius: 25, marginRight: 10 },
  welcomeText: { fontSize: 20, fontWeight: "bold" },
  subtitleText: { color: "#888" },
  bellContainer: { marginLeft: "auto", position: "relative" },
  notificationBadge: {
    position: "absolute",
    top: -2,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "red",
    borderWidth: 1.5,
    borderColor: "#F5F5F5",
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    width: "48%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: { color: "#888", marginBottom: 10 },
  cardContent: { flexDirection: "row", alignItems: "center", marginTop: 5 },
  cardValue: { fontSize: 24, fontWeight: "bold", marginLeft: 10 },
  clockText: {
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  button: {
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 30,
    width: "45%",
  },
  activeButton: { backgroundColor: "#6A5ACD" },
  disabledButton: { backgroundColor: "#D3D3D3" },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  statusCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusTitle: { color: "#888", marginBottom: 10 },
  statusContent: { flexDirection: "row", alignItems: "center" },
  statusIndicator: {
    width: 15,
    height: 15,
    borderRadius: 7.5,
    marginRight: 10,
  },
  statusWorking: { backgroundColor: "green" },
  statusNotWorking: { backgroundColor: "red" },
  statusText: { fontSize: 18, fontWeight: "bold" },
  statusSubtext: { color: "#888" },
  mapContainer: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mapHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  mapTitle: { fontWeight: "bold" },
  mapPlaceholder: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    backgroundColor: "#E0E0E0",
    justifyContent: "center",
    alignItems: "center",
  },
  mapImage: {
    width: "100%",
    height: "100%",
    borderRadius: 10,
    resizeMode: "cover",
    position: "absolute",
  },
  mapPlaceholderText: { color: "#888", textAlign: "center", zIndex: 1 },
  checkInButton: {
    backgroundColor: "#6A5ACD",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  checkInButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  // Modal styles remain unchanged
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalView: {
    width: 300,
    backgroundColor: "#333",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  closeButton: { position: "absolute", top: 10, right: 10 },
  modalHeader: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 10,
  },
  taskDetailsContainer: { alignItems: "center", marginBottom: 20 },
  taskTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
    marginBottom: 5,
  },
  taskDueDate: { color: "lightgray", fontSize: 16 },
  modalButtonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  modalButton: {
    borderRadius: 10,
    padding: 15,
    elevation: 2,
    width: "45%",
    alignItems: "center",
  },
  buttonGreen: { backgroundColor: "#32CD32" },
  buttonRed: { backgroundColor: "#FF4500" },
  buttonYellow: { backgroundColor: "#FFD700" },
  buttonTextWhite: { color: "white", fontWeight: "bold" },
});

export default Dashboard;
