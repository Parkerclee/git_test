/* Compliance rules engine */

(function (global) {
  'use strict';

  const Rules = {};

  Rules.evaluateOption = function (caseState, option, config) {
    return [];
  };

  Rules.evaluateClose = function (caseState, decision, config) {
    return [];
  };

  Rules.evaluateCondition = function (caseState, ruleId, config) {
    return null;
  };

  global.Rules = Rules;
})(window);
