(function (global) {
  'use strict';
  const ProgressScreen = {};
  ProgressScreen.render = function () { return '<div><p>Progress</p></div>'; };
  ProgressScreen.init = function () { };
  global.ProgressScreen = ProgressScreen;
})(window);
