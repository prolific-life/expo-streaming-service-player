import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useStreamingServicePlayer, ServiceType } from 'expo-streaming-service-player';

export default function App() {
  const [clientId, setClientId] = useState('');
  const [accessToken, setAccessToken] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);

  // Mock function to get access token - replace with your actual implementation
  const getAccessToken = async (): Promise<string> => {
    if (!accessToken) {
      throw new Error('Please enter an access token');
    }
    return accessToken;
  };

  const player = useStreamingServicePlayer({
    serviceType: 'Spotify' as ServiceType,
    accessToken,
    clientId,
    getAccessToken,
  });

  const handleInitialize = () => {
    if (!clientId || !accessToken) {
      Alert.alert('Error', 'Please enter both Client ID and Access Token');
      return;
    }
    setIsInitialized(true);
  };

  const handlePlay = async () => {
    try {
      await player.play();
    } catch (error) {
      Alert.alert('Error', `Failed to play: ${error}`);
    }
  };

  const handlePause = async () => {
    try {
      await player.pause();
    } catch (error) {
      Alert.alert('Error', `Failed to pause: ${error}`);
    }
  };

  const handleSeek = async () => {
    try {
      await player.setCurrentTime(30); // Seek to 30 seconds
    } catch (error) {
      Alert.alert('Error', `Failed to seek: ${error}`);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>Expo Streaming Service Player</Text>
        
        {!isInitialized ? (
          <View style={styles.setupContainer}>
            <Text style={styles.sectionTitle}>Setup</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Spotify Client ID"
              value={clientId}
              onChangeText={setClientId}
              autoCapitalize="none"
            />
            
            <TextInput
              style={styles.input}
              placeholder="Access Token"
              value={accessToken}
              onChangeText={setAccessToken}
              autoCapitalize="none"
              secureTextEntry
            />
            
            <TouchableOpacity style={styles.button} onPress={handleInitialize}>
              <Text style={styles.buttonText}>Initialize Player</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.playerContainer}>
            <Text style={styles.sectionTitle}>Player Controls</Text>
            
            <View style={styles.statusContainer}>
              <Text style={styles.statusText}>
                Connected: {player.isConnected ? 'Yes' : 'No'}
              </Text>
              <Text style={styles.statusText}>
                Playing: {player.isPlaying ? 'Yes' : 'No'}
              </Text>
              <Text style={styles.statusText}>
                Current Time: {Math.floor(player.currentTime)}s
              </Text>
              {player.trackInfo && (
                <Text style={styles.statusText}>
                  Track: {player.trackInfo.name} - {player.trackInfo.artist}
                </Text>
              )}
              {player.error && (
                <Text style={styles.errorText}>Error: {player.error}</Text>
              )}
            </View>
            
            <View style={styles.controlsContainer}>
              <TouchableOpacity style={styles.controlButton} onPress={handlePlay}>
                <Text style={styles.controlButtonText}>Play</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.controlButton} onPress={handlePause}>
                <Text style={styles.controlButtonText}>Pause</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.controlButton} onPress={handleSeek}>
                <Text style={styles.controlButtonText}>Seek to 30s</Text>
              </TouchableOpacity>
            </View>
            
            <TouchableOpacity 
              style={styles.resetButton} 
              onPress={() => setIsInitialized(false)}
            >
              <Text style={styles.buttonText}>Reset</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
  },
  setupContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#1DB954',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  playerContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
  },
  statusContainer: {
    backgroundColor: '#f8f8f8',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  statusText: {
    fontSize: 14,
    marginBottom: 5,
    color: '#666',
  },
  errorText: {
    fontSize: 14,
    color: '#e74c3c',
    marginTop: 5,
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  controlButton: {
    backgroundColor: '#1DB954',
    padding: 12,
    borderRadius: 6,
    minWidth: 80,
    alignItems: 'center',
  },
  controlButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  resetButton: {
    backgroundColor: '#e74c3c',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
});
