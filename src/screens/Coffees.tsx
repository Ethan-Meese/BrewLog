import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, Button, ScrollView, Pressable } from 'react-native';
import { Coffee } from './AddCoffee';
import { useFocusEffect } from '@react-navigation/native';
import { brewLogs } from './BrewLogs';
import { brewStyles, styles } from '../styles';
import AppText from '../components/AppText';
import CustomButton from '../components/CustomButton';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

export let coffees:Coffee[] = [];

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
function CoffeeLogItem({
  coffee,
  index,
  isEditing,
  onEdit,
  onRemove,
}: {
  coffee: Coffee;
  index: number;
  isEditing: boolean;
  onEdit: () => void;
  onRemove: () => void;
}) {

  const [expanded, setExpanded] = useState(false);

  const coffeeName = coffee._coffeeName || 'Untitled Coffee';

  return (
    <View style={brewStyles.brewLog}>

      {/* Header */}
      <View style={brewStyles.brewLogHeader}>
        <View style={brewStyles.brewLogHeading}>
          <Text style={brewStyles.brewLogTitle}>
            {coffeeName}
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
            ADDITIONAL COFFEE INFORMATION
          </Text>

          {hasValue(coffee._coffeeBrand) || 
           hasValue(coffee._coffeeOrigin) || 
           hasValue(coffee._coffeeRoast) || 
           hasValue(coffee._notes) ? (
            <>
              {hasValue(coffee._coffeeBrand) && (
                <DetailRow label="Brand" value={coffee._coffeeBrand} />
              )}

              {hasValue(coffee._coffeeOrigin) && (
                <DetailRow label="Origin" value={coffee._coffeeOrigin} />
              )}

              {hasValue(coffee._coffeeRoast) && (
                <DetailRow label="Roast" value={coffee._coffeeRoast} />
              )}

              {hasValue(coffee._notes) && (
                <DetailRow label="Coffee Notes" value={coffee._notes} />
              )}
            </>
            ) : (
            <AppText>No Additional Information</AppText>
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


export default function Coffees({navigation, route}: any) {

  const [isEditing, setEditing] = useState(false);
  const [coffeesArr, setCoffeesArr] = useState<Coffee[]>(coffees);
  const [refresh, setRefresh] = useState(false);

  
  const handleCoffeesUpdate = async () =>{
    try{
      coffees = coffeesArr;


      // updates the coffees in the brewlog screen. Basically syncs it
      brewLogs.forEach(brew => {       

        const updatedCoffee = coffees.find(
          coffee => coffee._index === brew._coffee?._index
        );

        if (updatedCoffee){
          brew._coffee = updatedCoffee;

        }
      });

      // Here is where I update the brewlogs storage. To match with the updated code above
      const jsonValueBrewLogs = JSON.stringify(brewLogs);
      await AsyncStorage.setItem('brewLogs', jsonValueBrewLogs);
      console.log("Brewlogs updated to storage.");

      console.log(coffees);

      const jsonValue = JSON.stringify(coffees);
      await AsyncStorage.setItem('coffees', jsonValue);
      console.log("Coffee updated to Storage.");
      navigation.goBack();
    }
    catch(e){
      console.error(e);
    }
  };

  const removeCoffee = (coffeeToRemove: Coffee) => {
    setCoffeesArr((currentCoffees) => currentCoffees.filter((coffee) => coffee !== coffeeToRemove));
  }

  const editCoffee = (coffee: Coffee) =>{
    navigation.navigate("Edit Coffee", {coffeeToEdit: coffee, coffeesArr, setCoffeesArr});
  }

  useFocusEffect(
      useCallback(() => {
        setRefresh(prev => !prev);
        setEditing(false);
      }, [])
    );


    return(
      <SafeAreaView style={brewStyles.safeArea}>
        <ScrollView contentContainerStyle={brewStyles.scrollContent} showsVerticalScrollIndicator={false}>

          <View style={brewStyles.pageHeader}>
            <View>
              <Text style={brewStyles.pageTitle}>Your Coffee Logs</Text>
              <Text style={brewStyles.pageSubtitle}>{coffeesArr.length} saved coffees</Text>
            </View>

            {coffeesArr.length > 0 && (
              <Pressable onPress={() => setEditing(!isEditing)}>
                <Text style={brewStyles.editToggle}>{isEditing ? 'Done' : 'Edit'}</Text>
              </Pressable>
            )}
          </View>

          <View style={brewStyles.brewLogList}>
            {coffeesArr.length > 0 ? (coffeesArr.map((coffee, index) => (
              <CoffeeLogItem 
              key={index}
              coffee={coffee}
              index={index}
              isEditing={isEditing}
              onEdit={() => editCoffee(coffee)}
              onRemove={() => removeCoffee(coffee)}/>
            ))
          ) : (
            <Text style={brewStyles.emptyText}>No coffee logs found.</Text>
          )}
          </View>
  
          {/*Save Changes */}
          <View style={{justifyContent: 'center', alignItems: 'center'}}>
            
            {coffees.length > 0 && (
              <CustomButton title="Save Changes" onPress={handleCoffeesUpdate}/>
            )}
          </View>

        </ScrollView>
      </SafeAreaView>
    );
}