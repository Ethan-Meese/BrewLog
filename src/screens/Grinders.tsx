import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, Button, ScrollView } from 'react-native';
import { Grinder } from './AddGrinder';
import { useFocusEffect } from '@react-navigation/native';
import { brewLogs } from './BrewLogs';
import { styles } from '../styles';
import AppText from '../components/AppText';
import CustomButton from '../components/CustomButton';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

export let grinders:Grinder[] = [];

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

  /* Keep for now
  const removeGrinder = (index: number) =>{
    const tempGrindersArr = [...grindersArr];
    tempGrindersArr.splice(index,1);
    setGrinderArr(tempGrindersArr);
  };
*/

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
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollcontainer} showsVerticalScrollIndicator={false}>
        <AppText>You have {grindersArr.length} grinders!</AppText>
        {(grindersArr.length > 0 || isEditing === true)&&(
          <>
            <CustomButton title={isEditing ? "Done" : "Edit Grinders"} onPress={() => setEditing(!isEditing)} />
          </>
        )}
        
        <AppText></AppText>

          {grindersArr.map((grinder, index) => (
            <View key={index}>
              <AppText>Grinder Name: {grinder._grinderName}</AppText>
              <AppText>Notes: {grinder._notes !== "" ? grinder._notes : "N/A"}</AppText>
              {isEditing && (
                <>
                  <CustomButton title="Remove Grinder" onPress={ () => removeGrinder(grinder)}/>
                  <CustomButton title="Edit Grinder" onPress={ () => editGrinder(grinder)}/>
                </>
              )}
              <AppText></AppText>
            </View>
          ))}

          {grinders.length > 0 && (
            <CustomButton title="Save" onPress={handleGrindersUpdate}/>
          )}

      </ScrollView>
    </SafeAreaView>
  );
}