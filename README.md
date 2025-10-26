# Expo Streaming Service Player

A unified Expo native module for playing music from multiple streaming services including Spotify, SoundCloud, Pandora, and more.

## Overview

This module provides a consistent API for controlling music playback across different streaming services, starting with Spotify support. It abstracts the complexity of different streaming service SDKs behind a simple, React-friendly interface.

## Product Requirements

### Core Features

1. **Unified API**: Single interface for multiple streaming services
2. **React Hook**: `useStreamingServicePlayer` for easy integration
3. **Cross-Platform**: iOS and Android support
4. **TypeScript**: Full type safety
5. **Expo Compatible**: Built as an Expo native module

### Supported Services

- ✅ **Spotify** (Initial implementation)
- 🔄 **SoundCloud** (Planned)
- 🔄 **Pandora** (Planned)
- 🔄 **Apple Music** (Planned)
- 🔄 **YouTube Music** (Planned)

### API Design

#### Hook Interface

```typescript
interface UseStreamingServicePlayerProps {
  serviceType: 'Spotify' | 'SoundCloud' | 'Pandora';
  accessToken: string;
  clientId: string;
  getAccessToken: () => Promise<string>;
  
  // Service-specific IDs
  spotifyShowId?: string;
  spotifyTrackId?: string;
  soundCloudId?: string;
  pandoraId?: string;
}

interface StreamingServicePlayer {
  play: () => Promise<void>;
  pause: () => Promise<void>;
  setCurrentTime: (timeFromStart: number) => Promise<void>;
  currentTime: number;
  isPlaying: boolean;
  trackInfo?: TrackInfo;
}
```

#### Methods

- `play()` - Start/resume playback
- `pause()` - Pause playback
- `setCurrentTime(timeFromStart: number)` - Seek to specific time (in seconds)
- `currentTime` - Get current playback position (in seconds)

## Implementation Plan

### Phase 1: Foundation & Spotify Support

#### 1.1 Project Structure Setup
- [ ] Initialize Expo module structure
- [ ] Configure TypeScript
- [ ] Set up build system
- [ ] Create example app

#### 1.2 Core Module Architecture
- [ ] Create `ExpoStreamingServicePlayerModule` (native module)
- [ ] Implement `ExpoStreamingServicePlayerView` (if needed)
- [ ] Create TypeScript definitions
- [ ] Set up event system for player state changes

#### 1.3 Spotify Integration
- [ ] **iOS**: Integrate Spotify iOS SDK (latest version)
  - Reference: [Spotify iOS SDK Documentation](https://developer.spotify.com/documentation/ios)
  - Implement authentication flow
  - Implement playback control
  - Handle app lifecycle events
- [ ] **Android**: Integrate Spotify Android SDK (latest version)
  - Reference: [Spotify Android SDK Documentation](https://developer.spotify.com/documentation/android)
  - Implement authentication flow
  - Implement playback control
  - Handle connection management

#### 1.4 React Hook Implementation
- [ ] Create `useStreamingServicePlayer` hook
- [ ] Implement state management
- [ ] Add error handling
- [ ] Add loading states
- [ ] Implement event listeners

#### 1.5 Example App
- [ ] Create example app in `example/` directory
- [ ] Implement authentication flow
- [ ] Add playback controls UI
- [ ] Add track information display
- [ ] Add error handling UI

### Phase 2: Additional Services

#### 2.1 SoundCloud Integration
- [ ] Research SoundCloud API/SDK
- [ ] Implement SoundCloud authentication
- [ ] Implement SoundCloud playback control
- [ ] Add SoundCloud-specific features

#### 2.2 Pandora Integration
- [ ] Research Pandora API/SDK
- [ ] Implement Pandora authentication
- [ ] Implement Pandora playback control
- [ ] Add Pandora-specific features

### Phase 3: Advanced Features

#### 3.1 Enhanced Features
- [ ] Playlist support
- [ ] Queue management
- [ ] Shuffle/Repeat modes
- [ ] Volume control
- [ ] Crossfade support

#### 3.2 Developer Experience
- [ ] Comprehensive documentation
- [ ] TypeScript definitions
- [ ] Error handling guide
- [ ] Migration guides
- [ ] Performance optimization

## Technical Architecture

### Native Module Structure

```
expo-streaming-service-player/
├── src/                          # TypeScript source
│   ├── ExpoStreamingServicePlayer.ts
│   ├── ExpoStreamingServicePlayerView.tsx
│   ├── useStreamingServicePlayer.ts
│   └── types/
│       ├── Spotify.ts
│       ├── SoundCloud.ts
│       └── index.ts
├── ios/                          # iOS native code
│   ├── ExpoStreamingServicePlayerModule.swift
│   ├── ExpoStreamingServicePlayerView.swift
│   └── Spotify/
│       ├── SpotifyAuth.swift
│       └── SpotifyPlayer.swift
├── android/                      # Android native code
│   └── src/main/java/expo/modules/streamingserviceplayer/
│       ├── ExpoStreamingServicePlayerModule.kt
│       ├── ExpoStreamingServicePlayerView.kt
│       └── spotify/
│           ├── SpotifyAuth.kt
│           └── SpotifyPlayer.kt
├── example/                      # Example app
│   ├── App.tsx
│   ├── components/
│   └── screens/
└── docs/                         # Documentation
```

### Key Components

1. **Native Module**: Handles platform-specific streaming service integration
2. **React Hook**: Provides React-friendly interface
3. **Type Definitions**: Ensures type safety across services
4. **Event System**: Handles player state changes and errors
5. **Authentication**: Manages service-specific auth flows

## Dependencies

### Native Dependencies
- **iOS**: Spotify iOS SDK (latest)
- **Android**: Spotify Android SDK (latest)

### JavaScript Dependencies
- `expo` - Expo framework
- `react` - React framework
- `react-native` - React Native framework

## Development Workflow

1. **Setup**: Clone and install dependencies
2. **Development**: Use `expo run:ios` or `expo run:android`
3. **Testing**: Test on physical devices (required for Spotify)
4. **Building**: Use `expo-module build`

## Current Status

- [x] Project structure created
- [x] Package.json configured
- [ ] Native module implementation
- [ ] Spotify integration
- [ ] React hook implementation
- [ ] Example app
- [ ] Documentation

## Next Steps

1. Set up the basic Expo module structure
2. Implement Spotify authentication and playback control
3. Create the React hook interface
4. Build the example app
5. Test on physical devices
6. Add additional streaming services

## Contributing

This module follows Expo's best practices for native module development and uses the same patterns as `expo-calendar-kit`.

## License

MIT License - see LICENSE file for details.
