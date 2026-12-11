import React from "react";
import { View, TextInput } from "react-native";
import AppText from "./AppText";
import { BrewInputProps } from "../screens/AddBrew";
import { coffeeStyles, styles } from "../styles";

export default function BrewInput({label, value, onChange, placeholder, keyboardType = "default"}: BrewInputProps){
  return(
    <View style={coffeeStyles.inputContainer}>
      <AppText style={coffeeStyles.inputLabel}>{label}</AppText>
      <TextInput
      value={value}
      onChangeText={onChange}
      placeholder={placeholder}
      placeholderTextColor={"#B5B9B2"}
      selectionColor={'#C69B69'}
      keyboardType={keyboardType}
      returnKeyType='done'
      style={coffeeStyles.textInput}/>
    </View>
  );
}