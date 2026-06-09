import { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from "react-native";

import { signup } from "../../services/auth/authService";

export default function SignupScreen({ navigation }: any) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSignup = async () => {
        try {
            await signup(name, email, password);

            navigation.replace("Home");
        } catch (error: any) {
            Alert.alert("Error", error.message);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Between Us</Text>

            <TextInput
                placeholder="Name"
                placeholderTextColor="#777"
                style={styles.input}
                value={name}
                onChangeText={setName}
            />

            <TextInput
                placeholder="Email"
                placeholderTextColor="#777"
                style={styles.input}
                value={email}
                onChangeText={setEmail}
            />

            <TextInput
                placeholder="Password"
                placeholderTextColor="#777"
                secureTextEntry
                style={styles.input}
                value={password}
                onChangeText={setPassword}
            />

            <TouchableOpacity style={styles.button} onPress={handleSignup}>
                <Text style={styles.buttonText}>Create Account</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                <Text
                    style={{
                        color: "#5B8CFF",
                        textAlign: "center",
                        marginTop: 20,
                    }}
                >
                    Already have an account? Login
                </Text>
            </TouchableOpacity>
        </View>


    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0D1117",
        justifyContent: "center",
        padding: 24,
    },

    title: {
        color: "white",
        fontSize: 34,
        fontWeight: "700",
        marginBottom: 40,
    },

    input: {
        backgroundColor: "#161B22",
        color: "white",
        padding: 16,
        borderRadius: 14,
        marginBottom: 16,
        fontSize: 16,
    },

    button: {
        backgroundColor: "#5B8CFF",
        padding: 18,
        borderRadius: 14,
        alignItems: "center",
        marginTop: 10,
    },

    buttonText: {
        color: "white",
        fontWeight: "700",
        fontSize: 16,
    },
}); 