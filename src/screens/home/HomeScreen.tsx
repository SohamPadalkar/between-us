import { View, Text, TouchableOpacity } from "react-native";
import { signOut } from "firebase/auth";
import { auth } from "../../services/firebase/config";

export default function HomeScreen({ navigation }: any) {
  const handleLogout = async () => {
    await signOut(auth);

    navigation.replace("Login");
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#0D1117",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text
        style={{
          color: "white",
          fontSize: 28,
          marginBottom: 20,
        }}
      >
        Welcome to Between Us ❤️
      </Text>

      <TouchableOpacity
        onPress={handleLogout}
        style={{
          backgroundColor: "#F85149",
          padding: 15,
          borderRadius: 12,
        }}
      >
        <Text style={{ color: "white", fontWeight: "bold" }}>
          Logout
        </Text>
      </TouchableOpacity>
    </View>
  );
}