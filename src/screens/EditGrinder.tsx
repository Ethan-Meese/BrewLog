import React, {useState} from 'react';
import { View, Text, StyleSheet, Button, TextInput} from 'react-native';
import { Grinder } from './AddGrinder';
import { styles } from '../styles';
import CustomButton from '../components/CustomButton';
import AppText from '../components/AppText';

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
    <View style={styles.container}>

        <AppText>Grinder Name</AppText>
        <TextInput value={grinderName} onChangeText={setGrinderName} placeholder='Enter grinder name...' />

        <AppText></AppText>

        <AppText>Notes</AppText>
        <TextInput value={notes} onChangeText={setNotes} placeholder='Enter any notes...' />

        {grinderName !== "" ? (
        <CustomButton title='Save Grinder' onPress={handleGrinderEdit}/>
        ) : (
            <AppText>Please enter a grinder name</AppText>
        )}

    </View>
  );
}