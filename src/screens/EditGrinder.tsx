import React, {useState} from 'react';
import { View, Text, StyleSheet, Button, TextInput, ScrollView} from 'react-native';
import { Grinder } from './AddGrinder';
import { coffeeStyles, styles } from '../styles';
import CustomButton from '../components/CustomButton';
import AppText from '../components/AppText';
import BrewInput from '../components/BrewInput';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EditGrinder({navigation, route}: any) {
    const {grinderToEdit, grindersArr, setGrinderArr} = route.params;
    const [grinderName, setGrinderName] = useState(grinderToEdit._grinderName);
    const [notes, setNotes] = useState(grinderToEdit._notes);
    
    // Keeps the same index
    const newIndex = grinderToEdit._index;
  
    const handleGrinderEdit = () => {
        const updatedGrinder = {
        _grinderName: grinderName,
        _notes: notes,
        _index: newIndex
        };

        console.log(updatedGrinder);

        const grinderIndex = grindersArr.findIndex(
              (grinder: Grinder) => grinder === grinderToEdit
            );
        
            if (grinderIndex !== -1) {
              const updatedBrews = [...grindersArr];
              updatedBrews.splice(grinderIndex, 1, updatedGrinder);
        
              setGrinderArr(updatedBrews);
            }
        navigation.goBack();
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
                    <CustomButton title='Save Grinder' onPress={handleGrinderEdit}/>
                </View>
            ) : (
                <AppText style={{textAlign: "center"}}>Please enter a grinder name</AppText>
            )}

            </ScrollView>
        </SafeAreaView>
    );
}