/* Certifications : masque automatiquement une section qui ne contient aucune carte. */
(() => {
  'use strict';
  document.querySelectorAll('[data-cert-section]').forEach(section => {
    section.hidden = !section.querySelector('.card');
  });
})();
