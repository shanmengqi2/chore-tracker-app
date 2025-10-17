import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider, AuthContext } from './components/authContext';
import AuthNavigator from './views/AuthNavigator';
import MainNavigator from './views/MainNavigator';

function AppContent() {
  const { state } = useContext(AuthContext);

  if (state.isLoading) {
    return null; // 或者显示加载界面
  }

  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      {state.userToken ? <MainNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
