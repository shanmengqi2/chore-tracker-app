import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Import Screens
import LoginScreen from './LoginScreen';
import Screen_Signup from './Screen_Signup';
import FamilyCreationScreen from './Screen_CreateFamily'; // New screen for supervisors
import FamilyJoinScreen from './FamilyJoinScreen'; // New screen for members
import CreateTask from './CreateTask';

const Stack = createStackNavigator();

const AuthNavigator = () => {
    return (
        <Stack.Navigator initialRouteName="Login">
            <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Sign In' }} />
            <Stack.Screen name="Signup" component={Screen_Signup} options={{ title: 'Create Account' }} />
            <Stack.Screen name="FamilyCreation" component={FamilyCreationScreen} options={{ title: 'Create Family Group' }} />
            <Stack.Screen name="FamilyJoin" component={FamilyJoinScreen} options={{ title: 'Join Family Group' }} />
            <Stack.Screen name="CreateTask" component={CreateTask} options={{ title: 'Create Task' }} />

        </Stack.Navigator>
    );
};

export default AuthNavigator;