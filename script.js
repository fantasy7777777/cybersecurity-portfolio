const form = document.querySelector('#subscribe-form');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const note = document.querySelector('#form-note');
  note.textContent = 'Thanks for your interest. Newsletter signups will open once the email service is connected.';
  form.reset();
});
document.querySelector('#year').textContent = new Date().getFullYear();
