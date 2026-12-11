import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, Button, ScrollView, Pressable } from 'react-native';
import { Grinder } from './AddGrinder';
import { useFocusEffect } from '@react-navigation/native';
import { brewLogs } from './BrewLogs';
import { brewStyles, styles } from '../styles';
import AppText from '../components/AppText';
import CustomButton from '../components/CustomButton';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

export let grinders:Grinder[] = [];

// Checks whether a value has been entered
const hasValue = (value: any) =>
  value !== null && value !== undefined && value !== '';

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

// Individual Brew Log Component
function GrinderLogItem({
  grinder,
  index,
  isEditing,
  onEdit,
  onRemove,
}: {
  grinder: Grinder;
  index: number;
  isEditing: boolean;
  onEdit: () => void;
  onRemove: () => void;
}) {

  const [expanded, setExpanded] = useState(false);

  const grinderName = grinder._grinderName || 'Untitled Coffee';

  return (
    <View style={brewStyles.brewLog}>

      {/* Header */}
      <View style={brewStyles.brewLogHeader}>
        <View style={brewStyles.brewLogHeading}>
          <Text style={brewStyles.brewLogTitle}>
            {grinderName}
          </Text>

          <Text style={brewStyles.brewLogNumber}>
            #{String(index + 1).padStart(3, '0')}
          </Text>
        </View>
      </View>

      {/* Expandable Details */}
      {expanded && (
        <View style={brewStyles.expandedDetails}>

          <Text style={brewStyles.sectionLabel}>
            ADDITIONAL GRINDER INFORMATION
          </Text>

          {hasValue(grinder._notes) ? (
            <DetailRow label="Grinder Notes" value={grinder._notes}/>
          ) : (
            <AppText>No Additonal Information</AppText>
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

export default function Ginders({navigation, route}: any) {

  const [isEditing, setEditing] = useState(false);
  const [grindersArr, setGrinderArr] = useState<Grinder[]>(grinders);
  const [refresh, setRefresh] = useState(false);

  const handleGrindersUpdate = async() =>{
    try{
      grinders = grindersArr;

      // updates the grinders in the brewlog screen. Basically syncs it
      brewLogs.forEach(brew => {
        
        const updatedGrinder = grinders.find(
          grinder => grinder._index === brew._grinder?._index
        );

        if (updatedGrinder){
          brew._grinder = updatedGrinder;
        }
      });

            // Here is where I update the brewlogs storage. To match with the updated code above
      const jsonValueBrewLogs = JSON.stringify(brewLogs);
      await AsyncStorage.setItem('brewLogs', jsonValueBrewLogs);
      console.log("Brewlogs updated to storage.");

      console.log(grinders);

      const jsonValue = JSON.stringify(grinders);
      await AsyncStorage.setItem('grinders', jsonValue);
      console.log("Grinder added to Storage.");
      navigation.goBack();
    }
    catch(e){
      console.error(e);
    }
  };

  const removeGrinder = (grinderToRemove: Grinder) => {
    setGrinderArr((currentGrinders) => currentGrinders.filter((grinder) => grinder !== grinderToRemove))
  }

  const editGrinder = (grinder: Grinder) =>{
    navigation.navigate("Edit Grinder", {grinderToEdit: grinder, grindersArr, setGrinderArr});
  }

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
            <Text style={brewStyles.pageTitle}>Your Grinder Logs</Text>
            <Text style={brewStyles.pageSubtitle}>{grindersArr.length} saved grinders</Text>
          </View>

          {grinders.length > 0 && (
            <Pressable onPress={() => setEditing(!isEditing)}>
              <Text style={brewStyles.editToggle}>{isEditing ? 'Done' : 'Edit'}</Text>
            </Pressable>
          )}
        </View>

        <View style={brewStyles.brewLogList}>
          {grindersArr.length > 0 ? (grindersArr.map((grinder, index) => (
            <GrinderLogItem 
            key={index}
            grinder={grinder}
            index={index}
            isEditing={isEditing}
            onEdit={() => editGrinder(grinder)}
            onRemove={() => removeGrinder(grinder)}/>
          ))
        ) : (
          <Text style={brewStyles.emptyText}>No coffee logs found.</Text>
        )}
        </View>

        {/*Save Changes */}
        <View style={{justifyContent: 'center', alignItems: 'center'}}>
          
          {grinders.length > 0 && (
            <CustomButton title="Save Changes" onPress={handleGrindersUpdate}/>
          )}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}