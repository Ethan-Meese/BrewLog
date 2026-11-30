import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import React, {useState} from 'react';
import { View, Text, StyleSheet, Pressable, Button} from 'react-native';


type Settings = {
    brewBuddy: string;
    isMetric: boolean;
  }

export const settings: Settings = {
  brewBuddy: "",
  isMetric: true,
};

export default function Settings({navigation} : any) {

  const [isMetric, setMetric] = useState(settings.isMetric);
  const [brewBuddy, setBrewBuddy] = useState(settings.brewBuddy);

    const handleSettingsSave = async () => {
    try{
      settings.isMetric = isMetric;
      const isMetricJsonValue = JSON.stringify(settings.isMetric);
      await AsyncStorage.setItem('isMetric', isMetricJsonValue);

      settings.brewBuddy = brewBuddy;
      const brewBuddyJsonValue = JSON.stringify(settings.brewBuddy)
      await AsyncStorage.setItem('brewBuddy', brewBuddyJsonValue);

      console.log("Settings Updated.");
      navigation.goBack();
    }
    catch(e){
      console.error(e);
    }
  };

  return (
    <View style={styles.row}>
      <Pressable
        onPress={() => setMetric(true)} style={[styles.button, isMetric && styles.activeOn]}>
          <Text style={[styles.label, isMetric && styles.activeLabel]}>Metric</Text>
      </Pressable>

      <Pressable onPress={() => setMetric(false)} style={[styles.button, !isMetric && styles.activeOff]}>
        <Text style={[styles.label, !isMetric && styles.activeLabel]}>Imperial</Text>
      </Pressable>

      <Picker selectedValue={brewBuddy}
        onValueChange={(itemValue) => setBrewBuddy(itemValue)} style={{width:"50%"}}>
          <Picker.Item label="Coffee Bean" value="CoffeeBean"/>
          <Picker.Item label="Espresso" value="Espresso"/>
          <Picker.Item label="Cat" value="Cat"/>
          <Picker.Item label="Dog" value="Dog"/>
          <Picker.Item label="Red Panda" value="RedPanda"/>
        </Picker>

      <Button title="Save Settings" onPress={handleSettingsSave}/>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
  },
  activeOn: {
    backgroundColor: '#16a34a',
  },
  activeOff: {
    backgroundColor: '#dc2626',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  activeLabel: {
    color: '#ffffff',
  },
});