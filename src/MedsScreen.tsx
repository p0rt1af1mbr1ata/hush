import { useState } from 'react';
import { Alert, View } from 'react-native';
import { Colors } from './colors';
import { Texts } from './texts';
import { Button, Card, Field, Note, Row, Title } from './ui';

type Props = {
  colors: Colors;
  t: Texts;
  meds: string[];
  addMed: (name: string) => void;
  deleteMed: (name: string) => void;
  addDose: (med: string) => void;
};

export function MedsScreen({ colors, t, meds, addMed, deleteMed, addDose }: Props) {
  const [name, setName] = useState('');
  const [last, setLast] = useState('');

  function add() {
    const clean = name.trim();
    // no empty stuff and no repeated stuff
    if (clean === '' || meds.includes(clean)) {
      return;
    }
    addMed(clean);
    setName('');
  }

  function take(med: string) {
    addDose(med);
    setLast(med);
  }

  function askDelete(med: string) {
    Alert.alert(t.remove + ' ' + med + '?', '', [
      { text: t.keep, style: 'cancel' },
      { text: t.remove, style: 'destructive', onPress: () => deleteMed(med) },
    ]);
  }

  return (
    <View>
      <Title colors={colors}>{t.meds}</Title>
      <Note colors={colors}>{last === '' ? t.medsHelp : t.saved + last}</Note>
      {meds.length > 0 && (
        <Card colors={colors}>
          {meds.map((med) => (
            <Row
              key={med}
              colors={colors}
              title={med}
              selected={med === last}
              onPress={() => take(med)}
              onLongPress={() => askDelete(med)}
            />
          ))}
        </Card>
      )}
      <Field colors={colors} value={name} onChange={setName} placeholder={t.medName} />
      <Button colors={colors} title={t.addMed} onPress={add} />
    </View>
  );
}
