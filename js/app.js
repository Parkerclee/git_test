/* Application Bootstrap & Main Loop */

(function (global) {
  'use strict';

  const App = {};

  /**
   * Initialize the application
   */
  App.init = function () {
    console.log('Loan Desk initializing...');

    // 1. Set up routes
    App.setupRoutes();

    // 2. Try to load saved state
    const savedState = Store.load();

    if (savedState && savedState.player && savedState.player.id) {
      // Resume existing player
      Store.init(savedState);
      Router.navigate('#/track');
    } else {
      // New player
      Store.init({
        version: 1,
        player: { id: '', name: '', avatar: 'a01', createdAt: '', locale: 'en-US' },
        progress: {
          currentNodeId: '',
          nodeResults: {},
          unlockedNodes: [],
          badges: [],
          xp: 0,
          cultureCardsRead: []
        },
        currentShift: {},
        currentCase: {},
        portfolio: { loans: [], stats: { funded: 0, chargedOff: 0, prepaid: 0, complaints: 0 } },
        settings: { reducedMotion: false, sound: true, textSize: 'md', hintsEnabled: true },
        telemetry: { events: [] }
      });
      Router.navigate('#/start');
    }

    // 3. Start router
    Router.start();

    // 4. Listen for state changes
    Events.on('state:changed', App.handleStateChange);
    Events.on('storage:unavailable', App.handleStorageUnavailable);

    // 5. Check for localStorage issues
    if (!Store.isStorageAvailable()) {
      App.showStorageWarning();
    }

    console.log('Loan Desk ready');
  };

  /**
   * Set up all routes
   */
  App.setupRoutes = function () {
    Router.register('/start', App.handleRoute);
    Router.register('/track', App.handleRoute);
    Router.register('/shift/:id', App.handleRoute);
    Router.register('/case/:id', App.handleRoute);
    Router.register('/debrief/:id', App.handleRoute);
    Router.register('/report/:id', App.handleRoute);
    Router.register('/aftermath/:n', App.handleRoute);
    Router.register('/glossary', App.handleRoute);
    Router.register('/progress', App.handleRoute);
    Router.register('/export', App.handleRoute);
    Router.register('/trainer', App.handleRoute);
  };

  /**
   * Handle route navigation
   */
  App.handleRoute = function (params) {
    const route = Router.getCurrentRoute();
    const path = route.path;

    // Map routes to screen IDs
    const screenMap = {
      '/start': 'screen-start',
      '/track': 'screen-track',
      '/case': 'screen-workstation',
      '/debrief': 'screen-debrief',
      '/report': 'screen-report',
      '/aftermath': 'screen-aftermath',
      '/glossary': 'screen-glossary',
      '/progress': 'screen-progress',
      '/export': 'screen-export',
      '/trainer': 'screen-trainer',
      '/shift': 'screen-shift'
    };

    let screenId = null;
    for (const routePath in screenMap) {
      if (path.startsWith(routePath)) {
        screenId = screenMap[routePath];
        break;
      }
    }

    if (screenId) {
      // Render the appropriate screen
      const screenEl = document.getElementById(screenId);
      if (screenEl) {
        // Get the screen renderer
        const screenName = screenId.replace('screen-', '').split('-').map(function (word, idx) {
          return idx === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word.charAt(0).toUpperCase() + word.slice(1);
        }).join('');

        const screenClass = global[screenName + 'Screen'] || global.StartScreen;

        if (screenClass && screenClass.render) {
          try {
            const html = screenClass.render();
            screenEl.innerHTML = html;

            if (screenClass.init) {
              screenClass.init();
            }
          } catch (e) {
            console.error('Screen render error:', e);
            screenEl.innerHTML = '<p>Error loading screen</p>';
          }
        }
      }

      Components.setActiveScreen(screenId);
    } else {
      console.warn('No screen found for route:', path);
    }

    // Emit navigation event for analytics
    Events.emit('app:navigate', route);
  };

  /**
   * Handle state changes
   */
  App.handleStateChange = function (newState) {
    // State was already saved by Store.setState
    console.log('State updated');
  };

  /**
   * Handle storage unavailability
   */
  App.handleStorageUnavailable = function () {
    App.showStorageWarning();
  };

  /**
   * Show storage warning banner
   */
  App.showStorageWarning = function () {
    Components.showBanner(
      "Progress won't be saved when you close this tab. Use Export to save your results.",
      'warning',
      { dismissible: true }
    );
  };

  /**
   * Global error handler
   */
  window.addEventListener('error', function (e) {
    console.error('Uncaught error:', e.error);
    Components.showBanner(
      'An unexpected error occurred. Please try refreshing the page.',
      'warning'
    );
  });

  // Export for use
  global.App = App;

  // Auto-init when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', App.init);
  } else {
    App.init();
  }
})(window);
