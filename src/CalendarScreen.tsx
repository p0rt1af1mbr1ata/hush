import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { styles } from './CalendarScreen.styles';
import { DayPanel, DayProps, Panel } from './DayPanel';
import { Entry } from './storage';
import { Text } from './ui';

type Props = DayProps & { entries: Entry[] };

const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();

export function CalendarScreen(props: Props) {
  const { colors, t, entries } = props;
  const today = new Date();
  const [day, setDay] = useState(today);
  const [panel, setPanel] = useState<Panel>('painTitle');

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

      <DayPanel key={day.toDateString()} {...props} day={day} chosen={chosen} panel={panel} setPanel={setPanel} />
    </View>
  );
}
