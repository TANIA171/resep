import { useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const DetailResep = () => {
  const { id } = useLocalSearchParams();
  return (
    <View>
      <Text> Detail Resep id </Text>
    </View>
  );
};

export default DetailResep;
