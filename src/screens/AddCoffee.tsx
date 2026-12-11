import React, {useState} from 'react';
import { View, Text, StyleSheet, Button, TextInput, ScrollView} from 'react-native';
import { coffees } from './Coffees';
import { coffeeStyles, styles } from '../styles';
import AppText from '../components/AppText';
import CustomButton from '../components/CustomButton';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';
import BrewInput from '../components/BrewInput';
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

        <SafeAreaView style={coffeeStyles.container}>
            <ScrollView contentContainerStyle={coffeeStyles.scrollContent}>

                <View style={coffeeStyles.header}>

                    <Text style={coffeeStyles.title}>Add Coffee</Text>
                    <Text style={coffeeStyles.subtitle}>Add a coffee to your log</Text>

                </View>

                <View style={coffeeStyles.divider}/>

                <View style={coffeeStyles.form}>

                    <View style={coffeeStyles.inputGroup}>
                        <BrewInput label='Coffee Name' value={coffeeName} onChange={setCoffeeName} placeholder='Enter coffee name...'/>
                    </View>

                    <View style={coffeeStyles.inputGroup}>
                        <BrewInput label='Coffee Origin' value={coffeeOrigin} onChange={setCoffeeOrigin} placeholder='Enter coffee origin...'/>
                    </View>

                    <View style={coffeeStyles.inputGroup}>
                        <BrewInput label='Coffee Roast' value={coffeeRoast} onChange={setCoffeeRoast} placeholder='Enter coffee roast...'/>
                    </View>

                    <View style={coffeeStyles.inputGroup}>
                        <BrewInput label='Coffee Brand' value={coffeeBrand} onChange={setCoffeeBrand} placeholder='Enter coffee brand...'/>
                    </View>

                    <View style={coffeeStyles.inputGroup}>
                        <BrewInput label='Notes' value={notes} onChange={setNotes} placeholder='Enter notes...'/>
                    </View>

                </View>
                    
                {coffeeName !== "" ?(
                    <View style={{justifyContent: 'center', alignItems: 'center'}}>
                        <CustomButton title='Save Coffee' onPress={handleCoffeeSave}/>
                    </View>
                    
                ) : (
                    <AppText style={{textAlign: "center"}}>Please enter a coffee Name</AppText>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

