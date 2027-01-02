import { useState } from 'react';
import { Modal, Pressable, View } from 'react-native';
import { styles } from './CalendarScreen.styles';
import { Colors } from './colors';
import { Entry, NewEntry } from './storage';
import { Texts } from './texts';
import { Time, TimePicker } from './TimePicker';
import { Button, Card, Confirm, Field, Note, Row, Text } from './ui';

export const panels = ['painTitle', 'symptomsTitle', 'meds', 'note'] as const;
export type Panel = (typeof panels)[number];

export type DayProps = {
  colors: Colors;
  t: Texts;
  meds: string[];
  mySymptoms: string[];
  addEntry: (entry: NewEntry, day: Date, time?: Time) => number;
  deleteEntry: (id: number) => void;
  setTime: (id: number, time: Time) => void;
  addMed: (name: string) => void;
  deleteMed: (name: string) => void;
  addSymptom: (name: string) => void;
  deleteSymptom: (name: string) => void;
};

type Props = DayProps & { day: Date; chosen: Entry[]; panel: Panel; setPanel: (panel: Panel) => void };

export function DayPanel(props: Props) {
  const { colors, t, day, chosen, panel, setPanel } = props;
  // null = now for today, unknown for a past day
  const [time, setTime] = useState<Time | null>(null);
  const [text, setText] = useState('');
  const [note, setNote] = useState('');
  const [edited, setEdited] = useState<{ id: number; time: Time } | null>(null);
  const [removing, setRemoving] = useState<{ name: string; med: boolean } | null>(null);

  const clock = (date: Date) => ({ hour: date.getHours(), minute: date.getMinutes() });
  const format = (id: number) => new Date(id).toLocaleTimeString(t.locale, { hour: '2-digit', minute: '2-digit' });
  const add = (entry: NewEntry) => props.addEntry(entry, day, time ?? undefined);
  const name = (e: Entry) =>
    e.med ?? e.custom ?? e.note ?? (e.symptom !== undefined ? t.symptoms[e.symptom] : t.pain[e.pain ?? 0]);

  function toggle(entry: NewEntry) {
    const old = chosen.find((e) => e.symptom === entry.symptom && e.custom === entry.custom && (e.symptom !== undefined || e.custom !== undefined));
    if (old) {
      props.deleteEntry(old.id);
    } else {
      add(entry);
    }
  }

  function chip(key: string, title: string, on: boolean, onPress: () => void, onLongPress?: () => void) {
    return (
      <Pressable
        key={key}
        accessibilityRole="button"
        accessibilityState={{ selected: on }}
        onPress={onPress}
        onLongPress={onLongPress}
        style={[styles.chip, { borderColor: on ? colors.text : colors.press, backgroundColor: on ? colors.press : 'transparent' }]}
      >
        <Text style={[styles.chipText, { color: colors.text }]}>{title}</Text>
      </Pressable>
    );
  }

  function addOwn() {
    const clean = text.trim();
    const list = panel === 'meds' ? props.meds : props.mySymptoms;
    if (clean === '' || list.includes(clean)) {
      return;
    }
    (panel === 'meds' ? props.addMed : props.addSymptom)(clean);
    setText('');
  }

  const own = (placeholder: string) => (
    <View>
      <Field colors={colors} value={text} onChange={setText} placeholder={placeholder} />
      <Button colors={colors} title={t.add} onPress={addOwn} />
    </View>
  );

  return (
    <View>
      <View style={styles.chips}>
        {panels.map((p) => chip(p, t[p], p === panel, () => { setPanel(p); setText(''); }))}
      </View>

      <Card colors={colors}>
        <Row
          colors={colors}
          title={t.time}
          right={time ? `${String(time.hour).padStart(2, '0')}:${String(time.minute).padStart(2, '0')}` : day.toDateString() === new Date().toDateString() ? t.now : '—'}
          onPress={() => setTime(time ? null : clock(new Date()))}
        />
        {time && <TimePicker colors={colors} time={time} onChange={setTime} />}
      </Card>

      {panel === 'painTitle' && (
        <Card colors={colors}>
          {[3, 2, 1, 0].map((level) => (
            <Row key={level} colors={colors} title={t.pain[level]} level={level} onPress={() => add({ pain: level })} />
          ))}
        </Card>
      )}

      {panel === 'symptomsTitle' && (
        <View>
          <View style={styles.chips}>
            {t.symptoms.map((title, i) => chip(title, title, chosen.some((e) => e.symptom === i), () => toggle({ symptom: i })))}
            {props.mySymptoms.map((s) =>
              chip('my' + s, s, chosen.some((e) => e.custom === s), () => toggle({ custom: s }), () => setRemoving({ name: s, med: false })),
            )}
          </View>
          {own(t.addSymptom)}
        </View>
      )}

      {panel === 'meds' && (
        <View>
          <View style={styles.chips}>
            {props.meds.map((med) =>
              chip(med, med, chosen.some((e) => e.med === med), () => add({ med }), () => setRemoving({ name: med, med: true })),
            )}
          </View>
          {own(t.medName)}
        </View>
      )}

      {panel === 'note' && (
        <View>
          <Field colors={colors} value={note} onChange={setNote} placeholder={t.note} />
          <Button
            colors={colors}
            title={t.save}
            onPress={() => {
              if (note.trim() !== '') {
                add({ note: note.trim() });
                setNote('');
              }
            }}
          />
        </View>
      )}

      <Text style={[styles.heading, { color: colors.text }]}>{t.logged}</Text>
      {chosen.length === 0 ? (
        <Note colors={colors}>{t.empty}</Note>
      ) : (
        <Card colors={colors}>
          {chosen.map((entry) => (
            <Row
              key={entry.id}
              colors={colors}
              title={name(entry)}
              right={entry.noTime ? '—' : format(entry.id)}
              level={entry.pain}
              onPress={() => setEdited({ id: entry.id, time: clock(new Date(entry.id)) })}
            />
          ))}
        </Card>
      )}

      <Modal visible={edited !== null} transparent animationType="none" statusBarTranslucent navigationBarTranslucent onRequestClose={() => setEdited(null)}>
        {edited && (
          <View style={[styles.shade, { backgroundColor: colors.background }]}>
            <TimePicker colors={colors} time={edited.time} onChange={(next) => setEdited({ ...edited, time: next })} />
            <Button colors={colors} title={t.save} onPress={() => { props.setTime(edited.id, edited.time); setEdited(null); }} />
            <Button colors={colors} title={t.remove} onPress={() => { props.deleteEntry(edited.id); setEdited(null); }} />
            <Button colors={colors} title={t.back} onPress={() => setEdited(null)} />
          </View>
        )}
      </Modal>

      <Confirm
        colors={colors}
        visible={removing !== null}
        title={t.remove + ' ' + (removing?.name ?? '') + '?'}
        keep={t.keep}
        remove={t.remove}
        onKeep={() => setRemoving(null)}
        onRemove={() => {
          if (removing) {
            (removing.med ? props.deleteMed : props.deleteSymptom)(removing.name);
          }
          setRemoving(null);
        }}
      />
    </View>
  );
}
