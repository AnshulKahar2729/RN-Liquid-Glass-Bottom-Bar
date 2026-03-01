/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import * as React from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeBottomTabNavigator } from '@bottom-tabs/react-navigation';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const DARK_BG = '#0a0a0f';
const DARK_TEXT = '#ffffff';

const Tab = createNativeBottomTabNavigator();

function HomeScreen() {
  return (
    <View style={[styles.screen, styles.darkScreen]}>
      <Text style={[styles.text, styles.darkText]}>Home!</Text>
    </View>
  );
}

function SettingsScreen() {
  return (
    <View style={[styles.screen, styles.darkScreen]}>
      <Text style={[styles.text, styles.darkText]}>Settings!</Text>
    </View>
  );
}

function AppContent() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        tabBarActiveTintColor="#fff"
        tabBarInactiveTintColor="#888"
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: () => ({ sfSymbol: 'house' }),
          }}
        />
        <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{
            tabBarIcon: () => ({ sfSymbol: 'gear' }),
          }}
        />
         <Tab.Screen
          name="Explore"
          component={SettingsScreen}
          options={{
            tabBarIcon: () => ({ sfSymbol: 'globe' }),
          }}
        />
         <Tab.Screen
          name="Profile"
          component={SettingsScreen}
          options={{
            tabBarIcon: () => ({ sfSymbol: 'person' }),
          }}
        />
         <Tab.Screen
          name="Cart"
          component={SettingsScreen}
          options={{
            tabBarIcon: () => ({ sfSymbol: 'cart' }),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

function App() {
  return (
    <GestureHandlerRootView style={[styles.flex, styles.darkScreen]}>
      <SafeAreaProvider>
        <StatusBar barStyle="light-content" />
        <AppContent />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  darkScreen: {
    backgroundColor: DARK_BG,
  },
  text: {
    fontSize: 20,
  },
  darkText: {
    color: DARK_TEXT,
  },
});

export default App;
