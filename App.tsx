import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { DesignSystemScreen } from './src/screens/DesignSystemScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <DesignSystemScreen />
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
