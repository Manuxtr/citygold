import { Text, View,StyleSheet } from "react-native";
import {mainStyles} from "../../components/styles"

export default function Index() {
  return (
    <View style={{ marginTop: 50 }}>
      <Text style={{ fontSize: 30, textAlign: "center", color: "green" }}>
        Hello,this is git and github on test branch
      </Text>
      <Text style={myStyles.mytext}>INTERNAL STYLING</Text>
      <Text style={mainStyles.headerText}>EXTERNAL STYLING</Text>
      <View style={mainStyles.myview}>
        <Text>PATRENT</Text>
        <View style={mainStyles.childView}>
          <Text>CHILD 1</Text>
        </View>
      </View>
      


    </View>
  );

}



// INTERNAL STYLING
const myStyles = StyleSheet.create({
  mytext:{
    fontSize:30,
    color:'red',
    textAlign:'center'
  }
})