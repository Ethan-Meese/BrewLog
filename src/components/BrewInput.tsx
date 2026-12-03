import React from "react";
import { View, TextInput } from "react-native";
import AppText from "./AppText";
import { BrewInputProps } from "../screens/AddBrew";

export default function BrewInput({label, value, onChange, placeholder, keyboardType = "default"}: BrewInputProps){
  return(
    <View>
      <AppText>{label}</AppText>
      <TextInput
      value={value}
      onChangeText={onChange}
      placeholder={placeholder}
      placeholderTextColor={"#B5B9B2"}
      keyboardType={keyboardType}
      returnKeyType='done'
      />
    </View>
  );
}