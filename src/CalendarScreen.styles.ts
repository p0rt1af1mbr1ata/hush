import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },

  arrow: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center'
  },

  arrowText: {
    fontSize: 22
  },

  date: {
    flex: 1,
    minHeight: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8
  },

  dateText: {
    fontSize: 17,
    fontWeight: '600',
    textAlign: 'center'
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16
  },

  weekday: {
    width: '14.28%',
    textAlign: 'center',
    fontSize: 13,
    marginBottom: 4
  },

  cell: {
    width: '14.28%',
    minHeight: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center'
  },

  number: {
    fontSize: 16
  },

  marks: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 10,
    gap: 3
  },

  pain: {
    height: 5,
    borderRadius: 3
  },

  none: {
    width: 7,
    height: 7,
    borderRadius: 4,
    borderWidth: 1
  },

  med: {
    width: 5,
    height: 5,
    borderRadius: 3
  },

  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 },
  chip: { borderWidth: 1, borderRadius: 16, minHeight: 48, paddingHorizontal: 16, justifyContent: 'center' },
  chipText: { fontSize: 16 },
  picker: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 20, paddingVertical: 8 },
  part: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  step: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  stepText: { fontSize: 22 },
  time: { fontSize: 26, fontWeight: '600', textAlign: 'center', minWidth: 40 },
  shade: { flex: 1, justifyContent: 'center', padding: 24 },
  heading: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 24 
  },
});
