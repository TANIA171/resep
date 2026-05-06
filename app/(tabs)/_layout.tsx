import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";

const tablayout = () => {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: "#63f19cff",
      tabBarInactiveTintColor: "#1d6a36ff",
      tabBarStyle: {
        backgroundColor: "cyan",
        borderTopColor: "green",
        borderWidth: 1,
        paddingBottom: 12,
        paddingTop: 10,
      }

    }}>

      <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: ({ color, size }) => (<Ionicons name="home" size={size} color={color} />), }} />
      <Tabs.Screen name="resep" options={{ title: "Resep", tabBarIcon: ({ color, size }) => (<Ionicons name="book" size={size} color={color} />), }} />
      <Tabs.Screen name="about" options={{ title: "About", tabBarIcon: ({ color, size }) => (<Ionicons name="information-circle" size={size} color={color} />), }} />
    </Tabs>
  );
};

export default tablayout;
