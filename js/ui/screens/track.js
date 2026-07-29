/* Career Track Screen — node progression */

(function (global) {
  'use strict';

  const TrackScreen = {};

  const MODULES = [
    { id: 0, title: 'The Money Map', description: 'Orientation & foundations' },
    { id: 1, title: 'Reading the File', description: 'Credit summary mastery' },
    { id: 2, title: 'Can They Afford It?', description: 'Affordability assessment' },
    { id: 3, title: 'What It Actually Costs', description: 'Pricing & amortization' },
    { id: 4, title: 'The Rules', description: 'Compliance under pressure' },
    { id: 5, title: 'Hard Conversations', description: 'Declines & difficult cases' },
    { id: 6, title: 'The Full Shift', description: 'Capstone assessment' }
  ];

  const NODES_PER_MODULE = {
    0: 3,
    1: 4,
    2: 4,
    3: 4,
    4: 4,
    5: 4,
    6: 1
  };

  /**
   * Render the track screen
   */
  TrackScreen.render = function () {
    const state = Store.getState();
    let html = `<div class="screen-track">`;
    html += `<h1 class="track-title">Career Track</h1>`;

    MODULES.forEach(function (module) {
      const nodeCount = NODES_PER_MODULE[module.id];
      const progress = TrackScreen.calculateModuleProgress(state, module.id);

      html += `
        <div class="module">
          <div class="module-header">
            <div>
              <h2 class="module-title">Module ${module.id}: ${module.title}</h2>
              <p style="font-size: var(--step--1); color: var(--ink-muted); margin-top: var(--space-1);">${module.description}</p>
            </div>
            <div class="module-progress">${progress.completed} / ${nodeCount}</div>
          </div>

          <div class="node-list">
            ${TrackScreen.renderModuleNodes(state, module.id, nodeCount)}
          </div>
        </div>
      `;
    });

    html += `</div>`;
    return html;
  };

  /**
   * Render nodes for a module
   */
  TrackScreen.renderModuleNodes = function (state, moduleId, count) {
    let html = '';

    for (let i = 1; i <= count; i++) {
      const nodeId = `m${moduleId}-n${i}`;
      const isUnlocked = state.progress.unlockedNodes.includes(nodeId);
      const result = state.progress.nodeResults[nodeId];
      const stars = result ? result.bestComposite : 0;

      const nodeType = i === count && moduleId !== 6 ? 'DRILL' : 'CASE';
      const icon = nodeType === 'DRILL' ? '⚡' : '📋';
      const title = nodeType === 'DRILL' ? `Drill ${i}` : `Case ${i}`;

      const lockedClass = isUnlocked ? '' : 'locked';
      const href = isUnlocked ? `#/case/${nodeId}` : '#';

      html += `
        <a href="${href}" class="node-item ${lockedClass}">
          <div class="node-icon">${isUnlocked ? icon : '🔒'}</div>
          <div class="node-info">
            <div class="node-title">${title}</div>
            <div class="node-meta">${nodeType}</div>
          </div>
          ${result ? Components.renderStars(Math.round(stars / 0.3)) : '<span style="color: var(--ink-muted);">Locked</span>'}
        </a>
      `;
    }

    return html;
  };

  /**
   * Calculate module progress
   */
  TrackScreen.calculateModuleProgress = function (state, moduleId) {
    const nodeCount = NODES_PER_MODULE[moduleId];
    let completed = 0;

    for (let i = 1; i <= nodeCount; i++) {
      const nodeId = `m${moduleId}-n${i}`;
      if (state.progress.nodeResults[nodeId]) {
        completed++;
      }
    }

    return { completed: completed, total: nodeCount };
  };

  /**
   * Initialize event handlers
   */
  TrackScreen.init = function () {
    const links = document.querySelectorAll('.node-item:not(.locked)');
    links.forEach(function (link) {
      link.addEventListener('click', function (e) {
        if (!this.href || this.href.endsWith('#')) {
          e.preventDefault();
        }
      });
    });
  };

  global.TrackScreen = TrackScreen;
})(window);
