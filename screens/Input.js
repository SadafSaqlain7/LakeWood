import { View, TextInput, StyleSheet, Pressable, Image } from 'react-native';
import { useState } from 'react';
import { useRef } from 'react';
import LockImage from '../assets/svgs/Lock.svg';

export default function Input({
  value,
  onChangeText,
  placeholder,
  Icon,
  containerStyle,
  inputStyle,
  ...props
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <Pressable onPress={() => inputRef?.focus()}>
      <View
        style={[
          styles.container,
          isFocused && styles.focusedBorder,
          containerStyle,
        ]}
      >
        {Icon && Icon}

        <TextInput
          {...props}
          style={[styles.input, inputStyle]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 50,
    marginBottom: 16,
  },
  focusedBorder: {
    borderColor: '#2ecc71', // green highlight
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
});
