import React, { useEffect, useState } from "react";
import { View, Text, Dimensions, Alert } from "react-native";

export default function App() {
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const sub = Dimensions.addEventListener("change", ({ window }) => {
      if (window.width > 500 && window.height > 500 && !triggered) {
        setTriggered(true);
        Alert.alert("Size reached", `${window.width} x ${window.height}`);
      }
    });

    return () => sub.remove();
  }, [triggered]);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Resize screen</Text>
    </View>
  );
}