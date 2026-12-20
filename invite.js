// Dice Target invitation pages.
// The code travels in the URL fragment, is read here in the browser and is
// never sent anywhere by this page: no network request, no storage, no logging.
(function () {
  'use strict';

  var INVITE = /^[A-Za-z0-9_-]{32}$/;
  var CONFIRM = /^[0-9A-HJKMNP-TV-Z]{10}$/;
  var MAX_FRAGMENT = 64;

  var kind = document.body.getAttribute('data-kind');
  var raw = window.location.hash.slice(1);

  // Take the code out of the address bar and of this history entry.
  try {
    window.history.replaceState(null, '', window.location.pathname);
  } catch (e) {
    // Without it the page still works; nothing else to do.
  }

  var code = null;
  var shown = null;
  if (raw.length > 0 && raw.length <= MAX_FRAGMENT) {
    if (kind === 'invite' && INVITE.test(raw)) {
      code = raw;
      shown = raw.slice(0, 16) + '\n' + raw.slice(16);
    } else if (kind === 'confirm') {
      var parts = raw.split('.');
      if (parts.length === 2 && CONFIRM.test(parts[0]) && INVITE.test(parts[1])) {
        code = parts[0].slice(0, 5) + '-' + parts[0].slice(5);
        shown = code;
      }
    }
  }
  raw = null;

  var valid = document.getElementById('valid');
  var invalid = document.getElementById('invalid');
  if (code === null) {
    invalid.hidden = false;
    return;
  }

  var codeBox = document.getElementById('code');
  var button = document.getElementById('copy');
  var status = document.getElementById('status');
  codeBox.textContent = shown;
  valid.hidden = false;

  function selectCode() {
    var range = document.createRange();
    range.selectNodeContents(codeBox);
    var selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }

  function copied(ok) {
    status.textContent = ok
      ? 'Copied.'
      : 'Copying is not available here. The code is selected: copy it by hand.';
  }

  button.addEventListener('click', function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(
        function () { copied(true); },
        function () { selectCode(); copied(false); }
      );
      return;
    }
    selectCode();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    copied(ok);
  });
})();
