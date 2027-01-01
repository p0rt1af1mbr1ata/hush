import { useContext, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Colors, contrast } from './colors';
import { styles } from './ColorsMenu.styles';
import { Texts } from './texts';
import { darkThemes, lightThemes, Theme } from './themes';
import { Button, Field, Note, Text, TextScale, Title } from './ui';

type Props = {
  colors: Colors;
  t: Texts;
  setColors: (background: string, textColor: string) => void;
};

function isColor(colorUserWantsToUse: string) {
  return /^#[0-9a-fA-F]{6}$/.test(colorUserWantsToUse);
}

export function ColorsMenu({ colors, t, setColors }: Props) {
  const scale = useContext(TextScale);
  const [background, setBackground] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState<'' | 'badColor' | 'lowContrast'>('');

  function saveMine() {
    if (!isColor(background) || !isColor(text)) {
      setError('badColor');
      return;
    }
    // nevidimka
    if (contrast(background, text) < 3) {
      setError('lowContrast');
      return;
    }
    setError('');
    setColors(background, text);
  }

  // themed cards
  function tiles(themes: readonly Theme[]) {
    return (
      <View style={styles.grid}>
        {themes.map((theme) => {
          const selected = theme.background === colors.background && theme.text === colors.text;
          return (
            <Pressable
              key={theme.name}
              accessibilityRole="button"
              accessibilityState={{ selected: selected }}
              onPress={() => setColors(theme.background, theme.text)}
              style={[
                styles.tile,
                scale > 1 && styles.wideTile,
                { backgroundColor: theme.background, borderColor: selected ? colors.text : colors.press },
              ]}
            >
              <Text style={[styles.sample, { color: theme.text }]}>Aa</Text>
              <Text style={[styles.name, { color: theme.text }]}>{t[theme.name]}</Text>
            </Pressable>
          );
        })}
      </View>
    );
  }

  return (
    <View>
      <Title colors={colors}>{t.colors}</Title>

      <Text style={[styles.heading, { color: colors.text }]}>{t.dark}</Text>
      {tiles(darkThemes)}

      <Text style={[styles.heading, { color: colors.text }]}>{t.light}</Text>
      {tiles(lightThemes)}

      <Text style={[styles.heading, { color: colors.text }]}>{t.ownColors}</Text>
      <Field colors={colors} value={background} onChange={setBackground} placeholder={t.background} />
      <Field colors={colors} value={text} onChange={setText} placeholder={t.textColor} />
      { /* example will be shown when user chose both colors */}
      {isColor(background) && isColor(text) && (
        <View style={[styles.tile, styles.preview, { backgroundColor: background, borderColor: colors.press }]}>
          <Text style={[styles.name, { color: text }]}>{t.ownColors}</Text>
        </View>
      )}
      <Button colors={colors} title={t.apply} onPress={saveMine} />
      <Note colors={colors}>{error === '' ? '' : t[error]}</Note>
    </View>
  );
}
