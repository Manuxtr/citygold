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
    // height: 500,
    width: "100%",
    backgroundColor: "yellow",
    justifyContent: "center",
    alignItems:"center",
    gap:10
  },
  childView:{
    height: 200,
    width: 200,
    backgroundColor: "pink",
    marginTop:50,
    borderWidth:10,
    borderColor:"orange",
    borderRadius:50
  },
  textinput:{
    height:40,
    width:300,
    borderWidth:1,
    borderColor:"grey",
    color:"black",
    letterSpacing:0.7
  }
});
