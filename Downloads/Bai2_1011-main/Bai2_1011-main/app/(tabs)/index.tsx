import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

export default function AverageScoreScreen() {
  const [mathScore, setMathScore] = useState('');
  const [physicsScore, setPhysicsScore] = useState('');
  const [chemistryScore, setChemistryScore] = useState('');
  const [average, setAverage] = useState<number | null>(null);

  const calculateAverage = () => {
    const math = parseFloat(mathScore);
    const physics = parseFloat(physicsScore);
    const chemistry = parseFloat(chemistryScore);

    if (isNaN(math) || isNaN(physics) || isNaN(chemistry)) {
      Alert.alert('Lỗi', 'Vui lòng nhập điểm hợp lệ cho cả 3 môn.');
      return;
    }

    const avg = (math + physics + chemistry) / 3;
    setAverage(avg);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tính điểm trung bình</Text>
      <TextInput
        style={styles.input}
        placeholder="Điểm Toán"
        keyboardType="numeric"
        value={mathScore}
        onChangeText={setMathScore}
      />
      <TextInput
        style={styles.input}
        placeholder="Điểm Lý"
        keyboardType="numeric"
        value={physicsScore}
        onChangeText={setPhysicsScore}
      />
      <TextInput
        style={styles.input}
        placeholder="Điểm Hóa"
        keyboardType="numeric"
        value={chemistryScore}
        onChangeText={setChemistryScore}
      />
      <Button title="Tính điểm" onPress={calculateAverage} />
      {average !== null && (
        <Text style={styles.result}>Điểm trung bình: {average.toFixed(2)}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  result: {
    marginTop: 20,
    fontSize: 18,
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
