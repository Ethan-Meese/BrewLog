import { ScrollView, StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#292D2A',
    flex: 1,
  },
  scrollcontainer: {
    flexGrow: 1,
    padding: 20,
    alignItems: 'center',
  },
  
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickerContainer: {
    width: "100%",
  },
  loadingText: { marginTop: 12 },
  button: { 
    backgroundColor: '#496653',
    padding: 5,
    height: 35,
    width: 100,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
    margin: 5,
   },
   buttonTextStyle: {
    color: '#F5F1E9',
    fontSize: 15,
   },
  buttonPressed: { opacity: 0.75 },
  textPrimary: { color: '#F5F1E9' },
  textSecondary: { color: '#B5B9B2' },
  accent: { color: '#C69B69' },
});
