import {View, Text, StyleSheet, TextStyle, TouchableOpacity, ScrollView} from "react-native";
import { _WIDTH } from "../helpers/config";

const SkipButton = () => {
  return (
    <View style={styles.skipButton}>
      <Text style={styles.skipText}>Skip</Text>
    </View>
  );
}

export default SkipButton;

const styles = StyleSheet.create({
    skipButton: {   
        position: "absolute",
        right: 20,
        bottom: -19,
        //top: 50,                    
        borderWidth: 1,
        borderColor: "#fff",
        paddingHorizontal: 25,      
        paddingVertical: 6,
        borderRadius: 14,    
        zIndex: 1000,
    },
    skipText: {
        color: "#fff",
        fontSize: 16,
        //fontWeight: "bold",
    },
    skipButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    }
});