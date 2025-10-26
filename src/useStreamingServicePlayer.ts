import { useState, useEffect, useCallback, useRef } from 'react';
import { NativeEventEmitter } from 'react-native';
import {
  UseStreamingServicePlayerReturn,
  StreamingServiceConfig,
  PlayerStateChangedEvent,
  PlayerErrorEvent,
  PlayerConnectedEvent,
  TrackInfo,
} from './ExpoStreamingServicePlayer.types';

import ExpoStreamingServicePlayerModule from './ExpoStreamingServicePlayerModule';
const eventEmitter = new NativeEventEmitter(ExpoStreamingServicePlayerModule as any);

export function useStreamingServicePlayer(config: StreamingServiceConfig): UseStreamingServicePlayerReturn {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTimeState] = useState(0);
  const [isConnected, setIsConnected] = useState(false);
  const [trackInfo, setTrackInfo] = useState<TrackInfo | undefined>();
  const [error, setError] = useState<string | undefined>();
  
  const isInitialized = useRef(false);
  const eventListeners = useRef<Array<() => void>>([]);

  // Initialize the player
  useEffect(() => {
    const initializePlayer = async () => {
      try {
        setError(undefined);
        await ExpoStreamingServicePlayerModule.initialize(config);
        isInitialized.current = true;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to initialize player');
      }
    };

    if (!isInitialized.current) {
      initializePlayer();
    }

    // Set up event listeners
    const onPlayerStateChanged = (state: PlayerStateChangedEvent) => {
      setIsPlaying(state.isPlaying);
      setCurrentTimeState(state.currentTime);
      setTrackInfo(state.track);
    };

    const onPlayerError = (error: PlayerErrorEvent) => {
      setError(`${error.service}: ${error.message}`);
    };

    const onPlayerConnected = (connected: PlayerConnectedEvent) => {
      setIsConnected(connected.isConnected);
    };

    // Add event listeners
    const stateListener = eventEmitter.addListener('onPlayerStateChanged', onPlayerStateChanged);
    const errorListener = eventEmitter.addListener('onPlayerError', onPlayerError);
    const connectedListener = eventEmitter.addListener('onPlayerConnected', onPlayerConnected);

    // Store listeners for cleanup
    eventListeners.current = [
      () => stateListener.remove(),
      () => errorListener.remove(),
      () => connectedListener.remove(),
    ];

    // Cleanup function
    return () => {
      eventListeners.current.forEach(remove => remove());
      if (isInitialized.current) {
        ExpoStreamingServicePlayerModule.cleanup();
        isInitialized.current = false;
      }
    };
  }, [config]);

  // Player control methods
  const play = useCallback(async () => {
    try {
      setError(undefined);
      await ExpoStreamingServicePlayerModule.play();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to play');
    }
  }, []);

  const pause = useCallback(async () => {
    try {
      setError(undefined);
      await ExpoStreamingServicePlayerModule.pause();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to pause');
    }
  }, []);

  const setCurrentTime = useCallback(async (timeFromStart: number) => {
    try {
      setError(undefined);
      await ExpoStreamingServicePlayerModule.setCurrentTime(timeFromStart);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to seek');
    }
  }, []);

  return {
    play,
    pause,
    setCurrentTime,
    currentTime,
    isPlaying,
    isConnected,
    trackInfo,
    error,
    serviceType: config.serviceType,
  };
}

export default useStreamingServicePlayer;
