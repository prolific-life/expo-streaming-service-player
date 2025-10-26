package expo.modules.streamingserviceplayer

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class ExpoStreamingServicePlayerModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("ExpoStreamingServicePlayer")

    AsyncFunction("initialize") { config: Map<String, Any> ->
      // TODO: Implement Spotify initialization
      println("ExpoStreamingServicePlayerModule: initialize called with config: $config")
    }

    AsyncFunction("play") {
      // TODO: Implement play functionality
      println("ExpoStreamingServicePlayerModule: play called")
    }

    AsyncFunction("pause") {
      // TODO: Implement pause functionality
      println("ExpoStreamingServicePlayerModule: pause called")
    }

    AsyncFunction("setCurrentTime") { timeFromStart: Double ->
      // TODO: Implement seek functionality
      println("ExpoStreamingServicePlayerModule: setCurrentTime called with: $timeFromStart")
    }

    AsyncFunction("getCurrentTime") { () ->
      // TODO: Implement get current time
      0.0
    }

    AsyncFunction("getIsPlaying") { () ->
      // TODO: Implement get is playing
      false
    }

    AsyncFunction("getIsConnected") { () ->
      // TODO: Implement get is connected
      false
    }

    AsyncFunction("getTrackInfo") { () ->
      // TODO: Implement get track info
      null
    }

    AsyncFunction("disconnect") {
      // TODO: Implement disconnect
      println("ExpoStreamingServicePlayerModule: disconnect called")
    }

    AsyncFunction("cleanup") {
      // TODO: Implement cleanup
      println("ExpoStreamingServicePlayerModule: cleanup called")
    }

    // Defines event names that the module can send to JavaScript.
    Events("onPlayerStateChanged", "onPlayerError", "onPlayerConnected")
  }
}
