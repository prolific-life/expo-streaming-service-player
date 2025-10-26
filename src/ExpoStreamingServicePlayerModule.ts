import { NativeModule, requireNativeModule } from 'expo';
import { ExpoStreamingServicePlayerModuleEvents } from './ExpoStreamingServicePlayer.types';

declare class ExpoStreamingServicePlayerModule extends NativeModule<ExpoStreamingServicePlayerModuleEvents> {
  initialize(config: any): Promise<void>;
  play(): Promise<void>;
  pause(): Promise<void>;
  setCurrentTime(timeFromStart: number): Promise<void>;
  getCurrentTime(): Promise<number>;
  getIsPlaying(): Promise<boolean>;
  getIsConnected(): Promise<boolean>;
  getTrackInfo(): Promise<any>;
  disconnect(): Promise<void>;
  cleanup(): Promise<void>;
}

// This call loads the native module object from the JSI.
const ExpoStreamingServicePlayer = requireNativeModule<ExpoStreamingServicePlayerModule>('ExpoStreamingServicePlayer');

export default ExpoStreamingServicePlayer;
