/* Hash-based router */

(function (global) {
  'use strict';

  const Router = {};
  const routes = {};
  let currentRoute = null;

  /**
   * Register a route handler
   * @param {string} pattern - e.g., '#/track', '#/case/:id', '#/debrief/:id'
   * @param {function} handler - called with params object
   */
  Router.register = function (pattern, handler) {
    routes[pattern] = handler;
  };

  /**
   * Navigate to a route
   */
  Router.navigate = function (path) {
    if (!path.startsWith('#')) {
      path = '#' + path;
    }
    window.location.hash = path;
  };

  /**
   * Start listening to hash changes
   */
  Router.start = function () {
    window.addEventListener('hashchange', Router._handleChange);
    Router._handleChange();
  };

  /**
   * Get current route info
   */
  Router.getCurrentRoute = function () {
    return currentRoute;
  };

  /**
   * Parse a hash route and match it against patterns
   */
  Router._parseHash = function (hash) {
    hash = hash.replace(/^#/, '');
    if (!hash || hash === '') hash = '/start';
    if (!hash.startsWith('/')) hash = '/' + hash;
    return hash;
  };

  /**
   * Match a path against a pattern (e.g., '/case/:id' matches '/case/m1-c01')
   */
  Router._matchPattern = function (pattern, path) {
    const patternParts = pattern.split('/').filter(Boolean);
    const pathParts = path.split('/').filter(Boolean);

    if (patternParts.length !== pathParts.length) return null;

    const params = {};
    for (let i = 0; i < patternParts.length; i++) {
      const patternPart = patternParts[i];
      const pathPart = pathParts[i];

      if (patternPart.startsWith(':')) {
        const key = patternPart.substring(1);
        params[key] = pathPart;
      } else if (patternPart !== pathPart) {
        return null;
      }
    }

    return params;
  };

  /**
   * Internal: handle hash change
   */
  Router._handleChange = function () {
    const hash = window.location.hash;
    const path = Router._parseHash(hash);

    // Try to match against registered patterns
    let matched = false;
    for (const pattern in routes) {
      const params = Router._matchPattern(pattern, path);
      if (params !== null) {
        currentRoute = { pattern: pattern, path: path, params: params };
        try {
          routes[pattern](params);
        } catch (e) {
          console.error('Route handler error:', e);
        }
        matched = true;
        break;
      }
    }

    if (!matched) {
      console.warn('No route matched:', path);
    }

    Events.emit('route:changed', currentRoute);
  };

  global.Router = Router;
})(window);
