/* UI component render helpers */

(function (global) {
  'use strict';

  const Components = {};

  /**
   * Render a meter (C, T, Q, V)
   */
  Components.renderMeter = function (label, value, max, role) {
    const pct = Math.max(0, Math.min(100, (value / max) * 100));
    const isCritical = value < 0 || (label === 'C' && value < CONFIG.complianceFloor);

    return `
      <div class="meter" role="meter" aria-label="${label}" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="${max}">
        <div class="meter-label">${label}</div>
        <div class="meter-bar">
          <div class="meter-fill ${isCritical ? 'critical' : ''}" style="width: ${pct}%"></div>
        </div>
        <div class="meter-value">${Math.round(value)}</div>
      </div>
    `;
  };

  /**
   * Render a ledger line
   */
  Components.renderLedgerLine = function (entry) {
    const time = new Date(entry.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const deltaClass = entry.delta >= 0 ? 'positive' : 'negative';
    const sign = entry.delta >= 0 ? '+' : '';
    const violationClass = entry.isViolation ? 'violation' : '';

    return `
      <div class="ledger-line ${violationClass}" role="status" aria-live="polite">
        <div class="ledger-time">${time}</div>
        <div class="ledger-description">${Util.escapeHtml(entry.description)}</div>
        <div class="ledger-meter">${entry.meter}</div>
        <div class="ledger-delta ${deltaClass}">${sign}${entry.delta}</div>
      </div>
    `;
  };

  /**
   * Render a card
   */
  Components.renderCard = function (options) {
    const titleHtml = options.title ? `<h3>${options.title}</h3>` : '';
    const subtitleHtml = options.subtitle ? `<p class="card-subtitle">${options.subtitle}</p>` : '';

    return `
      <div class="card">
        ${titleHtml}
        ${subtitleHtml}
        ${options.body || ''}
      </div>
    `;
  };

  /**
   * Render a star rating
   */
  Components.renderStars = function (count) {
    let html = '<div class="star-rating">';
    for (let i = 0; i < 3; i++) {
      const filled = i < count ? 'filled' : '';
      html += `<span class="star ${filled}">★</span>`;
    }
    html += '</div>';
    return html;
  };

  /**
   * Render a badge
   */
  Components.renderBadge = function (name) {
    const badges = {
      CLEAN_SHEET:      { icon: '✓', label: 'Clean Sheet' },
      THE_RIGHT_NO:     { icon: '✓', label: 'The Right No' },
      DIGGER:           { icon: '⚙', label: 'Digger' },
      STRAIGHT_TALKER:  { icon: '💬', label: 'Straight Talker' },
      FRUGAL:           { icon: '⏱', label: 'Frugal' },
      LONG_VIEW:        { icon: '📊', label: 'Long View' },
      FIRST_DO_NO_HARM: { icon: '⚕', label: 'First, Do No Harm' },
      INTERPRETER:      { icon: '🌍', label: 'Interpreter' },
      STEADY_HAND:      { icon: '🤝', label: 'Steady Hand' },
      FULL_LEDGER:      { icon: '✅', label: 'Full Ledger' }
    };

    const badge = badges[name] || { icon: '🏆', label: name };
    return `
      <div class="badge">
        <span class="badge-icon">${badge.icon}</span>
        <span>${badge.label}</span>
      </div>
    `;
  };

  /**
   * Render token dots
   */
  Components.renderTokens = function (spent, budget) {
    const remaining = budget - spent;
    let html = '<div class="token-dots">';

    for (let i = 0; i < budget; i++) {
      let dotClass = '';
      if (i >= remaining) {
        if (remaining <= 2) {
          dotClass = 'warned';
        } else {
          dotClass = 'exhausted';
        }
      }
      html += `<div class="token-dot ${dotClass}"></div>`;
    }

    html += `<span class="text-small">${remaining} / ${budget}</span></div>`;
    return html;
  };

  /**
   * Render a modal overlay
   */
  Components.renderModal = function (title, body, buttons) {
    let buttonsHtml = '';
    if (buttons && Array.isArray(buttons)) {
      buttons.forEach(function (btn) {
        buttonsHtml += `<button class="${btn.class || 'primary'}" data-action="${btn.action}">${btn.label}</button>`;
      });
    }

    return `
      <div class="modal-overlay active">
        <div class="modal">
          <h2>${title}</h2>
          <div>${body}</div>
          <div class="button-group" style="margin-top: var(--space-6);">
            ${buttonsHtml}
          </div>
        </div>
      </div>
    `;
  };

  /**
   * Render a banner/alert
   */
  Components.renderBanner = function (message, type, dismissible) {
    const typeClass = type ? `banner ${type}` : 'banner';
    const dismissBtn = dismissible ? '<button class="banner-close">✕</button>' : '';

    return `
      <div class="${typeClass}" role="alert">
        <span>${message}</span>
        ${dismissBtn}
      </div>
    `;
  };

  /**
   * Create and inject a banner into the page
   */
  Components.showBanner = function (message, type, options) {
    options = options || {};
    const dismissible = options.dismissible !== false;
    const duration = options.duration || 0; // 0 = persistent

    const html = Components.renderBanner(message, type, dismissible);
    const container = document.getElementById('banners') || document.body;

    const div = document.createElement('div');
    div.innerHTML = html;
    const banner = div.firstElementChild;
    container.insertBefore(banner, container.firstChild);

    if (dismissible) {
      const closeBtn = banner.querySelector('.banner-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', function () {
          banner.remove();
        });
      }
    }

    if (duration > 0) {
      setTimeout(function () {
        if (banner.parentNode) banner.remove();
      }, duration);
    }

    return banner;
  };

  /**
   * Render a form group
   */
  Components.renderFormGroup = function (options) {
    const requiredAttr = options.required ? 'required' : '';
    const helpHtml = options.help ? `<div class="form-help">${options.help}</div>` : '';

    let inputHtml = '';
    if (options.type === 'textarea') {
      inputHtml = `<textarea class="form-control" name="${options.name}" ${requiredAttr}></textarea>`;
    } else if (options.type === 'select') {
      const optionsHtml = options.options.map(function (opt) {
        return `<option value="${opt.value}">${opt.label}</option>`;
      }).join('');
      inputHtml = `<select class="form-control" name="${options.name}" ${requiredAttr}>${optionsHtml}</select>`;
    } else {
      const type = options.type || 'text';
      inputHtml = `<input type="${type}" class="form-control" name="${options.name}" ${requiredAttr} />`;
    }

    return `
      <div class="form-group">
        <label class="form-label" for="${options.name}">${options.label}</label>
        ${inputHtml}
        ${helpHtml}
      </div>
    `;
  };

  /**
   * Animate a number counter
   */
  Components.animateCounter = function (element, from, to, duration) {
    duration = duration || 400;
    const startTime = Date.now();

    const animate = function () {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.round(Util.lerp(from, to, progress));
      element.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  };

  /**
   * Show/hide a screen
   */
  Components.setActiveScreen = function (screenId) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(function (screen) {
      screen.classList.remove('active');
    });

    const activeScreen = document.getElementById(screenId);
    if (activeScreen) {
      activeScreen.classList.add('active');
    }
  };

  global.Components = Components;
})(window);
