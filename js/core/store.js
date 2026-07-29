/* State management with localStorage fallback */

(function (global) {
  'use strict';

  const Store = {};
  let state = null;
  let storageAvailable = false;
  let inMemoryStore = {};

  /**
   * Initialize state — call before anything else
   */
  Store.init = function (initialState) {
    state = Util.deepCopy(initialState);
    storageAvailable = Store._testStorage();

    if (!storageAvailable) {
      Events.emit('storage:unavailable');
    }

    Store.save();
    return state;
  };

  /**
   * Get the entire state
   */
  Store.getState = function () {
    return Util.deepCopy(state);
  };

  /**
   * Update state by path (supports nested keys: 'progress.currentNodeId')
   */
  Store.setState = function (updates) {
    if (typeof updates === 'function') {
      updates = updates(state);
    }

    state = Util.merge(state, updates);
    Store.save();
    Events.emit('state:changed', Util.deepCopy(state));
  };

  /**
   * Atomic update at a path
   */
  Store.setIn = function (path, value) {
    const keys = path.split('.');
    let current = state;
    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i];
      if (!current[key]) current[key] = {};
      current = current[key];
    }
    current[keys[keys.length - 1]] = value;
    Store.save();
    Events.emit('state:changed', Util.deepCopy(state));
  };

  /**
   * Get a value by path
   */
  Store.getIn = function (path) {
    const keys = path.split('.');
    let current = state;
    for (let i = 0; i < keys.length; i++) {
      if (!current) return undefined;
      current = current[keys[i]];
    }
    return current;
  };

  /**
   * Save state to localStorage or in-memory
   */
  Store.save = function () {
    if (!state) return;

    const data = JSON.stringify(state);

    if (storageAvailable) {
      try {
        localStorage.setItem('loandesk-state', data);
      } catch (e) {
        console.warn('localStorage save failed:', e);
        inMemoryStore = Util.deepCopy(state);
      }
    } else {
      inMemoryStore = Util.deepCopy(state);
    }
  };

  /**
   * Load state from localStorage or in-memory
   */
  Store.load = function () {
    if (storageAvailable) {
      try {
        const data = localStorage.getItem('loandesk-state');
        if (data) {
          state = JSON.parse(data);
          return state;
        }
      } catch (e) {
        console.warn('localStorage load failed:', e);
        storageAvailable = false;
        Events.emit('storage:unavailable');
      }
    }

    if (!storageAvailable && inMemoryStore && Object.keys(inMemoryStore).length > 0) {
      state = Util.deepCopy(inMemoryStore);
      return state;
    }

    return null;
  };

  /**
   * Clear all state
   */
  Store.clear = function () {
    state = null;
    inMemoryStore = {};
    if (storageAvailable) {
      try {
        localStorage.removeItem('loandesk-state');
      } catch (e) {
        console.warn('localStorage clear failed:', e);
      }
    }
    Events.emit('state:cleared');
  };

  /**
   * Export state as JSON
   */
  Store.export = function () {
    return JSON.stringify(state, null, 2);
  };

  /**
   * Import state from JSON
   */
  Store.import = function (json) {
    try {
      const data = JSON.parse(json);
      state = data;
      Store.save();
      Events.emit('state:changed', Util.deepCopy(state));
      return true;
    } catch (e) {
      console.error('Import failed:', e);
      return false;
    }
  };

  /**
   * Check if storage is available
   */
  Store.isStorageAvailable = function () {
    return storageAvailable;
  };

  /**
   * Private: test localStorage availability
   */
  Store._testStorage = function () {
    try {
      const test = '__storage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (e) {
      return false;
    }
  };

  global.Store = Store;
})(window);
