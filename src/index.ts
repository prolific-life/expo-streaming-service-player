// Main exports
export { default as ExpoStreamingServicePlayerModule } from './ExpoStreamingServicePlayerModule';
export { default as useStreamingServicePlayer } from './useStreamingServicePlayer';

// Type exports
export type {
  ServiceType,
  TrackInfo,
  PlayerState,
  StreamingServiceConfig,
  SpotifyConfig,
  SoundCloudConfig,
  PandoraConfig,
  PlayerStateChangedEvent,
  PlayerErrorEvent,
  PlayerConnectedEvent,
  UseStreamingServicePlayerReturn,
  ExpoStreamingServicePlayerModuleEvents,
} from './ExpoStreamingServicePlayer.types';
