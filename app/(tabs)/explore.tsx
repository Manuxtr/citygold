import {
  View,
  Text,
  Image,
  ImageBackground,
  TextInput,
  ScrollView,
} from "react-native";
import { mainStyles } from "@/components/styles";
import { Mybutton } from "../../components/Mybutton";
import { MainButton } from "../../components/Mainbutton";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Explore() {
  return (
    <SafeAreaProvider style={{flex:1}} >
      <SafeAreaView >
        <ScrollView >
          <View style={mainStyles.myview} >
            <Text>Explore Page</Text>
            <Image
              source={require("../../assets/images/agatech.png")}
              style={{ width: 200, height: 200 }}
            />
            <Image
              source={{
                uri: "https://cdn.pixabay.com/photo/2024/01/01/15/15/winter-8481557_1280.jpg",
              }}
              style={{ width: 200, height: 200 }}
            />
            <ImageBackground
              source={require("../../assets/images/agatech.png")}
            >
              <Text style={{ color: "white", fontSize: 20 }}>
                lorem ipsum dolor sit amet consectetur adipisicing elit.
                Voluptas, voluptate!
              </Text>
            </ImageBackground>
            <Mybutton onPress={() => alert("My Button Pressed")} />
            <View>
              <TextInput
                placeholder="USERNAME"
                placeholderTextColor="gray"
                keyboardType="default"
                style={mainStyles.textinput}
              />
              <TextInput
                placeholder="email"
                placeholderTextColor="gray"
                keyboardType="email-address"
                style={mainStyles.textinput}
              />
              <TextInput
                placeholder="password"
                placeholderTextColor="gray"
                keyboardType="default"
                secureTextEntry={true}
                style={mainStyles.textinput}
              />
            </View>
            <MainButton />
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
