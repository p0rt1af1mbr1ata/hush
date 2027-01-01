import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  heading: {
      fontSize: 18,
      fontWeight: '600',
      marginTop: 24
  },

  grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 10,
      marginTop: 12,
  },

  tile: {
      width: '31%',
      borderWidth: 3,
      borderRadius: 18,
      padding: 12,
      marginTop: 12,
  },

  // two in a row for big text
  wideTile: {
      width: '47%',
  },

  sample: {
      fontSize: 28,
      fontWeight: '600',
  },

  name: {
    fontSize: 18,
  },

  preview: {
      borderWidth: 3,
      borderRadius: 20,
      padding: 16,
      marginTop: 12,
  },
  
});
