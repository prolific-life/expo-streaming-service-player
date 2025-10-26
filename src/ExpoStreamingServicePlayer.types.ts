// import type { StyleProp, ViewStyle } from 'react-native';

// Service Types
export type ServiceType = 'Spotify' | 'SoundCloud' | 'Pandora' | 'AppleMusic' | 'YouTubeMusic';

// Track Information
export interface TrackInfo {
  id: string;
  name: string;
  artist: string;
  album?: string;
  duration: number; // in seconds
  imageUrl?: string;
  uri: string;
}

// Player State
export interface PlayerState {
  isPlaying: boolean;
  currentTime: number; // in seconds
  duration: number; // in seconds
  track?: TrackInfo;
  service: ServiceType;
}

// Service Configuration
export interface SpotifyConfig {
  clientId: string;
  accessToken: string;
  showId?: string;
  trackId?: string;
}

export interface SoundCloudConfig {
  clientId: string;
  accessToken: string;
  trackId?: string;
}

export interface PandoraConfig {
  clientId: string;
  accessToken: string;
  stationId?: string;
}

// Main Configuration
export interface StreamingServiceConfig {
  serviceType: ServiceType;
  accessToken: string;
  clientId: string;
  getAccessToken: () => Promise<string>;
  
  // Service-specific configurations
  spotify?: SpotifyConfig;
  soundCloud?: SoundCloudConfig;
  pandora?: PandoraConfig;
}

// Player Events
export interface PlayerStateChangedEvent {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  track?: TrackInfo;
}

export interface PlayerErrorEvent {
  code: string;
  message: string;
  service: ServiceType;
}

export interface PlayerConnectedEvent {
  service: ServiceType;
  isConnected: boolean;
}

// Hook Return Type
export interface UseStreamingServicePlayerReturn {
  // Player Controls
  play: () => Promise<void>;
  pause: () => Promise<void>;
  setCurrentTime: (timeFromStart: number) => Promise<void>;
  
  // State
  currentTime: number;
  isPlaying: boolean;
  isConnected: boolean;
  trackInfo?: TrackInfo;
  error?: string;
  
  // Service Info
  serviceType: ServiceType;
}

// Native Module Events
export type ExpoStreamingServicePlayerModuleEvents = {
  onPlayerStateChanged: (state: PlayerStateChangedEvent) => void;
  onPlayerError: (error: PlayerErrorEvent) => void;
  onPlayerConnected: (connected: PlayerConnectedEvent) => void;
};

// Module Functions
export interface ExpoStreamingServicePlayerModule {
  // Initialization
  initialize(config: StreamingServiceConfig): Promise<void>;
  
  // Player Controls
  play(): Promise<void>;
  pause(): Promise<void>;
  setCurrentTime(timeFromStart: number): Promise<void>;
  
  // State Queries
  getCurrentTime(): Promise<number>;
  getIsPlaying(): Promise<boolean>;
  getIsConnected(): Promise<boolean>;
  getTrackInfo(): Promise<TrackInfo | null>;
  
  // Cleanup
  disconnect(): Promise<void>;
  cleanup(): Promise<void>;
}
