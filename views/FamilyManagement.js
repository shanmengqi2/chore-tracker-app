import { View, Text, StyleSheet } from 'react-native';

const FamilyManagement = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>家庭管理</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default FamilyManagement;
