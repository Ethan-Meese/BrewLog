import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button, ActivityIndicator } from 'react-native';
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

    const [brewBuddy, setBrewBuddy] = useState(settings.brewBuddy);
    const [isLoading, setIsLoading] = useState(true);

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
      setBrewBuddy(settings.brewBuddy);
    }, [])
  );


  useEffect(() => {
    let isMounted = true;

    const loadAppData = async () => {
      try {
        await Promise.all([
          getAllSettingsData(),
          getAllCoffeeData(),
        ]);
        if (isMounted) {
          setBrewBuddy(settings.brewBuddy);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void loadAppData();

    return () => {
      isMounted = false;
    };
  }, []);

  const renderBuddy = () => {
      switch (brewBuddy) {
        case "CoffeeBean":
          return <Text>Coffee Bean</Text>
        case "Espresso":
          return <Text>Espresso Buddy</Text>
        case "Cat":
          return <Text>Cat Buddy</Text>
        case "Dog":
          return <Text>Dog Buddy</Text>
        case "RedPanda":
          return <Text>Red Panda Buddy</Text>
        default:
          return <Text>Buddy Unknown</Text>
      }
  }

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Getting your coffee ready...</Text>
      </View>
    );
  }
  
  return (
    <View style={styles.container}>
      <Text>{welcomeMessege[getRandomNumber()]}</Text>
      <Text>{renderBuddy()}</Text>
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
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 12 },
});