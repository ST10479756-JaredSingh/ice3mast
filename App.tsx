import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { Picker } from '@react-native-picker/picker'; // Import Picker from the correct package
import { useState } from 'react';

export default function App() {
  const [animal, setAnimal] = useState("dog");

  return (
    <View style={styles.container}>
      <Picker
        selectedValue={animal}     
        onValueChange={(itemValue) => setAnimal(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="Dog" value="dog" />
        <Picker.Item label="Cat" value="cat" />
        <Picker.Item label="Elephant" value="elephant" />
        <Picker.Item label="Lion" value="lion" />
        <Picker.Item label="Dolphin" value="dolphin" />
      </Picker>
      <Text style={styles.resultText}>Your favorite animal is: {animal}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 50,
  },
  picker: {
    height: 0,
    width: "100%",
  },
  resultText: {
    marginBottom: 90,
    fontSize: 18,
    color: "black", 
  },
});
