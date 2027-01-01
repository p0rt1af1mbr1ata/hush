import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  title: {
      fontSize: 28,
      fontWeight: '600',
      marginBottom: 8
  },

  note: {
      fontSize: 16,
      lineHeight: 22
  },

  card: {
      borderRadius: 20,
      padding: 6,
      marginTop: 12
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 64,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },

  rowTitle: {
      flex: 1,
      fontSize: 18
  },

  bars: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: 4 },

  bar: {
      width: 6,
      borderRadius: 3
  },

  button: {
      borderRadius: 16,
      minHeight: 56,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 12
  },

  buttonText: {
      fontSize: 18,
      fontWeight: '600'
  },

  field: {
      borderRadius: 16,
      minHeight: 56,
      paddingHorizontal: 16,
      fontSize: 18,
      marginTop: 12
  },

  emptyBar: {
      opacity: 0.35
  },

  shade: {
      flex: 1,
      justifyContent: 'center',
      padding: 24
  },

  dialog: {
      borderRadius: 20,
      padding: 20
  },

  dialogTitle: {
      fontSize: 22,
      fontWeight: '600',
      marginBottom: 8
  },

  back: {
      flexDirection: 'row',
      minHeight: 48,
      alignItems: 'center',
      marginBottom: 8
  },

});
