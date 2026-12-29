'use strict';
const byId = id => document.getElementById(id);
const form = byId('ticket'), topic = byId('topic'), dialog = byId('terms-dialog');
const box = byId('scrollbox'), consent = form.elements.consent;
const send = byId('send'), agree = byId('agree'), result = byId('result');

const initial = result.textContent;
let reached = false;
function resetChoice() {
  consent.value = '';
  send.disabled = true;
  reached = false;
  agree.disabled = true;
  result.textContent = initial;
}
function chooseTopic() {
  const key = location.hash.slice(1);
  if ([...topic.options].some(x => x.value === key)) topic.value = key;
  resetChoice();
}
function checkEnd() {
  if (!dialog.open || box.clientHeight <= 0) return;
  if (box.scrollTop + box.clientHeight >= box.scrollHeight - 2) reached = true;
  agree.disabled = !reached;
  byId('hint').textContent = reached ? 'Agree to return and enable Send.' : 'Scroll to the end to enable Agree.';
}
chooseTopic();
window.addEventListener('hashchange', chooseTopic);
window.addEventListener('pageshow', resetChoice);
byId('terms').addEventListener('click', () => {
  resetChoice();
  dialog.showModal();
  box.scrollTop = 0;
  box.focus();
  checkEnd();
});
box.addEventListener('scroll', checkEnd);
window.addEventListener('resize', checkEnd);
agree.addEventListener('click', () => {
  if (!dialog.open || !reached || agree.disabled) return;
  consent.value = 'ticket-v2.1';
  send.disabled = false;
  dialog.close();
  result.textContent = 'Terms accepted. Press Send to simulate submission.';
  send.focus();
});
byId('deny').addEventListener('click', () => {
  form.reset();
  resetChoice();
  dialog.close();
  form.hidden = true;
  byId('exit').hidden = false;
  byId('exit').focus();
});
dialog.addEventListener('cancel', resetChoice);
form.addEventListener('submit', e => {
  e.preventDefault();
  if (consent.value !== 'ticket-v2.1' || send.disabled || dialog.open) return;
  if (!byId('issue').value.trim()) {
    result.textContent = 'Describe the problem before continuing.';
    byId('issue').focus();
    return;
  }
  form.reset();
  resetChoice();
  result.textContent = 'Preview complete. Nothing was saved or sent.';
  result.focus();
});
