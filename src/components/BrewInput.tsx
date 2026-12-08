import React from "react";
import { View, TextInput } from "react-native";
import AppText from "./AppText";
import { BrewInputProps } from "../screens/AddBrew";
import { styles } from "../styles";

export default function BrewInput({label, value, onChange, placeholder, keyboardType = "default"}: BrewInputProps){
  return(
    <View>
      <AppText style={{textAlign: 'center'}}>{label}</AppText>
      <TextInput
      value={value}
      onChangeText={onChange}
      placeholder={placeholder}
      placeholderTextColor={"#B5B9B2"}
      keyboardType={keyboardType}
      returnKeyType='done'
      style={styles.accent}/>
    </View>
  );
}