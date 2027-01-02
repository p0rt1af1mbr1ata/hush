import { Pressable, View } from 'react-native';
import { styles } from './CalendarScreen.styles';
import { Colors } from './colors';
import { Text } from './ui';

export type Time = { hour: number; minute: number };

export function TimePicker({ colors, time, onChange }: { colors: Colors; time: Time; onChange: (time: Time) => void }) {
  function step(label: string, hour: number, minute: number) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label + (hour !== 0 ? ' h' : ' min')}
        onPress={() => onChange({ hour: (time.hour + hour + 24) % 24, minute: (time.minute + minute + 60) % 60 })}
        style={[styles.step, { backgroundColor: colors.press }]}
      >
        <Text style={[styles.stepText, { color: colors.text }]}>{label}</Text>
      </Pressable>
    );
  }
  const two = (n: number) => String(n).padStart(2, '0');
  const value = (n: number) => <Text style={[styles.time, { color: colors.text }]}>{two(n)}</Text>;

  return (
    <View style={styles.picker}>
      <View style={styles.part}>
        {step('−', -1, 0)}
        {value(time.hour)}
        {step('+', 1, 0)}
      </View>
      <View style={styles.part}>
        {step('−', 0, -5)}
        {value(time.minute)}
        {step('+', 0, 5)}
      </View>
    </View>
  );
}
