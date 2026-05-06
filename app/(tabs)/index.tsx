// app/(tabs)/index.tsx

import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";


const placeholderImage = require("../../assets/images/react-logo.png");

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={placeholderImage} style={styles.image} />
        <Text style={styles.text}>Home</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#fff",
    paddingTop: 50,
  },

  image: {
    width: 300,
    height: 200,
    borderRadius: 10,
  },

  imageContainer: {
    alignItems: "center",
  },

  text: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 20,
    color: "#333",
  },
});
