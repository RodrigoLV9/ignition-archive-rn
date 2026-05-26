import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from "react-native-safe-area-context";
export default function Main(){
    const insets = useSafeAreaInsets()
    return(
        <View style={[styles.container, {paddingTop: insets.top, paddingBottom: insets.bottom }]}>
            <StatusBar style="auto" />
            <Text>Open up Main.tsx to start working on your app!</Text>
        </View>
    )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});