/* Pub/Sub event system — tiny */

(function (global) {
  'use strict';

  const Events = {};
  const subscriptions = {};

  /**
   * Subscribe to an event
   * @param {string} eventName
   * @param {function} callback
   * @returns {function} unsubscribe function
   */
  Events.on = function (eventName, callback) {
    if (!subscriptions[eventName]) {
      subscriptions[eventName] = [];
    }
    subscriptions[eventName].push(callback);

    // Return unsubscribe function
    return function () {
      const idx = subscriptions[eventName].indexOf(callback);
      if (idx !== -1) {
        subscriptions[eventName].splice(idx, 1);
      }
    };
  };

  /**
   * Subscribe to an event once
   */
  Events.once = function (eventName, callback) {
    const unsubscribe = Events.on(eventName, function () {
      unsubscribe();
      callback.apply(this, arguments);
    });
    return unsubscribe;
  };

  /**
   * Emit an event
   */
  Events.emit = function (eventName, data) {
    if (!subscriptions[eventName]) return;
    subscriptions[eventName].forEach(function (callback) {
      try {
        callback(data);
      } catch (e) {
        console.error('Event error:', e);
      }
    });
  };

  /**
   * Off — unsubscribe all listeners for an event
   */
  Events.off = function (eventName) {
    if (eventName) {
      delete subscriptions[eventName];
    } else {
      for (const key in subscriptions) {
        delete subscriptions[key];
      }
    }
  };

  global.Events = Events;
})(window);
