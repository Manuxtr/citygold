import { Dimensions, StyleSheet } from "react-native";
import { myColors } from "../utility/appcolors";

const screenWidth = Dimensions.get("window").width;

export const appStyles = StyleSheet.create({
  // feeds
  CourseView: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 10,
  },

  flatimg: {
    height: 400,
    width: "100%",
    resizeMode: "cover",
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    paddingTop: 10,
  },
  flatcard: {
    width: 400,
    backgroundColor: myColors.orange,
    // marginHorizontal: 0,
    borderRadius: 7,
    // overflow: "hidden",
    marginVertical: 9,
    shadowColor: "#de0707",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
    elevation: 9,
    paddingHorizontal: 20,
    justifyContent:"center",
    alignSelf:"center"
    
  },
  button: {
    backgroundColor: "blue",
    padding: 10,
    borderRadius: 10,
  },
});
