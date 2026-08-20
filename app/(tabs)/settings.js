import Ionicons from "@expo/vector-icons/Ionicons";
import { ScrollView, Text, View ,TouchableOpacity} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { myColors } from "../../utility/appcolors";

export default function Settings() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F7FA" }}>
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          <Text
            style={{
              fontSize: 32,
              fontFamily: "Canilera DEMO",
              color: myColors.navy,
            }}
          >
            SETTINGS
          </Text>
          <Text style={{ color: "#687587", marginTop: 6, marginBottom: 24 }}>
            Manage your CityGold experience.
          </Text>
          <View
            style={{
              backgroundColor: myColors.navy,
              borderRadius: 16,
              padding: 20,
              marginBottom: 20,
            }}
          >
            <Ionicons name="school-outline" size={30} color={myColors.yellow} />
            <Text
              style={{
                color: "white",
                fontSize: 20,
                fontWeight: "800",
                marginTop: 14,
              }}
            >
              CityGold Academy
            </Text>
            <Text style={{ color: "#DCE5EF", marginTop: 5 }}>
              Learn boldly. Build brilliantly.
            </Text>
          </View>
          <Text
            style={{
              color: myColors.orange,
              fontWeight: "800",
              letterSpacing: 1,
              marginBottom: 10,
            }}
          >
            PREFERENCES
          </Text>
          {[
            [
              "notifications-outline",
              "Notifications",
              "Stay up to date with your courses",
            ],
            [
              "help-circle-outline",
              "Help & support",
              "Get assistance when you need it",
            ],
            ["information-circle-outline", "About CityGold", "Version 1.0.0"],
          ].map(([icon, label, detail]) => (
            <View
              key={label}
              style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: "white",
                padding: 16,
                borderRadius: 12,
                marginBottom: 10,
              }}
            >
              <Ionicons name={icon} size={24} color={myColors.navy} />
              <View style={{ marginLeft: 14 }}>
                <Text
                  style={{
                    color: myColors.navy,
                    fontSize: 16,
                    fontWeight: "700",
                  }}
                >
                  {label}
                </Text>
                <Text style={{ color: "#687587", marginTop: 3 }}>{detail}</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color="#A0A9B5"
                style={{ marginLeft: "auto" }}
              />
            </View>
          ))}
          <TouchableOpacity style={{flexDirection:"row" ,justifyContent:"center",alignItems:"center" }}>
            <Ionicons name="log-out" size={40} color={myColors.navy}/>
            <Text style={{color:myColors.navy ,fontSize:15,fontWeight:"700"}}>LOGOUT</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
