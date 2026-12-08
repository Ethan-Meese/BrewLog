import React, {useCallback, useState} from 'react';
import { View, Text, StyleSheet, Button, TextInput, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker'; // dropdown
import {brewLogs} from './BrewLogs';
import { grinders } from './Grinders';
import { Grinder } from './AddGrinder';
import { coffees } from './Coffees';
import { Coffee } from './AddCoffee';
import { settings } from './Settings';
import { styles } from '../styles';
import BrewInput from '../components/BrewInput';
import AppText from '../components/AppText';
import CustomButton from '../components/CustomButton';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

export interface Brew {
  _brewMethod: string;
  _coffee: Coffee | null;
  _coffeeDose: string;
  _water: string;
  _ratio: string | null;
  _waterTemp: string;
  _time: string;
  _grinder: Grinder | null;
  _grindSize:string;
  _rating:string;
  _notes:string;
};

export type BrewInputProps = {
  label: string;
  value: string;
  onChange: (text: string) => void;
  placeholder?: string;
  keyboardType?: "default" | "numeric";
};


export default function AddBrew({navigation}: any) {

  const [brewMethod, setBrewMethod] = useState("Espresso");
  const [coffeeIndex, setCoffeeIndex] = useState(0);
  //selected coffee sets the coffee by getting the index from coffeeIndex
  const selectedCoffee = coffees[coffeeIndex] ?? null;
  const [coffeeDose, setCoffeeDose] = useState("");
  const [water, setWater] = useState("");
  // Ratio is made down below
  const [waterTemp, setWaterTemp] = useState("");
  const [time, setTime] = useState("");
  const [grinderIndex, setGrinderIndex] = useState(0);
  const selectedGrinder = grinders[grinderIndex] ?? null;
  const [grindSize, setGrindSize] = useState("");
  const [rating, setRating] = useState("");
  const [notes, setNotes] = useState("");
  const [refresh, setRefresh] = useState(false);



  // Making the ratio calculation and converting it to work with the Text tag
  const doseNumber: number = parseFloat(coffeeDose);
  const waterNumber: number = parseFloat(water);
  const ratio: string | null = !isNaN(doseNumber) && doseNumber > 0 && !isNaN(waterNumber) ? (waterNumber / doseNumber).toFixed(1) : null;

  const handleBrewSave = async () => {
    try{

      const newBrew: Brew = {
        _brewMethod: brewMethod, 
        _coffee: selectedCoffee,
        _coffeeDose: coffeeDose,
        _water: water,
        _ratio: ratio,
        _waterTemp: waterTemp,
        _time: time,
        _grinder: selectedGrinder, 
        _grindSize: grindSize, 
        _rating: rating, 
        _notes: notes
      };
      console.log(newBrew);
      brewLogs.push(newBrew);

      const jsonValue = JSON.stringify(brewLogs);
      await AsyncStorage.setItem('brewLogs', jsonValue);
      console.log("Brew Log added to Storage.");
      navigation.goBack();
    }
    catch(e){
      console.error(e);
    }
  };

useFocusEffect(
  useCallback(() => {
    setRefresh(prev => !prev);
  }, [])
);

  //Maybe change how list is done because styling is very limited
  //Maybe change the rating to do number input only
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollcontainer} showsVerticalScrollIndicator={false}>

        <AppText>Brew Method</AppText> 

          <Picker selectedValue={brewMethod}
          onValueChange={(itemValue) => setBrewMethod(itemValue)} style={styles.pickerContainer} itemStyle={styles.textPrimary}>
            <Picker.Item label="Espresso" value="Espresso"/>
            <Picker.Item label="Pour-Over" value="Pour-Over"/>
            <Picker.Item label="Drip" value="Drip"/>
            <Picker.Item label="AeroPress" value="AeroPress"/>
            <Picker.Item label="French Press" value="French Press"/>
            <Picker.Item label="Chemex" value="Chemex"/>
            <Picker.Item label="Cold Brew" value="Cold Brew"/>
            <Picker.Item label="Moka Pot" value="Moka Pot"/>
            <Picker.Item label="Other" value="Other"/>
          </Picker>

          {coffees.length > 0 &&
          <Picker
            selectedValue={coffeeIndex}
            onValueChange={(itemValue) => setCoffeeIndex(itemValue)}
            style={styles.pickerContainer} itemStyle={styles.textPrimary}
          >
            {coffees.map((coffee, index) => (
              <Picker.Item
                key={index}
                label={coffee._coffeeName}
                value={index}/>
            ))}
          </Picker>}

          {coffees.length === 0 ? (
            <>  
            <AppText>Please add a coffee!</AppText>
            <CustomButton title="Add Coffee" onPress={() => navigation.navigate("Add Coffee")}/>
            </>
          ) : (
            <CustomButton title="Add Coffee" onPress={() => navigation.navigate("Add Coffee")}/>
          )}
          

        <BrewInput label={settings.isMetric ? 'Coffee Dose (g)' : 'Coffee Dose (oz)'} value={coffeeDose} onChange={setCoffeeDose} keyboardType='numeric' placeholder={settings.isMetric ? 'Enter coffee dose (g)...' : 'Enter coffee dose (oz)...'}/>


        {brewMethod !== "Espresso" &&(
          <>
            <BrewInput label={settings.isMetric ? 'Water Amount (g)' : 'Water Amount (fl oz)'} value={water} onChange={setWater} keyboardType='numeric' placeholder={settings.isMetric ? 'Enter water amount (g)...' : 'Enter water amount(fl oz)...'} />
            <AppText>{ratio !== null ? `Ratio is 1:${ratio}` : "Enter dose and water to get the ratio"}</AppText>
          </>
        )}
        
        {brewMethod === "Espresso" &&(
          <>
          <BrewInput label={settings.isMetric ? 'Espresso Yield (g)' : 'Espresso Yield (fl oz)'} value={water} onChange={setWater} keyboardType='numeric' placeholder={settings.isMetric ? 'Espresso yield (g)... ' : 'Espresso yield (fl oz)...'} />
          <AppText>{ratio !== null ? `Ratio is 1:${ratio}` : "Enter dose and yield to get the ratio"}</AppText>
          </>
        )}

        <BrewInput label={settings.isMetric ? 'Water Tempature (°C)' : 'Water Tempature (°F)'} value={waterTemp} onChange={setWaterTemp} keyboardType='numeric' placeholder={settings.isMetric ? 'Enter water tempature °C...' : 'Enter water tempature °F...'}/>

        <BrewInput label='Brew Time' value={time} onChange={setTime} placeholder='Enter brew time...' />

        {grinders.length > 0 && 
          <Picker
              selectedValue={grinderIndex}
              onValueChange={(itemValue) => setGrinderIndex(itemValue)}
              style={styles.pickerContainer} itemStyle={styles.textPrimary}>
              {grinders.map((grinder, index) => (
                <Picker.Item
                  key={index}
                  label={grinder._grinderName}
                  value={index}/>
              ))}
          </Picker>}

          {grinders.length === 0 ? (
          <>  
          <AppText>Please add a grinder!</AppText>
          <CustomButton title="Add Grinder" onPress={() => navigation.navigate("Add Grinder")}/>
          </>
        ) : (
          <CustomButton title="Add Grinder" onPress={() => navigation.navigate("Add Grinder")}/>
        )}

        <BrewInput label='Grind Size' value={grindSize} onChange={setGrindSize} keyboardType='numeric' placeholder='Enter grind size...'/>

        <BrewInput label='Rating' value={rating} onChange={setRating} placeholder='Enter rating...'/>

        <BrewInput label='Notes' value={notes} onChange={setNotes} placeholder='Enter notes...'/>


        {(grinders.length !== 0 || coffees.length !== 0) ? (
          <CustomButton title="Save Brew Log" onPress={handleBrewSave}/>
        ) : (
          <AppText>Please select a coffee and a grinder</AppText>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}