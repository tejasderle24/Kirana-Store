import { CameraView, useCameraPermissions } from "expo-camera";
import { View, Button, Text } from "react-native";

export default function HomeScreen() {
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission?.granted) {
    return (
      <View>
        <Text>Camera permission required</Text>
        <Button
          title="Allow Camera"
          onPress={requestPermission}
        />
      </View>
    );
  }

  return (
    <CameraView
      style={{ flex: 1 }}
      facing="back"
    />
  );
}