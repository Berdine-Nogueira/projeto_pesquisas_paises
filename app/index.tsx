import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";

export default function Home() {
  return (
    <SafeAreaView style={styles.container}>
      
      <View style={styles.topDecoration} />
      <View style={styles.bottomDecoration} />

      
      <View style={styles.iconCircle}>
        <Ionicons name="mail-outline" size={20} color="#fff" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Messages & Chat</Text>
        <View style={styles.titleLine} />

        <View style={styles.topRow}>
          <Text style={styles.markRead}>Mark all read</Text>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text style={styles.sort}>Sort by time</Text>
            <Feather name="chevron-down" size={16} color="#4F46E5" />
          </View>
        </View>

        {contacts.map((item, index) => (
          <View key={index} style={styles.card}>
            <Image source={{ uri: item.avatar }} style={styles.avatar} />

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.message}>{item.message}</Text>
            </View>

            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.time}>{item.time}</Text>

              {item.unread > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.unread}</Text>
                </View>
              )}
            </View>
          </View>
        ))}

        <View style={{ height: 120 }} />
      </ScrollView>

      
      <View style={styles.bottomBar}>
        <View style={styles.tabItem}>
          <Ionicons name="home-outline" size={20} color="#6B7280" />
          <Text style={styles.tabText}>Home</Text>
        </View>

        <View style={styles.tabItem}>
          <Ionicons name="chatbubble-outline" size={20} color="#4F46E5" />
          <Text style={[styles.tabText, { color: "#4F46E5" }]}>Chat</Text>
        </View>

        <View style={styles.tabItem}>
          <Ionicons name="mail-outline" size={20} color="#6B7280" />
          <Text style={styles.tabText}>Mail</Text>
        </View>

        <View style={styles.tabItem}>
          <Ionicons name="person-outline" size={20} color="#6B7280" />
          <Text style={styles.tabText}>Profile</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const contacts = [
  { name: "Claudia Alves", message: "Do more of what you love.", time: "3m ago", unread: 3, avatar: "https://i.pravatar.cc/150?img=1" },
  { name: "Dani Martinez", message: "Do your own thing.", time: "5m ago", unread: 1, avatar: "https://i.pravatar.cc/150?img=2" },
  { name: "Kimberly Nguyen", message: "Kindness is beautiful.", time: "1h ago", unread: 2, avatar: "https://i.pravatar.cc/150?img=3" },
  { name: "Mariana Napolitani", message: "Live your purpose.", time: "2h ago", unread: 1, avatar: "https://i.pravatar.cc/150?img=4" },
  { name: "Olivia Wilson", message: "You got this.", time: "5h ago", unread: 0, avatar: "https://i.pravatar.cc/150?img=5" },
  { name: "Rachelle Beaudry", message: "You're wonderful.", time: "Yesterday", unread: 0, avatar: "https://i.pravatar.cc/150?img=6" },
  { name: "Soo Jin Ae", message: "Keep it simple.", time: "Yesterday", unread: 0, avatar: "https://i.pravatar.cc/150?img=7" },
  { name: "Lucas Pereira", message: "Stay focused.", time: "2d ago", unread: 4, avatar: "https://i.pravatar.cc/150?img=8" },
  { name: "Emma Johnson", message: "Let’s talk soon.", time: "2d ago", unread: 0, avatar: "https://i.pravatar.cc/150?img=9" },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 20,
  },

  topDecoration: {
    position: "absolute",
    top: -80,
    left: -80,
    width: 200,
    height: 200,
    backgroundColor: "#4F46E5",
    borderRadius: 100,
  },

  bottomDecoration: {
    position: "absolute",
    bottom: -60,
    right: -60,
    width: 180,
    height: 180,
    backgroundColor: "#4F46E5",
    borderRadius: 90,
  },

  iconCircle: {
    position: "absolute",
    top: 60,
    left: 30,
    width: 45,
    height: 45,
    backgroundColor: "#4F46E5",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },

  title: {
    fontSize: 24,
    fontWeight: "600",
    marginTop: 80,
    alignSelf: "center",
  },

  titleLine: {
    width: 120,
    height: 2,
    backgroundColor: "#4F46E5",
    alignSelf: "center",
    marginVertical: 10,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  markRead: {
    color: "#6B7280",
  },

  sort: {
    color: "#4F46E5",
    marginRight: 4,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },

  name: {
    fontWeight: "600",
    fontSize: 15,
  },

  message: {
    color: "#6B7280",
    marginTop: 3,
    fontSize: 13,
  },

  time: {
    fontSize: 12,
    color: "#9CA3AF",
  },

  badge: {
    backgroundColor: "#4F46E5",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: 5,
  },

  badgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },

  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    elevation: 20,
  },

  tabItem: {
    alignItems: "center",
  },

  tabText: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 3,
  },
});