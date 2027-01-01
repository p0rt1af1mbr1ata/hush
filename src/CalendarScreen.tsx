import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { styles } from './CalendarScreen.styles';
import { Colors } from './colors';
import { Entry, NewEntry } from './storage';
import { Texts } from './texts';
import { Card, Confirm, Note, Row, Text } from './ui';

type Props = {
  colors: Colors;
  t: Texts;
  entries: Entry[];
  meds: string[];
  addEntry: (entry: NewEntry, day: Date) => number;
  deleteEntry: (id: number) => void;
};

const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();

export function CalendarScreen({ colors, t, entries, meds, addEntry, deleteEntry }: Props) {
  const today = new Date();
  const [day, setDay] = useState(today);
  const [asked, setAsked] = useState<number | null>(null);

  const year = day.getFullYear();
  const month = day.getMonth();
  const length = new Date(year, month + 1, 0).getDate();
  // weeks start on monday
  const blanks = (new Date(year, month, 1).getDay() + 6) % 7;
  const cells = [
    ...Array<null>(blanks).fill(null),
    ...Array.from({ length }, (_, i) => new Date(year, month, i + 1)),
  ];
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }
  const isNow = year === today.getFullYear() && month === today.getMonth();

  function move(step: number) {
    const first = new Date(year, month + step, 1);
    const current = first.getFullYear() === today.getFullYear() && first.getMonth() === today.getMonth();
    setDay(current ? today : first);
  }

  const ofDay = (date: Date) => entries.filter((e) => sameDay(new Date(e.id), date));
  const chosen = ofDay(day);
  const logged = chosen.filter((e) => e.symptom === undefined);

  function toggle(symptom: number) {
    const old = chosen.filter((e) => e.symptom === symptom);
    if (old.length > 0) {
      deleteEntry(old[0].id);
    } else {
      addEntry({ symptom }, day);
    }
  }

  const date = day.toLocaleDateString(t.locale, { day: 'numeric', month: 'long', year: 'numeric' });

  function arrow(label: string, step: number, off: boolean) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={step < 0 ? t.prevMonth : t.nextMonth}
        disabled={off}
        onPress={() => move(step)}
        style={[styles.arrow, { backgroundColor: colors.card, opacity: off ? 0.35 : 1 }]}
      >
        <Text style={[styles.arrowText, { color: colors.text }]}>{label}</Text>
      </Pressable>
    );
  }

  const heading = (title: string) => <Text style={[styles.heading, { color: colors.text }]}>{title}</Text>;

  return (
    <View>
      <View style={styles.header}>
        {arrow('<', -1, false)}
        <Pressable
          accessibilityRole="button"
          onPress={() => setDay(today)}
          style={[styles.date, { backgroundColor: colors.card }]}
        >
          <Text style={[styles.dateText, { color: colors.text }]}>
            {sameDay(day, today) ? t.today + ', ' + date : date}
          </Text>
        </Pressable>
        {arrow('>', 1, isNow)}
      </View>

      <View style={styles.grid}>
        {/* 5 january 2026 is a monday */}
        {[5, 6, 7, 8, 9, 10, 11].map((n) => (
          <Text key={n} numberOfLines={1} style={[styles.weekday, { color: colors.muted }]}>
            {new Date(2026, 0, n).toLocaleDateString(t.locale, { weekday: 'short' })}
          </Text>
        ))}
        {cells.map((cell, i) => {
          if (cell === null) {
            return <View key={'blank' + i} style={styles.cell} />;
          }
          const list = ofDay(cell);
          const pains = list.flatMap((e) => (e.pain === undefined ? [] : [e.pain]));
          const pain = pains.length > 0 ? Math.max(...pains) : null;
          const med = list.some((e) => e.med !== undefined);
          const future = cell > today;
          return (
            <Pressable
              key={cell.getDate()}
              accessibilityRole="button"
              accessibilityLabel={[
                cell.toLocaleDateString(t.locale, { day: 'numeric', month: 'long' }),
                pain === null ? '' : t.pain[pain],
                med ? t.meds : '',
              ].join(' ')}
              disabled={future}
              onPress={() => setDay(cell)}
              style={[
                styles.cell,
                {
                  backgroundColor: sameDay(cell, day) ? colors.press : 'transparent',
                  opacity: future ? 0.35 : 1,
                },
              ]}
            >
              <Text style={[styles.number, { color: colors.text }]}>{cell.getDate()}</Text>
              <View style={styles.marks}>
                {pain === 0 && <View style={[styles.none, { borderColor: colors.muted }]} />}
                {pain !== null && pain > 0 && (
                  <View style={[styles.pain, { width: pain * 8, backgroundColor: colors.text }]} />
                )}
                {med && <View style={[styles.med, { backgroundColor: colors.muted }]} />}
              </View>
            </Pressable>
          );
        })}
      </View>

      {heading(t.painTitle)}
      <Card colors={colors}>
        {[3, 2, 1, 0].map((level) => (
          <Row key={level} colors={colors} title={t.pain[level]} level={level} onPress={() => addEntry({ pain: level }, day)} />
        ))}
      </Card>

      {heading(t.symptomsTitle)}
      <Card colors={colors}>
        {t.symptoms.map((name, i) => {
          const on = chosen.some((e) => e.symptom === i);
          return (
            <Row key={name} colors={colors} title={name} selected={on} right={on ? '✓' : ''} onPress={() => toggle(i)} />
          );
        })}
      </Card>

      {heading(t.meds)}
      {meds.length === 0 ? (
        <Note colors={colors}>{t.noMeds}</Note>
      ) : (
        <Card colors={colors}>
          {meds.map((med) => (
            <Row key={med} colors={colors} title={med} right="+" onPress={() => addEntry({ med }, day)} />
          ))}
        </Card>
      )}

      {heading(t.logged)}
      {logged.length === 0 ? (
        <Note colors={colors}>{t.empty}</Note>
      ) : (
        <Card colors={colors}>
          {logged.map((entry) => (
            <Row
              key={entry.id}
              colors={colors}
              title={entry.med ?? t.pain[entry.pain ?? 0]}
              right={entry.noTime ? '' : new Date(entry.id).toLocaleTimeString(t.locale, { hour: '2-digit', minute: '2-digit' })}
              level={entry.med ? undefined : entry.pain ?? 0}
              onPress={() => setAsked(entry.id)}
            />
          ))}
        </Card>
      )}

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
