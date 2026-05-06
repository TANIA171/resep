import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLOR } from "../constants/color";


const Header = () => {
  const router = useRouter();
  return (
    <View style={styles.Header}>
      <TouchableOpacity onPress={() => router.back()}>
        <Ionicons name="arrow-back" color={COLOR.Active} />
      </TouchableOpacity>
      <Text>Resep-app</Text>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
  Header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: "auto",
    padding: 16,
  }
})