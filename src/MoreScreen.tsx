import { useState } from 'react';
import { Text, View } from 'react-native';
import { Colors, contrast } from './colors';
import { Language, languages, Texts } from './texts';
import { Button, Card, Field, Note, Row, Title } from './ui';
import { styles } from './MoreScreen.styles';

type Props = {
  colors: Colors;
  t: Texts;
  language: Language;
  setColors: (background: string, textColor: string) => void;
  setLanguage: (language: Language) => void;
};

const themes = [
  { name: 'dark', background: '#262b28', text: '#ddd8c6' },
  { name: 'light', background: '#e9e5d8', text: '#2a2f2b' },
  { name: 'lavender', background: '#2b2a33', text: '#d9d6e3' },
] as const;

function isColor(colorUserWantsToUse: string) {
  return /^#[0-9a-fA-F]{6}$/.test(colorUserWantsToUse);
}

export function MoreScreen({ colors, t, language, setColors, setLanguage }: Props) {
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

  return (
    <View>
      <Title colors={colors}>{t.language}</Title>
      <Card colors={colors}>
        {(['ru', 'en'] as Language[]).map((code) => (
          <Row
            key={code}
            colors={colors}
            title={languages[code].name}
            selected={code === language}
            onPress={() => setLanguage(code)}
          />
        ))}
      </Card>

      <View style={styles.space}>
        <Title colors={colors}>{t.colors}</Title>
      </View>
      <Card colors={colors}>
        {themes.map((theme) => (
          <Row
            key={theme.name}
            colors={colors}
            title={t[theme.name]}
            selected={theme.background === colors.background && theme.text === colors.text}
            onPress={() => setColors(theme.background, theme.text)}
          />
        ))}
      </Card>

      <Text style={[styles.subtitle, { color: colors.text }]}>{t.ownColors}</Text>
      <Field colors={colors} value={background} onChange={setBackground} placeholder={t.background} />
      <Field colors={colors} value={text} onChange={setText} placeholder={t.textColor} />
      <Button colors={colors} title={t.apply} onPress={saveMine} />
      <Note colors={colors}>{error === '' ? '' : t[error]}</Note>
    </View>
  );
}
