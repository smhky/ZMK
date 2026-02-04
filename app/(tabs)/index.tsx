import { Canvas, Path, Skia } from '@shopify/react-native-skia';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { Toolbar, COLORS } from '@/components/Toolbar';

export default function HomeScreen() {
  const [paths, setPaths] = useState([]);
  const [color, setColor] = useState(COLORS[0]);
  const [strokeWidth, setStrokeWidth] = useState(5);
  const currentPath = useSharedValue(null);

  const onTouchStart = (touchInfo) => {
    const { x, y } = touchInfo;
    const newPath = {
      path: Skia.Path.Make(),
      color,
      strokeWidth,
    };
    newPath.path.moveTo(x, y);
    currentPath.value = newPath.path;
    setPaths((prev) => [...prev, newPath]);
  };

  const onTouchMove = (touchInfo) => {
    if (currentPath.value) {
      const { x, y } = touchInfo;
      currentPath.value.lineTo(x, y);
    }
  };

  const handleUndo = () => {
    setPaths((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    setPaths([]);
  };

  return (
    <View style={styles.container}>
      <Canvas style={StyleSheet.absoluteFill} onTouchStart={onTouchStart} onTouchMove={onTouchMove}>
        {paths.map((p, index) => (
          <Path key={index} path={p.path} color={p.color} style="stroke" strokeWidth={p.strokeWidth} />
        ))}
      </Canvas>
      <Toolbar
        color={color}
        strokeWidth={strokeWidth}
        setColor={setColor}
        setStrokeWidth={setStrokeWidth}
        onUndo={handleUndo}
        onClear={handleClear}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
});