import { View,Button } from "react-native";

export function Mybutton(props){
return(
<View>
<Button title="click" onPress={props.onPress}/>
</View>)

}