import { View,Text } from "react-native"
import { SafeAreaView,SafeAreaProvider } from "react-native-safe-area-context"

export default function Students(){
    return(
        <SafeAreaProvider>
            <SafeAreaView>
                <Text>Students</Text>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}