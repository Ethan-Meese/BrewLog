import React, {useState} from 'react';
import { View, Text, StyleSheet, Button, TextInput} from 'react-native';
import { grinders } from './Grinders';
import { styles } from '../styles';
import AppText from '../components/AppText';
import CustomButton from '../components/CustomButton';
import AsyncStorage from '@react-native-async-storage/async-storage';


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
    <View style={styles.container}>

        <AppText>Grinder Name</AppText>
        <TextInput value={grinderName} onChangeText={setGrinderName} placeholder='Enter grinder name...' />

        <AppText></AppText>

        <AppText>Notes</AppText>
        <TextInput value={notes} onChangeText={setNotes} placeholder='Enter any notes...' />

        {grinderName !== "" ? (
        <CustomButton title='Save Grinder' onPress={handleGrinderSave}/>
        ) : (
            <AppText>Please enter a grinder name</AppText>
        )}

    </View>
  );
}