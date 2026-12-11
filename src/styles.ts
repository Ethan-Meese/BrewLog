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

export const brewStyles = StyleSheet.create({

  // Screen Layout
  safeArea: {
    flex: 1,
    backgroundColor: '#292D2A',
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
    alignItems: 'stretch',
  },

  // Page Header
  pageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },

  pageTitle: {
    color: '#F5F1E9',
    fontSize: 25,
    fontWeight: '600',
  },

  pageSubtitle: {
    color: '#B5B9B2',
    fontSize: 14,
    marginTop: 5,
  },

  editToggle: {
    color: '#C69B69',
    fontSize: 18,
    fontWeight: '600',
  },

  // Filters
  filterScroll: {
    marginBottom: 25,
    flexGrow: 0,
  },

  filterContainer: {
    gap: 9,
    paddingRight: 10,
  },

  filterButton: {
    backgroundColor: '#343A35',
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 22,
  },

  filterButtonSelected: {
    backgroundColor: '#496653',
  },

  filterText: {
    color: '#B5B9B2',
    fontSize: 13,
    fontWeight: '500',
  },

  filterTextSelected: {
    color: '#FFFFFF',
    fontWeight: '600',
  },

  // Brew Log List
  brewLogList: {
    width: '100%',
  },

  brewLog: {
    width: '100%',
    paddingVertical: 20,
  },

  // Brew Log Header
  brewLogHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  brewLogHeading: {
    flex: 1,
    paddingRight: 10,
  },

  brewLogTitle: {
    color: '#F5F1E9',
    fontSize: 18,
    fontWeight: '600',
  },

  brewMethodLabel: {
    color: '#C69B69',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 5,
  },

  brewLogNumber: {
    color: '#B5B9B2',
    fontSize: 12,
  },

  // Brewing Statistics
  brewStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  brewStat: {
    flex: 1,
  },

  brewStatLabel: {
    color: '#B5B9B2',
    fontSize: 12,
    marginBottom: 5,
  },

  brewStatValue: {
    color: '#F5F1E9',
    fontSize: 19,
    fontWeight: '600',
  },

  // Expanded Details
  expandedDetails: {
    backgroundColor: '#343A35',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    gap: 12,
  },

  sectionLabel: {
    color: '#C69B69',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 5,
  },

  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 15,
  },

  detailLabel: {
    color: '#B5B9B2',
    fontSize: 13,
    flex: 1,
  },

  detailValue: {
    color: '#F5F1E9',
    fontSize: 13,
    flex: 1,
    textAlign: 'right',
  },

  // Expand Button
  detailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    paddingVertical: 5,
  },

  detailsButtonText: {
    color: '#C69B69',
    fontSize: 13,
    fontWeight: '600',
  },

  detailsArrow: {
    color: '#C69B69',
    fontSize: 17,
  },

  // Editing Actions
  editActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 15,
  },

  editButton: {
    backgroundColor: '#496653',
    paddingHorizontal: 20,
    paddingVertical: 9,
    borderRadius: 20,
  },

  editButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },

  removeButton: {
    backgroundColor: '#343A35',
    paddingHorizontal: 20,
    paddingVertical: 9,
    borderRadius: 20,
  },

  removeButtonText: {
    color: '#D98F83',
    fontSize: 13,
    fontWeight: '600',
  },

  // Divider
  brewLogDivider: {
    height: 1,
    backgroundColor: '#50574F',
    marginTop: 20,
  },

  // Empty State
  emptyText: {
    color: '#B5B9B2',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 40,
  },

  // Save Button
  saveButton: {
    backgroundColor: '#496653',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 15,
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

});


export const coffeeStyles = StyleSheet.create({

  // Main Screen
  container: {
    flex: 1,
    backgroundColor: '#292D2A',
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 25,
    paddingBottom: 40,
  },

  // Header
  header: {
    marginBottom: 22,
  },

  title: {
    color: '#F5F1E9',
    fontSize: 25,
    fontWeight: '600',
  },

  subtitle: {
    color: '#B5B9B2',
    fontSize: 14,
    marginTop: 6,
  },

  divider: {
    height: 1,
    backgroundColor: '#50574F',
    marginBottom: 28,
  },

  // Form
  form: {
    width: '100%',
  },

  inputGroup: {
    marginBottom: 24,
  },

  // Validation
  validationText: {
    color: '#C69B69',
    fontSize: 13,
    marginTop: 2,
    marginBottom: 15,
  },

  // Save Button
  saveButton: {
    backgroundColor: '#496653',
    paddingVertical: 13,
    paddingHorizontal: 25,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    alignSelf: 'center',
    minWidth: 150,
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
    // Input Fields
  inputContainer: {
    width: '100%',
  },

  inputLabel: {
    color: '#F5F1E9',
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 9,
  },

  textInput: {
    backgroundColor: '#343A35',
    color: '#C69B69',
    fontSize: 15,
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderRadius: 10,
    width: '100%',
    minHeight: 48,
  },
});
