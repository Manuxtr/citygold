import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export function MainButton() {
  return (
    <TouchableOpacity style={buttonStyles.buttonView}>
      <View>
        <Text style={buttonStyles.buttonText}>CLICK HERE</Text>
      </View>
    </TouchableOpacity>
  );
}

const buttonStyles = StyleSheet.create({
  buttonView: {
    height: 50,
    width: "70%",
    backgroundColor: "red",
    justifyContent:"center",
    alignItems:"center",
    borderRadius:10
  },
  buttonText :{
    color:"white",
    fontSize:20,
    fontWeight:"bold"
  }
});
