import { useRouter,Link } from "expo-router";
import { FlatList, Image, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { courseData } from "../../assets/localdata/course";
import { appStyles } from "../../utility/appstyles";
import { Seperator } from "../../utility/seperator";

export default function Feeds() {
  const router = useRouter();

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={appStyles.CourseView}>
          <Text
            style={{
              fontSize: 30,
              color: "blue",
              fontWeight: "600",
              letterSpacing: 0.3,
              fontFamily:"Canilera DEMO"
            }}
          >
            COURSES
          </Text>
        </View>
        <View style={{ flex: 1}}>
          <FlatList
            contentContainerStyle={{gap:10  }}
            data={courseData}
            keyExtractor={(item) => item.id}
            
            renderItem={({ item }) => {
              return (
                <View style={appStyles.flatcard}>
                  <View>
                    <Image style={appStyles.flatimg} source={item.courseImg} />
                    <Text>
                      {"COURSE NAME:"} {item.courseNAME}
                    </Text>

                    <Text>{item.courseDiscription}</Text>
                    <View
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                        paddingBottom: 10,
                      }}
                    >
                      <Text>
                        {"COURSE PRICE:"} {item.coursePrice}
                      </Text>
                      <View style={appStyles.button}>
                        <Link
                          href={{
                            pathname: "(tabs)/enrol",
                            params: { courseprice: item.coursePrice },
                          }}
                        >
                          <Text style={{ color: "white" }}>{item.cta}</Text>
                        </Link>
                      </View>
                    </View>
                  </View>
                </View>
              );
            }}
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
