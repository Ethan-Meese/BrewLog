import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { coffees } from './Coffees';
import { grinders } from './Grinders';
import { brewLogs } from './BrewLogs';
import { settings } from './Settings';


let welcomeMessege:string[] = ["Welcome", "Goodmorning!", "Another day another coffee!", 
                              "What are we feeling today?", "It's coffee time!", "I hope you're doing well!", 
                              "Todays a good day!", "Lets be honest...Nothing beats coffee"];
                              
function getRandomNumber(): number{
  return Math.floor(Math.random() * welcomeMessege.length)
}

export default function Dashboard({navigation}: any) {

    const [refresh, setRefresh] = useState(false);

    const getAllCoffeeData = async () => {
    try{
      //Get Coffee data from storage
      const coffeeJsonValue = await AsyncStorage.getItem('coffees');
      const grinderJsonValue = await AsyncStorage.getItem('grinders');
      const brewLogsJsonValue = await AsyncStorage.getItem('brewLogs');

      //Set coffee data into their variables for easy access

      if (coffeeJsonValue !== null){
        const parsedCoffees = JSON.parse(coffeeJsonValue);

        if (parsedCoffees.length > 0){
          coffees.push(...parsedCoffees);
          console.log("Success!", parsedCoffees, coffees);
        } 
      }

      if (grinderJsonValue !== null){
        const parsedGrinders = JSON.parse(grinderJsonValue);

        if (parsedGrinders.length > 0){
          grinders.push(...parsedGrinders);
          console.log("Success!", parsedGrinders, grinders);
        } 
      }

      if (brewLogsJsonValue !== null){
        const parsedBrewLogs = JSON.parse(brewLogsJsonValue);

        if (parsedBrewLogs.length > 0){
          brewLogs.push(...parsedBrewLogs);
          console.log("Success!", parsedBrewLogs, brewLogs);
        }
      }


    } catch (e){
      console.error(e);
    }
  }

  const getAllSettingsData = async () => {
    try{

      //Get settings data from storage
      const isMetricJsonValue = await AsyncStorage.getItem('isMetric');
      const brewBuddyJsonValue = await AsyncStorage.getItem('brewBuddy');

      //Set the settings data to variables so that I dont have to load from storage every time I need to access the data

        if (brewBuddyJsonValue !== null) {
        settings.brewBuddy = JSON.parse(brewBuddyJsonValue);
      }

      if (isMetricJsonValue !== null) {
        settings.isMetric = JSON.parse(isMetricJsonValue);
      }
    }
    catch(e){
      console.error(e);
    }
  }

  
  useFocusEffect(
    useCallback(() => {
      setRefresh(prev => !prev);
    }, [])
  );


  // This should load all coffee data at the start of the project
  useEffect(() => {
    getAllCoffeeData();
    getAllSettingsData();
  }, []);
  
  return (
    <View style={styles.container}>
      <Text>{welcomeMessege[getRandomNumber()]}</Text>
      <Button title="Add Brew" onPress={() => navigation.navigate("Add Brew")}/>
      <Button title="Brew Logs" onPress={() => navigation.navigate("Brew Logs")}/>
      <Button title="Coffees" onPress={() => navigation.navigate("Coffees")}/>
      <Button title="Grinders" onPress={() => navigation.navigate("Grinders")}/>
      <Button title="Add Coffee" onPress={() => navigation.navigate("Add Coffee")}/>
      <Button title="Add Grinder" onPress={() => navigation.navigate("Add Grinder")}/>
      <Button title="Settings" onPress={() => navigation.navigate("Settings")}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});

// Save the brewlogs whenever I save the coffees or grinders.