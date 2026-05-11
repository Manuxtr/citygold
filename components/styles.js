import { StyleSheet } from "react-native";

export const mainStyles = StyleSheet.create({
  headerText: {
    fontSize: 40,
    color: "blue",
    textAlign: "center",
  },
  bodyText: {
    fontSize: 20,
    color: "green",
    textAlign: "justify",
  },
  myview: {
    height: 500,
    width: "100%",
    backgroundColor: "yellow",
    justifyContent: "center",
    alignItems:"flex-end",
  },
  childView:{
    height: 200,
    width: 200,
    backgroundColor: "pink",
    marginTop:50,
    borderWidth:10,
    borderColor:"orange",
    borderRadius:50
  }
});
