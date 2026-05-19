import { StyleSheet, Text, View } from "react-native";
import YandexMap from "../components/YandexMap";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Yandex Map в Expo Router</Text>

      <View style={styles.mapBox}>
        <YandexMap
          apiKey="ad5d3527-e3ab-4c16-b74f-ff4ff1663146"
          lat={43.238949}
          lon={76.889709}
          zoom={13}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#0f172a",
  },
  title: {
    color: "white",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 16,
  },
  mapBox: {
    flex: 1,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#334155",
  },
});