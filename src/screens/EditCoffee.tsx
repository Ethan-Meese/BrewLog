import React, {useState} from 'react';
import { View, Text, StyleSheet, Button, TextInput, ScrollView} from 'react-native';
import { Coffee } from './AddCoffee';
import { coffeeStyles, styles } from '../styles';
import CustomButton from '../components/CustomButton';
import AppText from '../components/AppText';
import { SafeAreaView } from 'react-native-safe-area-context';
import BrewInput from '../components/BrewInput';

export default function AddCoffee({navigation, route}: any) {
    const {coffeeToEdit, coffeesArr, setCoffeesArr} = route.params
    const [coffeeName, setCoffeeName] = useState(coffeeToEdit._coffeeName);
    const [coffeeOrigin, setCoffeeOrigin] = useState(coffeeToEdit._coffeeOrigin);
    const [coffeeRoast, setCoffeeRoast] = useState(coffeeToEdit._coffeeRoast);
    const [coffeeBrand, setCoffeeBrand] = useState(coffeeToEdit._coffeeBrand);
    const [notes, setNotes] = useState(coffeeToEdit._notes);

    // Keeps current Index
    const newIndex = coffeeToEdit._index;

    const handleCoffeeEdit = () => {

        const updatedCoffee = {
        _coffeeName: coffeeName,
        _coffeeOrigin: coffeeOrigin,
        _coffeeRoast: coffeeRoast,
        _coffeeBrand: coffeeBrand,
        _notes: notes,
        _index: newIndex
        };


        console.log(updatedCoffee);

        const coffeeIndex = coffeesArr.findIndex(
              (coffee: Coffee) => coffee === coffeeToEdit
            );
        
            if (coffeeIndex !== -1) {
              const updatedBrews = [...coffeesArr];
              updatedBrews.splice(coffeeIndex, 1, updatedCoffee);
        
              setCoffeesArr(updatedBrews);
            }
            
        navigation.goBack();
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
                        <CustomButton title='Save Coffee' onPress={handleCoffeeEdit}/>
                    </View>
                    
                ) : (
                    <AppText style={{textAlign: "center"}}>Please enter a coffee Name</AppText>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}