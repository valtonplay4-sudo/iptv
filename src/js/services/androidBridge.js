// Android Studio WebView Native Bridge Layer
// Safe wrapper that communicates with Android native player/UI when embedded,
// while degrading gracefully in standard mobile/desktop browsers.

function getNativePlayerInterface() {
  return window.AndroidPlayer || window.AndroidBridge || null;
}

export const androidBridge = {
  isEmbedded() {
    return Boolean(getNativePlayerInterface());
  },

  playChannel(channel) {
    const native = getNativePlayerInterface();
    if (native && typeof native.playChannel === 'function') {
      try {
        native.playChannel(JSON.stringify(channel));
      } catch (err) {
        console.warn('AndroidBridge playChannel failed:', err);
      }
    }
  },

  togglePlayPause(isPlaying) {
    const native = getNativePlayerInterface();
    if (native && typeof native.togglePlayPause === 'function') {
      try {
        native.togglePlayPause(Boolean(isPlaying));
      } catch {
        // Ignore bridge error
      }
    }
  },

  setVolume(levelPercent) {
    const native = getNativePlayerInterface();
    if (native && typeof native.setVolume === 'function') {
      try {
        native.setVolume(Math.round(levelPercent));
      } catch {
        // Ignore bridge error
      }
    }
  },

  setBrightness(levelPercent) {
    const native = getNativePlayerInterface();
    if (native && typeof native.setBrightness === 'function') {
      try {
        native.setBrightness(Math.round(levelPercent));
      } catch {
        // Ignore bridge error
      }
    }
  },

  setFullscreen(enabled) {
    const native = getNativePlayerInterface();
    if (native && typeof native.setFullscreen === 'function') {
      try {
        native.setFullscreen(Boolean(enabled));
      } catch {
        // Ignore bridge error
      }
    }
  },

  onRouteChanged(route) {
    const native = getNativePlayerInterface();
    if (native && typeof native.onRouteChanged === 'function') {
      try {
        native.onRouteChanged(route);
      } catch {
        // Ignore bridge error
      }
    }
  },

  rateOnPlayStore() {
    const native = getNativePlayerInterface();
    if (native && typeof native.openPlayStore === 'function') {
      native.openPlayStore();
      return true;
    }
    return false;
  },

  shareApp(payload) {
    const native = getNativePlayerInterface();
    if (native && typeof native.shareApp === 'function') {
      native.shareApp(payload.title, payload.text, payload.url);
      return true;
    }
    return false;
  }
};

export function registerCPlusGlobalBridge(handlers) {
  window.CPlusBridge = {
    version: '1.0.0',
    setChannels(channelsArray) {
      if (Array.isArray(channelsArray) && handlers.onExternalChannels) {
        handlers.onExternalChannels(channelsArray);
      }
    },
    setPlaybackState(isPlaying) {
      if (handlers.onNativePlaybackState) {
        handlers.onNativePlaybackState(Boolean(isPlaying));
      }
    },
    setProgramInfo(channelId, epgData) {
      if (handlers.onExternalEpg) {
        handlers.onExternalEpg(channelId, epgData);
      }
    },
    handleBack() {
      if (handlers.onHardwareBack) {
        return handlers.onHardwareBack();
      }
      return false;
    }
  };
}
