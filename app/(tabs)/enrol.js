import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { appStyles } from "../../utility/appstyles";

export default function Enrolment() {
  const [firstname, setFirstName] = useState("");
  console.log(">>>>>>", firstname);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView>
          <ScrollView>
            {/* title view */}
            <View>
              <Text style={appStyles.title}>ENROLEMENTS</Text>
            </View>
            {/* image view */}
            <View style={appStyles.imageview}>
              <TouchableOpacity>
                <Ionicons
                  name="person-circle-outline"
                  size={140}
                  color="black"
                />
              </TouchableOpacity>
            </View>
            {/* form input */}
            <View style={appStyles.inputview}>
              <TextInput
                keyboardType="default"
                placeholder="Enter first name"
                placeholderTextColor={"black"}
                style={appStyles.input}
                value={firstname}
                onChangeText={(text) => setFirstName(text)}
              />
              <TextInput
                keyboardType="default"
                placeholder="Enter last name"
                placeholderTextColor={"black"}
                style={appStyles.input}
              />
              <TextInput
                keyboardType="default"
                placeholder="address"
                placeholderTextColor={"black"}
                style={appStyles.input}
              />
              <TextInput
                keyboardType="email-address"
                placeholder="Email"
                placeholderTextColor={"black"}
                style={appStyles.input}
              />
              <TextInput
                keyboardType="phone-pad"
                placeholder="phone"
                placeholderTextColor={"black"}
                style={appStyles.input}
              />
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
