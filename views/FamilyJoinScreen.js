import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const FamilyJoinScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>加入家庭组页面</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 18,
  },
});

export default FamilyJoinScreen;
