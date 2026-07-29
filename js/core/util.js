/* Utility functions — pure, no side effects */

(function (global) {
  'use strict';

  const Util = {};

  /* Numeric */
  Util.clamp = function (value, min, max) {
    return Math.max(min, Math.min(max, value));
  };

  Util.lerp = function (a, b, t) {
    return a + (b - a) * Util.clamp(t, 0, 1);
  };

  Util.roundHalfUp = function (value, decimals) {
    decimals = decimals || 0;
    const factor = Math.pow(10, decimals);
    return Math.round(value * factor) / factor;
  };

  /* Formatting */
  Util.formatMoney = function (value, locale) {
    locale = locale || 'en-US';
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  };

  Util.formatPercent = function (value, decimals) {
    decimals = decimals === undefined ? 2 : decimals;
    return Util.roundHalfUp(value * 100, decimals) + '%';
  };

  Util.formatNumber = function (value, decimals) {
    decimals = decimals === undefined ? 2 : decimals;
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(value);
  };

  Util.formatDate = function (date) {
    if (typeof date === 'string') date = new Date(date);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  Util.formatTime = function (date) {
    if (typeof date === 'string') date = new Date(date);
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(date);
  };

  /* Hashing */
  Util.hash = function (str) {
    // Simple deterministic hash for seeding PRNG
    let h = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      h = ((h << 5) - h) + char;
      h = h & h; // Convert to 32-bit int
    }
    return Math.abs(h);
  };

  /* HTML/String */
  Util.escapeHtml = function (text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function (m) { return map[m]; });
  };

  Util.unescapeHtml = function (text) {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = text;
    return textarea.value;
  };

  Util.debounce = function (fn, wait) {
    let timeout;
    return function () {
      const context = this;
      const args = arguments;
      clearTimeout(timeout);
      timeout = setTimeout(function () {
        fn.apply(context, args);
      }, wait);
    };
  };

  Util.throttle = function (fn, wait) {
    let last = 0;
    return function () {
      const now = Date.now();
      if (now - last >= wait) {
        last = now;
        fn.apply(this, arguments);
      }
    };
  };

  /* Arrays */
  Util.shuffle = function (array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  Util.sample = function (array) {
    return array[Math.floor(Math.random() * array.length)];
  };

  Util.findIndex = function (array, predicate) {
    for (let i = 0; i < array.length; i++) {
      if (predicate(array[i], i, array)) return i;
    }
    return -1;
  };

  Util.groupBy = function (array, keyFn) {
    const groups = {};
    array.forEach(function (item) {
      const key = keyFn(item);
      if (!groups[key]) groups[key] = [];
      groups[key].push(item);
    });
    return groups;
  };

  /* Objects */
  Util.merge = function (target, source) {
    const result = Object.assign({}, target);
    for (const key in source) {
      if (source.hasOwnProperty(key)) {
        if (typeof source[key] === 'object' && source[key] !== null && !Array.isArray(source[key])) {
          result[key] = Util.merge(result[key] || {}, source[key]);
        } else {
          result[key] = source[key];
        }
      }
    }
    return result;
  };

  Util.deepCopy = function (obj) {
    if (obj === null || typeof obj !== 'object') return obj;
    if (Array.isArray(obj)) return obj.map(Util.deepCopy);
    const copy = {};
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        copy[key] = Util.deepCopy(obj[key]);
      }
    }
    return copy;
  };

  /* Async */
  Util.wait = function (ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
  };

  /* Validation */
  Util.isValidEmail = function (email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  Util.isEmpty = function (value) {
    return value === null || value === undefined || value === '' ||
           (Array.isArray(value) && value.length === 0) ||
           (typeof value === 'object' && Object.keys(value).length === 0);
  };

  global.Util = Util;
})(window);
