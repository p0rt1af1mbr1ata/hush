import { useEffect, useState } from 'react';
import { BackHandler, View } from 'react-native';
import { ColorsMenu } from './ColorsMenu';
import { Colors } from './colors';
import { Language, languages, Texts } from './texts';
import { Back, Card, Row, Title } from './ui';

type Props = {
  colors: Colors;
  t: Texts;
  language: Language;
  setColors: (background: string, textColor: string) => void;
  setLanguage: (language: Language) => void;
};

export function SettingsScreen({ colors, t, language, setColors, setLanguage }: Props) {
  const [page, setPage] = useState<'main' | 'language' | 'colors'>('main');

  // back
  useEffect(() => {
    if (page === 'main') {
      return;
    }
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      setPage('main');
      return true;
    });
    return () => listener.remove();
  }, [page]);

  if (page === 'colors') {
    return (
      <View>
        <Back colors={colors} title={t.back} onPress={() => setPage('main')} />
        <ColorsMenu colors={colors} t={t} setColors={setColors} />
      </View>
    );
  }

  if (page === 'language') {
    return (
      <View>
        <Back colors={colors} title={t.back} onPress={() => setPage('main')} />
        <Title colors={colors}>{t.language}</Title>
        <Card colors={colors}>
          {(Object.keys(languages) as Language[]).map((code) => (
            <Row
              key={code}
              colors={colors}
              title={languages[code].name}
              selected={code === language}
              onPress={() => setLanguage(code)}
            />
          ))}
        </Card>
      </View>
    );
  }

  return (
    <View>
      <Title colors={colors}>{t.settings}</Title>
      <Card colors={colors}>
        <Row colors={colors} title={t.language} right={t.name} onPress={() => setPage('language')} />
        <Row colors={colors} title={t.colors} onPress={() => setPage('colors')} />
      </Card>
    </View>
  );
}
