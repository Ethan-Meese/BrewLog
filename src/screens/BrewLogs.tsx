import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Button, Pressable } from 'react-native';
import { Brew } from './AddBrew';
import { settings } from './Settings';
import { brewStyles } from '../styles';
import AppText from '../components/AppText';
import CustomButton from '../components/CustomButton';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

export let brewLogs:Brew[] = [];

// Checks whether a value has been entered
const hasValue = (value: any) =>
  value !== null && value !== undefined && value !== '';

// Individual Brew Log Component
function BrewLogItem({
  brew,
  index,
  isEditing,
  isMetric,
  onEdit,
  onRemove,
}: {
  brew: Brew;
  index: number;
  isEditing: boolean;
  isMetric: boolean;
  onEdit: () => void;
  onRemove: () => void;
}) {

  const [expanded, setExpanded] = useState(false);

  const coffeeName = brew._coffee?._coffeeName || 'Untitled Coffee';

  return (
    <View style={brewStyles.brewLog}>

      {/* Header */}
      <View style={brewStyles.brewLogHeader}>
        <View style={brewStyles.brewLogHeading}>
          <Text style={brewStyles.brewLogTitle}>
            {coffeeName}
          </Text>

          <Text style={brewStyles.brewMethodLabel}>
            {brew._brewMethod.toUpperCase()}
          </Text>
        </View>

        <Text style={brewStyles.brewLogNumber}>
          #{String(index + 1).padStart(3, '0')}
        </Text>
      </View>

      {/* Main Brewing Statistics */}
      <View style={brewStyles.brewStats}>

        <View style={brewStyles.brewStat}>
          <Text style={brewStyles.brewStatLabel}>Dose</Text>
          <Text style={brewStyles.brewStatValue}>
            {hasValue(brew._coffeeDose)
              ? `${brew._coffeeDose}${isMetric ? 'g' : 'oz'}`
              : '—'}
          </Text>
        </View>

        <View style={brewStyles.brewStat}>
          <Text style={brewStyles.brewStatLabel}>Yield</Text>
          <Text style={brewStyles.brewStatValue}>
            {hasValue(brew._water)
              ? `${brew._water}${isMetric ? 'g' : 'fl oz'}`
              : '—'}
          </Text>
        </View>

        <View style={brewStyles.brewStat}>
          <Text style={brewStyles.brewStatLabel}>Ratio</Text>
          <Text style={brewStyles.brewStatValue}>
            {hasValue(brew._ratio) ? `1:${brew._ratio}` : '—'}
          </Text>
        </View>

      </View>

      {/* Expandable Details */}
      {expanded && (
        <View style={brewStyles.expandedDetails}>

          <Text style={brewStyles.sectionLabel}>
            COFFEE INFORMATION
          </Text>

          {hasValue(brew._coffee?._coffeeBrand) ||
           hasValue(brew._coffee?._coffeeOrigin) ||
           hasValue(brew._coffee?._coffeeRoast) ||
           hasValue(brew._coffee?._notes) ? (
            <>
              {hasValue(brew._coffee?._coffeeBrand) && (
                <DetailRow label="Brand" value={brew._coffee?._coffeeBrand} />
              )}
              {hasValue(brew._coffee?._coffeeOrigin) && (
                <DetailRow label="Origin" value={brew._coffee?._coffeeOrigin} />
              )}
              {hasValue(brew._coffee?._coffeeRoast) && (
                <DetailRow label="Roast" value={brew._coffee?._coffeeRoast} />
              )}
              {hasValue(brew._coffee?._notes) && (
                <DetailRow label="Coffee Notes" value={brew._coffee?._notes} />
              )}
            </>
          ) : (
            <AppText>No Additional Information</AppText>
          )}

          <Text style={brewStyles.sectionLabel}>
            BREWING DETAILS
          </Text>

          {hasValue(brew._waterTemp) && (
            <DetailRow
              label="Water Temperature"
              value={`${brew._waterTemp}${isMetric ? '°C' : '°F'}`}
            />
          )}

          {hasValue(brew._time) && (
            <DetailRow label="Brew Time" value={brew._time} />
          )}

          {hasValue(brew._grinder?._grinderName) && (
            <DetailRow label="Grinder" value={brew._grinder?._grinderName} />
          )}

          {hasValue(brew._grindSize) && (
            <DetailRow label="Grind Size" value={brew._grindSize} />
          )}

          {hasValue(brew._rating) && (
            <DetailRow label="Rating" value={brew._rating} />
          )}

          {hasValue(brew._notes) && (
            <DetailRow label="Notes" value={brew._notes} />
          )}

        </View>
      )}

      {/* Expand / Collapse */}
      <Pressable
        style={brewStyles.detailsButton}
        onPress={() => setExpanded(!expanded)}
      >
        <Text style={brewStyles.detailsButtonText}>
          {expanded ? 'Show less' : 'View details'}
        </Text>

        <Text style={brewStyles.detailsArrow}>
          {expanded ? '⌃' : '⌄'}
        </Text>
      </Pressable>

      {/* Editing Options */}
      {isEditing && (
        <View style={brewStyles.editActions}>
          <Pressable
            style={brewStyles.editButton}
            onPress={onEdit}
          >
            <Text style={brewStyles.editButtonText}>Edit</Text>
          </Pressable>

          <Pressable
            style={brewStyles.removeButton}
            onPress={onRemove}
          >
            <Text style={brewStyles.removeButtonText}>Remove</Text>
          </Pressable>
        </View>
      )}

      {/* Divider */}
      <View style={brewStyles.brewLogDivider} />

    </View>
  );
}

// Small reusable detail row
function DetailRow({
  label,
  value,
}: {
  label: string;
  value: any;
}) {
  return (
    <View style={brewStyles.detailRow}>
      <Text style={brewStyles.detailLabel}>{label}</Text>
      <Text style={brewStyles.detailValue}>{String(value)}</Text>
    </View>
  );
}

export default function BrewLogs({navigation, route}: any) {

  const[isEditing, setEditing] = useState(false);
  const[brewLogsArr, setBrewLogsArr] = useState<Brew[]>(brewLogs);
  const[selectedBrewMethod, setSelectedBrewMethod] = useState("Any");
  const[refresh, setRefresh] = useState(false);

  // Builds filter options from existing logs
  const brewMethods = [ 'Any', ...new Set(brewLogsArr.map(brew => brew._brewMethod)),];

  // Filter logs
  const filteredLogs = brewLogsArr.filter(brew => selectedBrewMethod === 'Any' || brew._brewMethod === selectedBrewMethod);

  const removeBrewLog = (brewToRemove: Brew) => {
    setBrewLogsArr(currentLogs => currentLogs.filter(brew => brew !== brewToRemove));
  };

  const editBrewLog = (brewToEdit: Brew) => {
    navigation.navigate("Edit Brew", {brewToEdit: brewToEdit, brewLogsArr, setBrewLogsArr});
  }

  const handleBrewLogsUpdate = async() =>{

    try{
      brewLogs = brewLogsArr;
      console.log(brewLogs);

      const jsonValue = JSON.stringify(brewLogs);
      await AsyncStorage.setItem('brewLogs', jsonValue);
      console.log("Brew Log updated to Storage.");
      navigation.goBack();
    }
    catch(e){
      console.error(e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setRefresh(prev => !prev);
      setEditing(false);
    }, [])
  );


  return (
    <SafeAreaView style={brewStyles.safeArea}>
      <ScrollView contentContainerStyle={brewStyles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={brewStyles.pageHeader}>
          <View>
            <Text style={brewStyles.pageTitle}>Your Brew Logs</Text>
            <Text style={brewStyles.pageSubtitle}>{brewLogsArr.length} saved brews</Text>
          </View>

          {brewLogsArr.length > 0 && (
            <Pressable onPress={() => setEditing(!isEditing)}>
              <Text style={brewStyles.editToggle}>{isEditing ? 'Done' : 'Edit'}</Text>
            </Pressable>
          )}
        </View>

        {/* Brew Method Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={brewStyles.filterScroll} contentContainerStyle={brewStyles.filterContainer}>
          {brewMethods.map(method => {
            const isSelected = selectedBrewMethod === method;

            return (
              <Pressable key={method} style={[brewStyles.filterButton, isSelected && brewStyles.filterButtonSelected]} onPress={() => setSelectedBrewMethod(method)}>
                <Text style={[brewStyles.filterText, isSelected && brewStyles.filterTextSelected]}>{method}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/*Brew Logs List */}
        <View style={brewStyles.brewLogList}>
          {filteredLogs.length > 0 ? (filteredLogs.map((brew, index) => (
            <BrewLogItem 
            key={index}
            brew={brew}
            index={index}
            isEditing={isEditing}
            isMetric={settings.isMetric}
            onEdit={() => editBrewLog(brew)}
            onRemove={() => removeBrewLog(brew)}/>
          ))
        ) : (
          <Text style={brewStyles.emptyText}>No brew logs found.</Text>
        )}
        </View>

        <View style={{justifyContent: 'center', alignItems: 'center'}}>
          {/*Save Changes */}
          {brewLogs.length > 0 && (
            <CustomButton title="Save Changes" onPress={handleBrewLogsUpdate}/>
          )}
        </View>
        
      </ScrollView>
    </SafeAreaView>
  );
}