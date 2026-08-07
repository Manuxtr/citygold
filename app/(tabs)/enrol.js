import { View,Text } from "react-native"
import { SafeAreaView,SafeAreaProvider } from "react-native-safe-area-context"

export default function Enrolment(){
      return(
        <SafeAreaProvider>
            <SafeAreaView>
                <Text>ENROL</Text>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}