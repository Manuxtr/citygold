import { View,Text } from "react-native"
import { SafeAreaView,SafeAreaProvider } from "react-native-safe-area-context"

export default function Settings(){
    return(
        <SafeAreaProvider>
            <SafeAreaView>
                <Text>Settings</Text>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}