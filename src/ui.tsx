import { createContext, ReactNode, useContext } from 'react';
import { Modal, Pressable, StyleSheet, Text as NativeText, TextInput, TextProps, View } from 'react-native';
import { Colors } from './colors';
import { styles } from './ui.styles';

// may be 1, 1.25 or 1.5 
export const TextScale = createContext(1);

// same as usual text but might be bigger if user wants
export function Text({ style, ...props }: TextProps) {
  const scale = useContext(TextScale);
  const flat = StyleSheet.flatten(style) ?? {};
  return (
    <NativeText
      {...props}
      style={[
        flat,
        { fontSize: (flat.fontSize ?? 14) * scale },
        flat.lineHeight !== undefined && { lineHeight: flat.lineHeight * scale },
      ]}
    />
  );
}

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
                { height: 6 + n * 5, backgroundColor: n <= level ? colors.text : colors.muted },
                n > level && styles.emptyBar,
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
  const scale = useContext(TextScale);
  return (
    <TextInput
      style={[styles.field, { color: colors.text, backgroundColor: colors.card, fontSize: 18 * scale }]}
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

type ConfirmProps = {
  colors: Colors;
  visible: boolean;
  title: string;
  keep: string;
  remove: string;
  onKeep: () => void;
  onRemove: () => void;
};

// system alerts might be too bright
// it is a very big deal during an attack,
// so new confirmation menu would be better
export function Confirm({ colors, visible, title, keep, remove, onKeep, onRemove }: ConfirmProps) {
  return (
    <Modal visible={visible} transparent animationType="none" statusBarTranslucent navigationBarTranslucent onRequestClose={onKeep}>
      <View style={[styles.shade, { backgroundColor: colors.background }]}>
        <View style={[styles.dialog, { backgroundColor: colors.card }]}>
          <Text style={[styles.dialogTitle, { color: colors.text }]}>{title}</Text>
          <Button colors={colors} title={keep} onPress={onKeep} />
          <Pressable accessibilityRole="button" onPress={onRemove} style={[styles.button, { borderWidth: 1, borderColor: colors.muted }]}>
            <Text style={[styles.buttonText, { color: colors.text }]}>{remove}</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
