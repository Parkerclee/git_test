/* Start Screen — player creation or resume */

(function (global) {
  'use strict';

  const StartScreen = {};

  const AVATARS = [
    { id: 'a01', emoji: '👨‍💼', label: 'Avatar 1' },
    { id: 'a02', emoji: '👩‍💼', label: 'Avatar 2' },
    { id: 'a03', emoji: '👨‍💻', label: 'Avatar 3' },
    { id: 'a04', emoji: '👩‍💻', label: 'Avatar 4' },
    { id: 'a05', emoji: '👨', label: 'Avatar 5' },
    { id: 'a06', emoji: '👩', label: 'Avatar 6' },
    { id: 'a07', emoji: '🧑‍💼', label: 'Avatar 7' },
    { id: 'a08', emoji: '👨‍🎓', label: 'Avatar 8' }
  ];

  const INITIAL_STATE = {
    version: 1,
    player: { id: '', name: '', avatar: 'a01', createdAt: '', locale: 'en-US' },
    progress: {
      currentNodeId: 'm0-n1',
      nodeResults: {},
      unlockedNodes: ['m0-n1'],
      badges: [],
      xp: 0,
      cultureCardsRead: []
    },
    currentShift: {},
    currentCase: {},
    portfolio: {
      loans: [],
      stats: { funded: 0, chargedOff: 0, prepaid: 0, complaints: 0 }
    },
    settings: { reducedMotion: false, sound: true, textSize: 'md', hintsEnabled: true },
    telemetry: { events: [] }
  };

  /**
   * Render the start screen
   */
  StartScreen.render = function () {
    const existingState = Store.load();
    let html = '';

    if (existingState && existingState.player && existingState.player.id) {
      // Show resume option
      html = StartScreen.renderResumeOption(existingState);
    } else {
      // Show new game form
      html = StartScreen.renderNewGameForm();
    }

    return html;
  };

  /**
   * Render the resume option
   */
  StartScreen.renderResumeOption = function (savedState) {
    const player = savedState.player;
    const avatar = StartScreen.getAvatarEmoji(player.avatar);

    return `
      <div class="screen-start">
        <div class="start-card">
          <h1 class="start-title">${CONFIG.lenderDisplayName}</h1>
          <p class="start-subtitle">Personal Loan Training Simulation</p>

          <div style="text-align: center; margin-bottom: var(--space-8);">
            <div style="font-size: 80px; margin-bottom: var(--space-4);">${avatar}</div>
            <h2>${player.name}</h2>
            <p class="text-muted">Started ${Util.formatDate(player.createdAt)}</p>
          </div>

          <div class="button-group">
            <button class="primary" id="resumeBtn">Resume</button>
            <button class="secondary" id="newGameBtn">New Game</button>
          </div>
        </div>
      </div>
    `;
  };

  /**
   * Render the new game form
   */
  StartScreen.renderNewGameForm = function () {
    const avatarGridHtml = AVATARS.map(function (avatar, idx) {
      return `
        <div class="avatar-option" data-avatar="${avatar.id}">
          <span style="font-size: 48px;">${avatar.emoji}</span>
        </div>
      `;
    }).join('');

    return `
      <div class="screen-start">
        <div class="start-card">
          <h1 class="start-title">${CONFIG.lenderDisplayName}</h1>
          <p class="start-subtitle">Personal Loan Training Simulation</p>

          <form id="createPlayerForm">
            <div class="form-group">
              <label class="form-label" for="playerName">Your Name</label>
              <input type="text" id="playerName" name="playerName" required maxlength="50" placeholder="Enter your name" />
              <div class="form-help">How should we address you?</div>
            </div>

            <div class="form-group">
              <label class="form-label">Choose Your Avatar</label>
              <div class="avatar-grid" id="avatarGrid">
                ${avatarGridHtml}
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="locale">Language & Region</label>
              <select id="locale" name="locale">
                <option value="en-US">English (US)</option>
              </select>
              <div class="form-help">You can change this later in settings.</div>
            </div>

            <div style="background-color: var(--flag-dim); border: 1px solid var(--flag); border-radius: var(--radius); padding: var(--space-4); margin: var(--space-6) 0; font-size: var(--step--1);">
              <strong>About this simulation:</strong> This is a training tool that teaches judgment through delayed consequence. Loans you fund will show their true performance 1–3 "months" later. No real customer data is used.
            </div>

            <div class="button-group">
              <button type="submit" class="primary">Start Training</button>
            </div>
          </form>
        </div>
      </div>
    `;
  };

  /**
   * Get avatar emoji
   */
  StartScreen.getAvatarEmoji = function (avatarId) {
    const avatar = AVATARS.find(function (a) { return a.id === avatarId; });
    return avatar ? avatar.emoji : '👨‍💼';
  };

  /**
   * Initialize event handlers
   */
  StartScreen.init = function () {
    const resumeBtn = document.getElementById('resumeBtn');
    const newGameBtn = document.getElementById('newGameBtn');
    const createForm = document.getElementById('createPlayerForm');
    const avatarGrid = document.getElementById('avatarGrid');

    if (resumeBtn) {
      resumeBtn.addEventListener('click', function () {
        const state = Store.load();
        if (state && state.player && state.player.id) {
          Store.init(state);
          Router.navigate('#/track');
        }
      });
    }

    if (newGameBtn) {
      newGameBtn.addEventListener('click', function () {
        location.reload();
      });
    }

    if (createForm) {
      createForm.addEventListener('submit', StartScreen.handleCreatePlayer);

      // Avatar selection
      if (avatarGrid) {
        avatarGrid.addEventListener('click', function (e) {
          const option = e.target.closest('.avatar-option');
          if (option) {
            const selected = avatarGrid.querySelector('.avatar-option.selected');
            if (selected) selected.classList.remove('selected');
            option.classList.add('selected');
            document.getElementById('selectedAvatar').value = option.dataset.avatar;
          }
        });

        // Select first avatar by default
        const firstOption = avatarGrid.querySelector('.avatar-option');
        if (firstOption) {
          firstOption.classList.add('selected');
        }
      }
    }
  };

  /**
   * Handle player creation
   */
  StartScreen.handleCreatePlayer = function (e) {
    e.preventDefault();

    const name = document.getElementById('playerName').value.trim();
    const locale = document.getElementById('locale').value;
    const avatarOption = document.querySelector('.avatar-option.selected');
    const avatar = avatarOption ? avatarOption.dataset.avatar : 'a01';

    if (!name) {
      Components.showBanner('Please enter your name', 'warning');
      return;
    }

    // Create initial state
    const initialState = Util.deepCopy(INITIAL_STATE);
    initialState.player.id = 'p_' + Util.hash(name + Date.now()).toString(36).substring(0, 10);
    initialState.player.name = name;
    initialState.player.avatar = avatar;
    initialState.player.createdAt = new Date().toISOString();
    initialState.player.locale = locale;

    // Initialize store and navigate
    Store.init(initialState);
    Router.navigate('#/track');
  };

  global.StartScreen = StartScreen;
})(window);
