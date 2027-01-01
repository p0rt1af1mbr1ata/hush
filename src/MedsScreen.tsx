import { useState } from 'react';
import { View } from 'react-native';
import { Colors } from './colors';
import { Texts } from './texts';
import { Button, Card, Confirm, Field, Note, Row, Title } from './ui';

type Props = {
  colors: Colors;
  t: Texts;
  meds: string[];
  addMed: (name: string) => void;
  deleteMed: (name: string) => void;
  addDose: (med: string) => number;
  deleteEntry: (id: number) => void;
};

export function MedsScreen({ colors, t, meds, addMed, deleteMed, addDose, deleteEntry }: Props) {
  const [name, setName] = useState('');
  const [last, setLast] = useState<{ med: string; id: number } | null>(null);
  const [asked, setAsked] = useState('');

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
    setLast({ med: med, id: addDose(med) });
  }

  function undo() {
    if (last) {
      deleteEntry(last.id);
      setLast(null);
    }
  }

  return (
    <View>
      <Title colors={colors}>{t.meds}</Title>
      <Note colors={colors}>{last === null ? t.medsHelp : t.saved + last.med}</Note>
      {meds.length > 0 && (
        <Card colors={colors}>
          {meds.map((med) => (
            <Row
              key={med}
              colors={colors}
              title={med}
              selected={med === last?.med}
              onPress={() => take(med)}
              onLongPress={() => setAsked(med)}
            />
          ))}
        </Card>
      )}
      {last !== null && <Button colors={colors} title={t.undo} onPress={undo} />}
      <Field colors={colors} value={name} onChange={setName} placeholder={t.medName} />
      <Button colors={colors} title={t.addMed} onPress={add} />
      <Confirm
        colors={colors}
        visible={asked !== ''}
        title={t.remove + ' ' + asked + '?'}
        keep={t.keep}
        remove={t.remove}
        onKeep={() => setAsked('')}
        onRemove={() => {
          deleteMed(asked);
          setAsked('');
        }}
      />
    </View>
  );
}
