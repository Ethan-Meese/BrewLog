import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Button } from 'react-native';
import { Brew } from './AddBrew';
import { settings } from './Settings';
import { styles } from '../styles';
import AppText from '../components/AppText';
import CustomButton from '../components/CustomButton';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

export let brewLogs:Brew[] = [];

export default function BrewLogs({navigation, route}: any) {

  const[isEditing, setEditing] = useState(false);
  const[brewLogsArr, setBrewLogsArr] = useState<Brew[]>(brewLogs);
  const[brewMethodButtons, setBrewMethodButtons] = useState<Set<string>>(() => new Set(brewLogsArr.map((brew) => brew._brewMethod)));
  const[selectedBrewMethod, setSelectedBrewMethod] = useState("Any");
  const[refresh, setRefresh] = useState(false);



  const removeBrewLog = (brewtoRemove: Brew) =>{
    setBrewLogsArr((currentLogs) => currentLogs.filter((brew) => brew !== brewtoRemove));
  };

  const editBrewLog = (brewtoEdit: Brew) => {
    navigation.navigate("Edit Brew", {brewToEdit: brewtoEdit, brewLogsArr, setBrewLogsArr});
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

  useEffect(() => {
    brewMethodButtons.add("Any")
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollcontainer} showsVerticalScrollIndicator={false}>
      <AppText>You have {brewLogsArr.length} brew logs!</AppText>
      
        <ScrollView showsHorizontalScrollIndicator={false} horizontal={true}>
          {(brewLogsArr.length > 0 || isEditing === true) && (
            <CustomButton title={isEditing ? "Done" : "Edit BrewLogs"} onPress={() => setEditing(!isEditing)}/>
          )}

          {[...brewMethodButtons].map((brewMethod) =>(
            <View key={brewMethod}>
              <CustomButton title={brewMethod} onPress={() => setSelectedBrewMethod(brewMethod)}/>
            </View>
          ))}
        </ScrollView>
        
        {selectedBrewMethod != "Any" ? (
          <>
            {brewLogsArr.filter((brew) => brew._brewMethod === selectedBrewMethod).map((brew, index) => (
              <View key={index}>

                <AppText>Brew Method: {brew._brewMethod}</AppText>
                <AppText>Coffee Name: {brew._coffee?._coffeeName}</AppText>

                {brew._coffee?._coffeeBrand !== "" && (
                <AppText> Coffee Brand: {brew._coffee?._coffeeBrand}</AppText> 
                )}

                {brew._coffee?._coffeeOrigin !== "" && (
                <AppText> Coffee Origin: {brew._coffee?._coffeeOrigin}</AppText> 
                )}

                {brew._coffee?._coffeeRoast !== "" && (
                <AppText> Coffee Roast: {brew._coffee?._coffeeRoast}</AppText> 
                )}

                {brew._coffee?._notes !== "" && (
                <AppText> Coffee Notes: {brew._coffee?._notes}</AppText> 
                )}


                {brew._coffeeDose !== "" && (
                <AppText>Coffee Dose: {brew._coffeeDose}{settings.isMetric ? 'g' : 'oz'}</AppText>
                )}

                {brew._water !== "" && (
                <AppText>Water Dose: {brew._water}{settings.isMetric ? 'g' : 'fl oz'}</AppText>
                )}

                {brew._ratio !== null && (
                <AppText>Ratio: 1:{brew._ratio}</AppText>
                )}

                {brew._waterTemp !== "" && (
                <AppText>Water Tempature: {brew._waterTemp}{settings.isMetric ? '°C' : '°F'}</AppText>
                )}

                {brew._time !== "" && (
                <AppText>Coffee Dose: {brew._time}</AppText>
                )}


                <AppText>Grinder: {brew._grinder?._grinderName}</AppText>

                {brew._grindSize !== "" && (
                  <AppText>Grind Size: {brew._grindSize}</AppText>
                )}

                {brew._rating !== "" && (
                  <AppText>Brew Rating: {brew._rating}</AppText>
                )}

                {brew._notes !== "" && (
                  <AppText>Notes: {brew._notes}</AppText>
                )}

                {isEditing === true &&(
                  <>
                    <CustomButton title="Remove BrewLog" onPress={() => removeBrewLog(brew)}/>
                    <CustomButton title="Edit BrewLog" onPress={() => editBrewLog(brew)}/>
                  </>
                )}
                </View>
                ))}
              </>
            ) : (
              <>
                {brewLogsArr.map((brew, index) => (
                  <View key={index}>

                    <AppText>Brew Method: {brew._brewMethod}</AppText>
                    <AppText>Coffee Name: {brew._coffee?._coffeeName}</AppText>

                    {brew._coffee?._coffeeBrand !== "" && (
                    <AppText> Coffee Brand: {brew._coffee?._coffeeBrand}</AppText> 
                    )}

                    {brew._coffee?._coffeeOrigin !== "" && (
                    <AppText> Coffee Origin: {brew._coffee?._coffeeOrigin}</AppText> 
                    )}

                    {brew._coffee?._coffeeRoast !== "" && (
                    <AppText> Coffee Roast: {brew._coffee?._coffeeRoast}</AppText> 
                    )}

                    {brew._coffee?._notes !== "" && (
                    <AppText> Coffee Notes: {brew._coffee?._notes}</AppText> 
                    )}


                    {brew._coffeeDose !== "" && (
                    <AppText>Coffee Dose: {brew._coffeeDose} {settings.isMetric ? 'g' : 'oz'}</AppText>
                    )}

                    {brew._water !== "" && (
                    <AppText>Yield: {brew._water} {settings.isMetric ? 'g' : 'fl oz'}</AppText>
                    )}

                    {brew._ratio !== null && (
                    <AppText>Ratio: 1:{brew._ratio}</AppText>
                    )}

                    {brew._waterTemp !== "" && (
                    <AppText>Water Tempature: {brew._waterTemp}{settings.isMetric ? '°C' : '°F'}</AppText>
                    )}

                    {brew._time !== "" && (
                    <AppText>Time: {brew._time}</AppText>
                    )}


                    <AppText>Grinder: {brew._grinder?._grinderName}</AppText>

                    {brew._grindSize !== "" && (
                      <AppText>Grind Size: {brew._grindSize}</AppText>
                    )}

                    {brew._rating !== "" && (
                      <AppText>Brew Rating: {brew._rating}</AppText>
                    )}

                    {brew._notes !== "" && (
                      <AppText>Notes: {brew._notes}</AppText>
                    )}
                    <AppText></AppText>

                    {isEditing === true &&(
                      <>
                        <CustomButton title="Remove BrewLog" onPress={() => removeBrewLog(brew)}/>
                        <CustomButton title="Edit BrewLog" onPress={() => editBrewLog(brew)}/>
                      </>
                    )}
                    </View>
                  ))}
                </>
              )}

              <AppText></AppText>

          {brewLogs.length > 0 &&(
            <CustomButton title="Save" onPress={handleBrewLogsUpdate}/>
          )}
      </ScrollView>
    </SafeAreaView>
  );
}