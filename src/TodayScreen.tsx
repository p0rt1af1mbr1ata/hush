import { useState } from 'react';
import { View } from 'react-native';
import { Colors } from './colors';
import { Texts } from './texts';
import { Button, Card, Note, Row, Title } from './ui';

type Props = {
  colors: Colors;
  t: Texts;
  addPain: (level: number) => number;
  deleteEntry: (id: number) => void;
};

// pain levels
// 0 = no pain
// 1 = mild pain
// 2 = moderate pain
// 3 = severe pain
const levels = [3, 2, 1, 0];

export function TodayScreen({ colors, t, addPain, deleteEntry }: Props) {
  // -1 is nothing pressed
  const [last, setLast] = useState(-1);
  const [lastId, setLastId] = useState(0);

  function write(level: number) {
    setLastId(addPain(level));
    setLast(level);
  }

  function undo() {
    deleteEntry(lastId);
    setLast(-1);
  }

  return (
    <View>
      <Title colors={colors}>{t.howNow}</Title>
      <Note colors={colors}>{last === -1 ? t.tapToSave : t.saved + t.pain[last].toLowerCase()}</Note>
      <Card colors={colors}>
        {levels.map((level) => (
          <Row
            key={level}
            colors={colors}
            title={t.pain[level]}
            level={level}
            selected={level === last}
            onPress={() => write(level)}
          />
        ))}
      </Card>
      {last !== -1 && <Button colors={colors} title={t.undo} onPress={undo} />}
    </View>
  );
}
