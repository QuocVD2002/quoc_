import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* 1. StatusBar trong suốt đồng bộ với Profile */}
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* 2. Header màu xanh chứa thông tin chào hỏi (Trống để chờ logic) */}
      <View style={styles.blueHeader}>
        <SafeAreaView>
          <View style={styles.headerContent}>
            <Text style={styles.welcomeText}>Welcome back,</Text>
            {/* Chỗ này sau này sẽ là {user.name} */}
            <Text style={styles.userNamePlaceholder}>...</Text>
          </View>
        </SafeAreaView>
      </View>

      {/* 3. Nội dung cuộn bên dưới */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* ===== THỐNG KÊ (STATS) ===== */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={[styles.iconBox, { backgroundColor: "#eff6ff" }]}>
              <Ionicons name="folder-outline" size={24} color="#2563eb" />
            </View>
            <Text style={styles.statValue}>0</Text>
            <Text style={styles.statLabel}>Projects</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.iconBox, { backgroundColor: "#f0fdf4" }]}>
              <Ionicons name="checkmark-circle-outline" size={24} color="#22c55e" />
            </View>
            <Text style={styles.statValue}>0</Text>
            <Text style={styles.statLabel}>Test Cases</Text>
          </View>
        </View>

        {/* ===== TIẾN ĐỘ (PROGRESS OVERVIEW) ===== */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Ionicons name="trending-up-outline" size={22} color="#a855f7" />
            <Text style={styles.sectionTitle}>Progress Overview</Text>
          </View>
          <View style={styles.emptyContent}>
            <Text style={styles.emptyText}>No projects assigned yet</Text>
          </View>
        </View>

        {/* ===== NHIỆM VỤ (PRIORITY TASKS) ===== */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Ionicons name="alert-circle-outline" size={22} color="#ef4444" />
            <Text style={styles.sectionTitle}>Priority Tasks</Text>
          </View>
          <View style={styles.emptyContent}>
            <Text style={styles.emptyText}>No priority tasks today</Text>
          </View>
        </View>

        {/* Khoảng đệm cuối để không bị menu hệ thống che */}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  blueHeader: {
    backgroundColor: "#2563eb",
    paddingBottom: 24,
    paddingHorizontal: 16,
  },
  headerContent: {
    paddingTop: Platform.OS === "android" ? 40 : 10,
  },
  welcomeText: {
    color: "rgba(255, 255, 255, 0.8)",
    fontSize: 16,
    fontWeight: "500",
  },
  userNamePlaceholder: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "700",
    marginTop: 4,
  },
  content: {
    padding: 16,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
    marginTop: -10, // Đẩy nhẹ stats card lên để dính vào header xanh
  },
  statCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconBox: {
    padding: 10,
    borderRadius: 12,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1e293b",
  },
  statLabel: {
    fontSize: 13,
    color: "#64748b",
  },
  sectionCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1e293b",
  },
  emptyContent: {
    paddingVertical: 20,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    color: "#94a3b8",
  },
});