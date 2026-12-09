// App.js - the entry point.
// 1. Opens the database and loads the data when the app starts.
// 2. Sets up navigation: bottom tabs (Dashboard, Records) + a form screen on top.

import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Button as PaperButton, PaperProvider, Text as PaperText } from 'react-native-paper';

import { initDatabase } from './src/database/database';
import { useHealthStore } from './src/store/useHealthStore';
import DashboardScreen from './src/screens/DashboardScreen';
import RecordListScreen from './src/screens/RecordListScreen';
import AddEditRecordScreen from './src/screens/AddEditRecordScreen';
import { colors, paperTheme } from './src/theme/theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// The two main screens with a tab bar at the bottom
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: '#FFFFFF',
        tabBarStyle: { backgroundColor: paperTheme.colors.surface },
        tabBarActiveTintColor: colors.primary,
        tabBarIcon: ({ color, size }) => {
          const iconName = route.name === 'Dashboard' ? 'home' : 'list';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Records" component={RecordListScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [ready, setReady] = useState(false);
  const [startupError, setStartupError] = useState(null);
  const [setupAttempt, setSetupAttempt] = useState(0);
  const loadData = useHealthStore((state) => state.loadData);

  useEffect(() => {
    let active = true;

    async function setup() {
      setReady(false);
      setStartupError(null);
      try {
        await initDatabase(); // create table + dummy data
        await loadData();     // read data into the store
        if (active) setReady(true);
      } catch (e) {
        console.error('Startup error:', e);
        if (active) setStartupError('The local database could not be initialized.');
      }
    }
    setup();

    return () => {
      active = false;
    };
  }, [loadData, setupAttempt]);

  return (
    <PaperProvider theme={paperTheme}>
      {startupError ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <PaperText variant="bodyLarge" style={{ color: colors.error, textAlign: 'center' }}>
            {startupError}
          </PaperText>
          <PaperButton mode="contained" onPress={() => setSetupAttempt((attempt) => attempt + 1)}>
            Retry
          </PaperButton>
        </View>
      ) : !ready ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <NavigationContainer>
          <StatusBar style="light" />
          <Stack.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: colors.primary },
              headerTintColor: '#FFFFFF',
              headerTitleStyle: { fontWeight: '600' },
            }}
          >
            <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
            <Stack.Screen
              name="AddEditRecord"
              component={AddEditRecordScreen}
              options={({ route }) => ({
                title: route.params?.record ? 'Edit Record' : 'Add Record',
              })}
            />
          </Stack.Navigator>
        </NavigationContainer>
      )}
    </PaperProvider>
  );
}
