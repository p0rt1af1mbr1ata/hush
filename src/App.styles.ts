import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screen: { 
      flex: 1 
  },
  
  content: { 
      padding: 20, 
      paddingTop: 28 
  },

  tabs: { 
      flexDirection: 'row', 
      margin: 12, 
      padding: 6, 
      borderRadius: 24, 
      gap: 4 
  },

  tab: { 
      flexGrow: 1, 
      alignItems: 'center', 
      borderRadius: 18, 
      paddingVertical: 14, 
      paddingHorizontal: 8 
  },

  // two rows for big text, so words are not cut
  bigTabs: {
      flexWrap: 'wrap'
  },

  bigTab: {
      flexBasis: '40%'
  },

  error: {
      justifyContent: 'center',
      padding: 24
  },

  tabText: { 
      fontSize: 14, 
      fontWeight: '600' 
  },
});
