import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useIsFocused } from "@react-navigation/native";

const STORAGE_KEY = "visits";

export default function Visits() {
  const router = useRouter();
  const isFocused = useIsFocused();
  const [tasks, setTasks] = useState<any[]>([]);
  const { newTask } = useLocalSearchParams<{ newTask?: string }>();

  // Load tasks from AsyncStorage
  const loadTasks = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) setTasks(JSON.parse(stored));
    } catch (e) {
      console.log("Error loading tasks", e);
    }
  };

  // Reload tasks on mount or focus
  useEffect(() => {
    if (isFocused) loadTasks();
  }, [isFocused]);

  // Show new task instantly
  useEffect(() => {
    if (newTask) {
      try {
        const parsedTask = JSON.parse(newTask);
        setTasks((prev) => {
          const exists = prev.some(
            (t) => t.taskName === parsedTask.taskName && t.date === parsedTask.date
          );
          if (exists) return prev;
          return [parsedTask, ...prev];
        });
      } catch (e) {
        console.log("Invalid task format", e);
      }
    }
  }, [newTask]);

  // Delete a task
  const deleteTask = (index: number) => {
    Alert.alert(
      "Delete Task",
      "Are you sure you want to delete this task?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            const updatedTasks = [...tasks];
            updatedTasks.splice(index, 1);
            setTasks(updatedTasks);
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks));
          },
        },
      ]
    );
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Client Visits</Text>
        </View>

        {/* Task List */}
        <FlatList
          data={tasks}
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={{ paddingTop: 20, paddingBottom: 80 }}
          renderItem={({ item, index }) => (
            <View style={styles.card}>
              <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                <View>
                  <Text style={styles.text}>📌 {item.taskName}</Text>
                  <Text style={styles.text}>📂 {item.type}</Text>
                  <Text style={styles.text}>📝 {item.notes}</Text>
                  <Text style={styles.text}>📅 {item.date}</Text>
                </View>

                {/* Delete Button */}
                <TouchableOpacity onPress={() => deleteTask(index)}>
                  <Ionicons name="trash" size={24} color="#ff4d4d" />
                </TouchableOpacity>
              </View>

              {item.image && <Image source={{ uri: item.image }} style={styles.image} />}
            </View>
          )}
        />

        {/* Floating Add Button */}
        <TouchableOpacity
          style={styles.fab}
          onPress={() => router.push("/profile/Task")}
        >
          <Ionicons name="add" size={32} color="#fff" />
        </TouchableOpacity>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 16,
    backgroundColor: "#c1d37eff",
    borderRadius: 20,
  },
  headerText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    alignSelf: "center",
  },
  card: {
    backgroundColor: "#b1d7f4ff",
    padding: 15,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 10,
  },
  text: {
    color: "#fff",
    fontSize: 16,
  },
  image: {
    width: 100,
    height: 100,
    marginTop: 10,
    borderRadius: 8,
  },
  fab: {
    position: "absolute",
    bottom: 24,
    right: 24,
    backgroundColor: "#3B82F6",
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
});
