import { SafeAreaProvider } from "react-native-safe-area-context";
import Main from './Main';
import "./global.css"
export default function App() {
  return (
    <SafeAreaProvider>
      <Main/>
    </SafeAreaProvider>
  );
}


