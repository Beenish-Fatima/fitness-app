import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import { Ionicons } from '@expo/vector-icons';

const SettingsScreen = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [reminders, setReminders] = useState(false);
  const [stepGoal, setStepGoal] = useState('');
  const [intensity, setIntensity] = useState('Intermediate');

  useEffect(() => {
    const loadSettings = async () => {
      const mode = await AsyncStorage.getItem('darkMode');
      const rem = await AsyncStorage.getItem('reminders');
      const goal = await AsyncStorage.getItem('stepGoal');
      const pref = await AsyncStorage.getItem('intensity');
      if (mode) setDarkMode(mode === 'true');
      if (rem) setReminders(rem === 'true');
      if (goal) setStepGoal(goal);
      if (pref) setIntensity(pref);
    };
    loadSettings();
  }, []);

  const saveSettings = async () => {
    await AsyncStorage.setItem('darkMode', darkMode.toString());
    await AsyncStorage.setItem('reminders', reminders.toString());
    await AsyncStorage.setItem('stepGoal', stepGoal);
    await AsyncStorage.setItem('intensity', intensity);
    Alert.alert('Settings saved!');
  };

  const clearProgress = async () => {
    await AsyncStorage.removeItem('chestProgress');
    await AsyncStorage.removeItem('shoulderProgress');
    await AsyncStorage.removeItem('legsProgress');
    await AsyncStorage.removeItem('cardioProgress');
    Alert.alert('Progress cleared!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>App Settings</Text>

      <View style={styles.settingRow}>
        <Text style={styles.label}>Dark Mode</Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      <View style={styles.settingRow}>
        <Text style={styles.label}>Workout Reminders</Text>
        <Switch value={reminders} onValueChange={setReminders} />
      </View>

      <View style={styles.settingRow}>
        <Text style={styles.label}>Daily Step Goal</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={stepGoal}
          onChangeText={setStepGoal}
          placeholder="Enter steps (e.g. 8000)"
        />
      </View>

      <View style={styles.settingRow}>
        <Text style={styles.label}>Workout Intensity</Text>
        <Picker
          selectedValue={intensity}
          style={styles.picker}
          onValueChange={(itemValue) => setIntensity(itemValue)}
        >
          <Picker.Item label="Beginner" value="Beginner" />
          <Picker.Item label="Intermediate" value="Intermediate" />
          <Picker.Item label="Advanced" value="Advanced" />
        </Picker>
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={saveSettings}>
        <Ionicons name="save" size={20} color="#fff" />
        <Text style={styles.saveText}>Save Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.clearButton} onPress={clearProgress}>
        <Ionicons name="trash" size={20} color="#fff" />
        <Text style={styles.clearText}>Clear All Progress</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    flex: 1,
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  settingRow: {
    marginBottom: 20,
  },
  label: {
    fontSize: 18,
    marginBottom: 6,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 10,
    height: 40,
  },
  picker: {
    height: 40,
    width: '100%',
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 8,
    justifyContent: 'center',
    marginTop: 20,
  },
  saveText: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 10,
    fontWeight: 'bold',
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'red',
    padding: 12,
    borderRadius: 8,
    justifyContent: 'center',
    marginTop: 15,
  },
  clearText: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 10,
    fontWeight: 'bold',
  },
});

export default SettingsScreen;
