import { Pressable, StyleSheet, Text } from 'react-native';

type Props = {
  title: string;
  color: string;
  onPress: () => void;
  onLongPress?: () => void;
};

export function Button({ title, color, onPress, onLongPress }: Props) {
  return (
    <Pressable
    style={[styles.button, { borderColor: color }]}
    onPress={onPress}
    onLongPress={onLongPress}
    >
      <Text style={[styles.text, { color: color }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {borderWidth: 1, borderRadius: 12, padding: 20, marginBottom: 12 },
  text: { fontSize: 18 },
});
