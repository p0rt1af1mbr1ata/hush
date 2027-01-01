import { useState } from 'react';
import { View } from 'react-native';
import { Colors } from './colors';
import { Entry } from './storage';
import { Texts } from './texts';
import { Card, Confirm, Note, Row, Text, Title } from './ui';
import { styles } from './DiaryScreen.styles';

type Props = {
  colors: Colors;
  t: Texts;
  entries: Entry[];
  deleteEntry: (id: number) => void;
};

export function DiaryScreen({ colors, t, entries, deleteEntry }: Props) {
  // entry waiting for delete, null is none
  const [asked, setAsked] = useState<number | null>(null);

  function dayName(time: number) {
    const date = new Date(time);
    const day = new Date();
    if (date.toDateString() === day.toDateString()) {
      return t.today;
    }
    day.setDate(day.getDate() - 1);
    if (date.toDateString() === day.toDateString()) {
      return t.yesterday;
    }
    return date.toLocaleDateString(t.locale, { day: 'numeric', month: 'long', year: 'numeric' });
  }

  const days: { name: string; entries: Entry[] }[] = [];
  for (const entry of entries) {
    const name = dayName(entry.id);
    const lastDay = days[days.length - 1];
    if (lastDay && lastDay.name === name) {
      lastDay.entries.push(entry);
    } else {
      days.push({ name: name, entries: [entry] });
    }
  }

  return (
    <View>
      <Title colors={colors}>{t.diary}</Title>
      {days.length === 0 && <Note colors={colors}>{t.empty}</Note>}
      {days.map((day) => (
        <View key={day.name}>
          <Text style={[styles.day, { color: colors.muted }]}>{day.name}</Text>
          <Card colors={colors}>
            {day.entries.map((entry) => (
              <Row
                key={entry.id}
                colors={colors}
                title={entry.med ? entry.med : t.pain[entry.pain ?? 0]}
                right={new Date(entry.id).toLocaleTimeString(t.locale, { hour: '2-digit', minute: '2-digit' })}
                level={entry.med ? undefined : entry.pain ?? 0}
                onPress={() => setAsked(entry.id)}
              />
            ))}
          </Card>
        </View>
      ))}
      <Confirm
        colors={colors}
        visible={asked !== null}
        title={t.deleteEntry}
        keep={t.keep}
        remove={t.remove}
        onKeep={() => setAsked(null)}
        onRemove={() => {
          if (asked !== null) {
            deleteEntry(asked);
          }
          setAsked(null);
        }}
      />
    </View>
  );
}
