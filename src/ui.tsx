import { ReactNode } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { Colors } from './colors';
import { styles } from './ui.styles';

export function Title({ colors, children }: { colors: Colors; children: string }) {
  return <Text style={[styles.title, { color: colors.text }]}>{children}</Text>;
}

export function Note({ colors, children }: { colors: Colors; children: string }) {
  return <Text style={[styles.note, { color: colors.muted }]}>{children}</Text>;
}

export function Card({ colors, children }: { colors: Colors; children: ReactNode }) {
  return <View style={[styles.card, { backgroundColor: colors.card }]}>{children}</View>;
}

type RowProps = {
  colors: Colors;
  title: string;
  right?: string;
  level?: number; // 0, 1, 2 and 3 for pain colunms
  selected?: boolean;
  onPress: () => void;
  onLongPress?: () => void;
};


export function Row({ colors, title, right, level, selected, onPress, onLongPress }: RowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: pressed || selected ? colors.press : 'transparent' },
      ]}
    >
      <Text style={[styles.rowTitle, { color: colors.text }]}>{title}</Text>
      {right !== undefined && <Text style={[styles.note, { color: colors.muted }]}>{right}</Text>}
      {level !== undefined && (
        <View style={styles.bars}>
          {[1, 2, 3].map((n) => (
            <View
              key={n}
              style={[
                styles.bar,
                { height: 6 + n * 5, backgroundColor: n <= level ? colors.text : colors.press },
              ]}
            />
          ))}
        </View>
      )}
    </Pressable>
  );
}

export function Button({ colors, title, onPress }: { colors: Colors; title: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.text, opacity: pressed ? 0.8 : 1 },
      ]}
    >
      <Text style={[styles.buttonText, { color: colors.background }]}>{title}</Text>
    </Pressable>
  );
}

type FieldProps = {
  colors: Colors;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
};

export function Field({ colors, value, onChange, placeholder }: FieldProps) {
  return (
    <TextInput
      style={[styles.field, { color: colors.text, backgroundColor: colors.card }]}
      value={value}
      onChangeText={onChange}
      placeholder={placeholder}
      placeholderTextColor={colors.muted}
      autoCorrect={false}
    />
  );
}

// going back from settings submenu
export function Back({ colors, title, onPress }: { colors: Colors; title: string; onPress: () => void}) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.back}>
      <Text style={[styles.rowTitle, { color: colors.muted }]}>{'< ' + title}</Text>
    </Pressable>
  );
}
