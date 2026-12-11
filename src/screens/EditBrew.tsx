import React, {useCallback, useState} from 'react';
import { View, Text, StyleSheet, Button, TextInput, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker'; // dropdown
import { grinders } from './Grinders';
import { coffees } from './Coffees';
import { settings } from './Settings';
import { styles } from '../styles';
import { Brew } from './AddBrew';
import AppText from '../components/AppText';
import BrewInput from '../components/BrewInput';
import CustomButton from '../components/CustomButton';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function EditBrew({navigation, route}: any) {

  const {brewToEdit, brewLogsArr, setBrewLogsArr} = route.params;

  const [brewMethod, setBrewMethod] = useState(brewToEdit._brewMethod);
  const [coffeeIndex, setCoffeeIndex] = useState<number | undefined>(() =>
    coffees.find(coffee => coffee._index === brewToEdit._coffee?._index)?._index ??
    coffees.find(coffee => coffee._coffeeName === brewToEdit._coffee?._coffeeName)?._index
  );
  const selectedCoffee =
    coffees.find(coffee => coffee._index === coffeeIndex) ?? brewToEdit._coffee ?? null;
  const [coffeeDose, setCoffeeDose] = useState(brewToEdit._coffeeDose);
  const [water, setWater] = useState(brewToEdit._water);
  // Ratio is made down below
  const [waterTemp, setWaterTemp] = useState(brewToEdit._waterTemp);
  const [time, setTime] = useState(brewToEdit._time);
  const [grinderIndex, setGrinderIndex] = useState<number | undefined>(() =>
    grinders.find(grinder => grinder._index === brewToEdit._grinder?._index)?._index ??
    grinders.find(grinder => grinder._grinderName === brewToEdit._grinder?._grinderName)?._index
  );
  const selectedGrinder =
    grinders.find(grinder => grinder._index === grinderIndex) ?? brewToEdit._grinder ?? null;
  const [grindSize, setGrindSize] = useState(brewToEdit._grindSize);
  const [rating, setRating] = useState(brewToEdit._rating);
  const [notes, setNotes] = useState(brewToEdit._notes);
  const [refresh, setRefresh] = useState(false);



  // Making the ratio calculation and converting it to work with the Text tag
  const doseNumber: number = parseFloat(coffeeDose);
  const waterNumber: number = parseFloat(water);
  const ratio: string | null = !isNaN(doseNumber) && doseNumber > 0 && !isNaN(waterNumber) ? (waterNumber / doseNumber).toFixed(1) : null;

  const handleBrewUpdate = () => {
    
    const updatedBrew: Brew = {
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
    console.log(updatedBrew);
    
    const brewIndex = brewLogsArr.findIndex(
      (brew: Brew) => brew === brewToEdit
    );

    if (brewIndex !== -1) {
      const updatedBrews = [...brewLogsArr];
      updatedBrews.splice(brewIndex, 1, updatedBrew);

      setBrewLogsArr(updatedBrews);
    }
    
    navigation.goBack();
  };

  useFocusEffect(
    useCallback(() => {
      setRefresh(prev => !prev);
    }, [])
  );
  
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
            onValueChange={setCoffeeIndex}
            style={styles.pickerContainer} itemStyle={styles.textPrimary}
          >
            {coffees.map(coffee => (
              <Picker.Item
                key={coffee._index}
                label={coffee._coffeeName}
                value={coffee._index}/>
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
            <BrewInput label={settings.isMetric ? 'Water Amount (g)' : 'Water Amount (fl oz)'} value={water} onChange={setWater} keyboardType='numeric' placeholder={settings.isMetric ? 'Enter water amount (g)...' : 'Enter water amount (fl oz)...'} />
            <AppText>{ratio !== null ? `Ratio is 1:${ratio}` : "Enter dose and water to get the ratio"}</AppText>
          </>
        )}
        
        {brewMethod === "Espresso" &&(
          <>
          <BrewInput label={settings.isMetric ? 'Espresso Yield (g)' : 'Espresso Yield (fl oz)'} value={water} onChange={setWater} keyboardType='numeric' placeholder={settings.isMetric ? 'Espresso yield (g)...' : 'Espressp yield (fl oz)...'} />
          <AppText>{ratio !== null ? `Ratio is 1:${ratio}` : "Enter dose and yield to get the ratio"}</AppText>
          </>
        )}

        <BrewInput label={settings.isMetric ? 'Water Tempature °C' : 'Water Tempature °F'} value={waterTemp} onChange={setWaterTemp} keyboardType='numeric' placeholder={settings.isMetric ? 'Enter water tempature °C...' : 'Enter water tempatire °F..'}/>

        <BrewInput label='Brew Time' value={time} onChange={setTime} placeholder='Enter brew time...' />

        {grinders.length > 0 && 
          <Picker
              selectedValue={grinderIndex}
              onValueChange={(itemValue) => setGrinderIndex(itemValue)}
              style={styles.pickerContainer} itemStyle={styles.textPrimary}>
              {grinders.map(grinder => (
                <Picker.Item
                  key={grinder._index}
                  label={grinder._grinderName}
                  value={grinder._index}/>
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
                <CustomButton title="Save Brew Log ☕" onPress={handleBrewUpdate}/>
              ) : (
                <AppText>Please select a coffee and a grinder</AppText>
              )}

      </ScrollView>
    </SafeAreaView>
  );
}