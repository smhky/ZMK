import { Pressable, StyleSheet, View } from 'react-native';
import { ThemedText } from './themed-text';

export const COLORS = ['black', 'red', 'blue', 'green', 'yellow', 'white'];

export function Toolbar({ color, strokeWidth, setColor, setStrokeWidth, onUndo, onClear }) {
  const onColorPress = (c) => {
    setColor(c);
  };

  const onStrokeWidthPress = (width) => {
    setStrokeWidth(width);
  };

  return (
    <View style={styles.toolbar}>
      <View style={styles.leftActions}>
        <Pressable onPress={onUndo}>
          <ThemedText style={styles.actionText}>Undo</ThemedText>
        </Pressable>
        <Pressable onPress={onClear}>
          <ThemedText style={styles.actionText}>Clear</ThemedText>
        </Pressable>
      </View>
      <View style={styles.colorPalette}>
        {COLORS.map((c) => (
          <Pressable key={c} onPress={() => onColorPress(c)}>
            <View style={[styles.colorButton, { backgroundColor: c, borderColor: color === c ? 'white' : 'grey' }]} />
          </Pressable>
        ))}
      </View>
      <View style={styles.strokeSelector}>
        {[5, 10, 15, 20].map((width) => (
          <Pressable key={width} onPress={() => onStrokeWidthPress(width)}>
            <ThemedText style={[styles.strokeButton, { fontWeight: strokeWidth === width ? 'bold' : 'normal' }]}>
              {width}
            </ThemedText>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  toolbar: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    backgroundColor: '#333',
    borderRadius: 10,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 5,
  },
  leftActions: {
    flexDirection: 'row',
    gap: 15,
  },
  actionText: {
    color: 'white',
    fontSize: 16,
  },
  colorPalette: {
    flexDirection: 'row',
    gap: 10,
  },
  colorButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
  },
  strokeSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  strokeButton: {
    color: 'white',
    fontSize: 16,
  },
});
