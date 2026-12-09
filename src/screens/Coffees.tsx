import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, Button, ScrollView } from 'react-native';
import { Coffee } from './AddCoffee';
import { useFocusEffect } from '@react-navigation/native';
import { brewLogs } from './BrewLogs';
import { styles } from '../styles';
import AppText from '../components/AppText';
import CustomButton from '../components/CustomButton';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

export let coffees:Coffee[] = [];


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

  /* Keep for now just in case
  const removeCoffee = (index: number) =>{
    const tempCoffeeArr = [...coffeesArr];
    tempCoffeeArr.splice(index, 1);
    setCoffeesArr(tempCoffeeArr);
  };
  */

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

    // Update this screen next to make it look similar to the BrewLogs screen

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollcontainer} showsVerticalScrollIndicator={false}>
        
        <AppText>You have {coffeesArr.length} coffees</AppText>
        {(coffeesArr.length > 0 || isEditing === true)&&(
          <>
            <CustomButton title={isEditing ? "Done" : "Edit Coffees"} onPress={() => setEditing(!isEditing)} />
          </>
        )}

        <AppText></AppText>

          {coffeesArr.map((coffee, index) => (
            <View key={index}>
              <AppText>Coffee Name: {coffee._coffeeName}</AppText>
              <AppText>Coffee Origin: {coffee._coffeeOrigin !== "" ? coffee._coffeeOrigin : "N/A"}</AppText> 
              <AppText>Coffee Roast: {coffee._coffeeRoast !== "" ? coffee._coffeeRoast : "N/A"} </AppText>
              <AppText>Coffee Brand: {coffee._coffeeBrand !== "" ? coffee._coffeeBrand : "N/A"}</AppText>
              <AppText>Notes: {coffee._notes !== "" ? coffee._notes : "N/A"}</AppText>
              {isEditing && (
                <>
                  <CustomButton title="Remove Coffee" onPress={ () => removeCoffee(coffee)}/>
                  <CustomButton title="Edit Coffee" onPress={ () => editCoffee(coffee)}/>
                </>
              )}
              <AppText></AppText>
            </View>
          ))}

          <View style={{justifyContent: 'center', alignItems: 'center'}}>
            {coffees.length > 0 && (
            <CustomButton title="Save" onPress={handleCoffeesUpdate}/>
          )}
          </View>
          

      </ScrollView>
    </SafeAreaView>
    
  );
}