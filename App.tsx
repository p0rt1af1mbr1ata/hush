import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { contrast, makeColors } from './src/colors';
import { CalendarScreen } from './src/CalendarScreen';
import { MedsScreen } from './src/MedsScreen';
import { SettingsScreen } from './src/SettingsScreen';
import { Data, Entry, load, NewEntry, save, startData } from './src/storage';
import { Language, languages } from './src/texts';
import { Time } from './src/TimePicker';
import { TodayScreen } from './src/TodayScreen';
import { styles } from './src/App.styles';
import { Button, Note, Text, TextScale } from './src/ui';

const tabs = ['now', 'diary', 'meds', 'settings'] as const;
type Tab = (typeof tabs)[number];

export default function App() {
  const [data, setData] = useState<Data>(startData);
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState<Tab>('now');

  const [failed, setFailed] = useState(false);

  // never loading after an error so empty data won't overwrite the diary
  function read() {
    setFailed(false);
    load()
      .then((saved) => {
        setData(saved);
        setLoaded(true);
      })
      .catch(() => setFailed(true));
  }

  // read saved stuff once
  useEffect(read, []);

  // save after every change
  useEffect(() => {
    if (loaded) {
      save(data);
    }
  }, [data, loaded]);

  // day is only needed when adding from the calendar
  function addEntry(fields: NewEntry, day?: Date, time?: Time) {
    const now = new Date();
    let id = now.getTime();
    let noTime = false;
    if (day && day.toDateString() !== now.toDateString()) {
      // real time is unknown, so by default put it around noon of that day
      id = new Date(day.getFullYear(), day.getMonth(), day.getDate(), 12).getTime() + (id % 3600000);
      noTime = true;
    }
    if (day && time) {
      id = timeOn(day, time);
      noTime = false;
    }
    const entry: Entry = { ...fields, id, ...(noTime && { noTime }) };
    setData((old) => ({ ...old, entries: [entry, ...old.entries].sort((x, y) => y.id - x.id) }));
    return id;
  }

  // never in the future
  function timeOn(day: Date, { hour, minute }: Time) {
    const chosen = new Date(day.getFullYear(), day.getMonth(), day.getDate(), hour, minute).getTime();
    return Math.min(chosen + (Date.now() % 60000), Date.now());
  }

  function setTime(id: number, time: Time) {
    setData((old) => ({
      ...old,
      entries: old.entries
        .map((e) => (e.id === id ? { ...e, id: timeOn(new Date(id), time), noTime: false } : e))
        .sort((x, y) => y.id - x.id),
    }));
  }

  function addSymptom(name: string) {
    setData({ ...data, mySymptoms: [...data.mySymptoms, name] });
  }

  function deleteSymptom(name: string) {
    setData({ ...data, mySymptoms: data.mySymptoms.filter((s) => s !== name) });
  }

  const addPain = (pain: number) => addEntry({ pain });
  const addDose = (med: string) => addEntry({ med });

  function deleteEntry(id: number) {
    setData({ ...data, entries: data.entries.filter((e) => e.id !== id) });
  }

  function addMed(name: string) {
    setData({ ...data, meds: [...data.meds, name] });
  }

  function deleteMed(name: string) {
    setData({ ...data, meds: data.meds.filter((m) => m !== name) });
  }

  function setColors(background: string, textColor: string) {
    setData({ ...data, background: background, textColor: textColor });
  }

  function setLanguage(language: Language) {
    setData({ ...data, language: language });
  }

  function setTextScale(textScale: number) {
    setData({ ...data, textScale: textScale });
  }

  const colors = makeColors(data.background, data.textColor);
  const t = languages[data.language];

  if (failed) {
    return (
      <View style={[styles.screen, styles.error, { backgroundColor: data.background }]}>
        <Note colors={colors}>{languages.ru.loadFailed + '\n' + languages.en.loadFailed}</Note>
        <Button colors={colors} title={languages.ru.retry + ' / ' + languages.en.retry} onPress={read} />
      </View>
    );
  }

  // show empty black screen
  if (!loaded) {
      return <View style={[styles.screen, { backgroundColor: data.background }]} />;
    }

  const statusBar = contrast(data.background, '#000000') > 7 ? 'dark' : 'light';

  return (
    <TextScale.Provider value={data.textScale}>
    <SafeAreaProvider>
      <SafeAreaView style={[styles.screen, { backgroundColor: data.background }]}>
        <StatusBar style={statusBar} />
        <KeyboardAvoidingView style={styles.screen} behavior="padding">
          <ScrollView key={tab} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
            {tab === 'now' && <TodayScreen colors={colors} t={t} addPain={addPain} deleteEntry={deleteEntry} />}
            {tab === 'diary' && (
              <CalendarScreen
                colors={colors}
                t={t}
                entries={data.entries}
                meds={data.meds}
                addEntry={addEntry}
                mySymptoms={data.mySymptoms}
                setTime={setTime}
                addMed={addMed}
                deleteMed={deleteMed}
                addSymptom={addSymptom}
                deleteSymptom={deleteSymptom}
                deleteEntry={deleteEntry}
              />
            )}
            {tab === 'meds' && (
              <MedsScreen
                colors={colors}
                t={t}
                meds={data.meds}
                addMed={addMed}
                deleteMed={deleteMed}
                addDose={addDose}
                deleteEntry={deleteEntry}
              />
            )}
            {tab === 'settings' && (
              <SettingsScreen
                colors={colors}
                t={t}
                language={data.language}
                setColors={setColors}
                setLanguage={setLanguage}
                textScale={data.textScale}
                setTextScale={setTextScale}
              />
            )}
          </ScrollView>

          <View style={[styles.tabs, data.textScale > 1 && styles.bigTabs, { backgroundColor: colors.card }]}>
            {tabs.map((name) => (
              <Pressable
                key={name}
                accessibilityRole="tab"
                style={[styles.tab, data.textScale > 1 && styles.bigTab, { backgroundColor: tab === name ? colors.press : 'transparent' }]}
                onPress={() => setTab(name)}
              >
                <Text numberOfLines={1} style={[styles.tabText, { color: tab === name ? colors.text : colors.muted }]}>
                  {t[name]}
                </Text>
              </Pressable>
            ))}
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
    </TextScale.Provider>
  );
}
