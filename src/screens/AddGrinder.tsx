import React, {useState} from 'react';
import { View, Text, StyleSheet, Button, TextInput, ScrollView} from 'react-native';
import { grinders } from './Grinders';
import { coffeeStyles, styles } from '../styles';
import AppText from '../components/AppText';
import CustomButton from '../components/CustomButton';
import AsyncStorage from '@react-native-async-storage/async-storage';
import BrewInput from '../components/BrewInput';
import { SafeAreaView } from 'react-native-safe-area-context';


export interface Grinder{
    _grinderName: string;
    _notes: string;
    _index: number;
};

export default function AddGrinder({navigation}: any) {
    
    const [grinderName, setGrinderName] = useState("");
    const [notes, setNotes] = useState("");
    
    const newIndex = grinders.length === 0 ? 0 :
            grinders[grinders.length - 1]._index + 1;
  
    const handleGrinderSave = async () => {
        
        try {
            const newGrinder = {
            _grinderName: grinderName,
            _notes: notes,
            _index: newIndex
            };

            console.log(newGrinder);
            grinders.push(newGrinder);

            const jsonValue = JSON.stringify(grinders);
            await AsyncStorage.setItem('grinders', jsonValue);
            console.log("Grinder added to Storage.");
            navigation.goBack();
        }catch(e){
            console.error(e);
        } 
    };
  
    return (
        <SafeAreaView style={coffeeStyles.container}>
            <ScrollView style={coffeeStyles.scrollContent}>

                <View style={coffeeStyles.header}>

                    <Text style={coffeeStyles.title}>Add Grinder</Text>
                    <Text style={coffeeStyles.subtitle}>Add a grinder to your log</Text>

                </View>

                <View style={coffeeStyles.divider}/>

                <View style={coffeeStyles.form}>
                    <View style={coffeeStyles.inputGroup}>
                        <BrewInput label='Grinder Name' value={grinderName} onChange={setGrinderName} placeholder='Enter grinder name...'/>
                    </View>
                </View>

                <View style={coffeeStyles.inputGroup}>
                    <BrewInput label='Notes' value={notes} onChange={setNotes} placeholder='Enter any notes...'/>
                </View>

            {grinderName !== "" ? (
                <View style={{justifyContent: "center", alignItems: "center"}}>
                    <CustomButton title='Save Grinder' onPress={handleGrinderSave}/>
                </View>
            ) : (
                <AppText style={{textAlign: "center"}}>Please enter a grinder name</AppText>
            )}

            </ScrollView>
        </SafeAreaView>
    );
}