import React, {useState} from 'react';
import { View, Text, StyleSheet, Button, TextInput} from 'react-native';
import { coffees } from './Coffees';
import { styles } from '../styles';
import AppText from '../components/AppText';
import CustomButton from '../components/CustomButton';
import AsyncStorage from '@react-native-async-storage/async-storage';
export interface Coffee{
    _coffeeName: string;
    _coffeeOrigin: string;
    _coffeeRoast: string
    _coffeeBrand: string;
    _notes: string;
    _index: number;
};


export default function AddCoffee({navigation}: any) {
  
    const [coffeeName, setCoffeeName] = useState("");
    const [coffeeOrigin, setCoffeeOrigin] = useState("");
    const [coffeeRoast, setCoffeeRoast] = useState("");
    const [coffeeBrand, setCoffeeBrand] = useState("");
    const [notes, setNotes] = useState("");
    const newIndex = coffees.length === 0 ? 0 :
        coffees[coffees.length - 1]._index + 1;

    const handleCoffeeSave = async () => {
        try{
            const newCoffee = {
            _coffeeName: coffeeName,
            _coffeeOrigin: coffeeOrigin,
            _coffeeRoast: coffeeRoast,
            _coffeeBrand: coffeeBrand,
            _notes: notes,
            _index: newIndex
            };

            console.log(newCoffee);
            coffees.push(newCoffee);

            const jsonValue = JSON.stringify(coffees);
            await AsyncStorage.setItem('coffees', jsonValue);
            console.log("Coffee added to Storage.");
            navigation.goBack();
        }
        catch(e){
            console.error(e);
        }
    };

    return (

    <View style={styles.container}>

        <AppText>Coffee Name</AppText>
        <TextInput value={coffeeName} onChangeText={setCoffeeName} placeholder='Enter coffee name...' />

        <AppText></AppText>

        <AppText>Coffee Origin</AppText>
        <TextInput value={coffeeOrigin} onChangeText={setCoffeeOrigin} placeholder='Enter coffee origin...' />

        <AppText></AppText>

        <AppText>Coffee Roast</AppText>
        <TextInput value={coffeeRoast} onChangeText={setCoffeeRoast} placeholder='Enter coffee roast...' />

        <AppText></AppText>

        <AppText>Coffee Brand</AppText>
        <TextInput value={coffeeBrand} onChangeText={setCoffeeBrand} placeholder='Enter coffee brand...' />

        <AppText></AppText>

        <AppText>Notes</AppText>
        <TextInput value={notes} onChangeText={setNotes} placeholder='Enter notes...' />

        {coffeeName !== "" ?(
            <CustomButton title='Save Coffee ☕' onPress={handleCoffeeSave}/>
        ) : (
            <AppText>Please enter a coffee Name</AppText>
        )}
        
    </View>
  );
}