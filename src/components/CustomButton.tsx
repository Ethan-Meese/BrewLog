import React from 'react';
import { Pressable, Text } from 'react-native';
import { styles } from '../styles';

type CustomButtonProps = {
  title: string;
  onPress: React.ComponentProps<typeof Pressable>['onPress'];
};

export default function CustomButton({ title, onPress }: CustomButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
      ]}
    >
      <Text style={styles.buttonTextStyle}>{title}</Text>
    </Pressable>
  );
}
