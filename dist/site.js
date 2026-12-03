const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');
const mobileLayout = window.matchMedia('(max-width: 47rem)');

function setMenu(open) {
  navigation.classList.toggle('is-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.querySelector('.menu-label').textContent = open ? 'Close' : 'Menu';
}

navigation.classList.add('enhanced');
menu.hidden = false;
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', (event) => {
  if (mobileLayout.matches && event.target.closest('a')) {
    setMenu(false);
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileLayout.matches && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
mobileLayout.addEventListener('change', () => setMenu(false));

const briefForm = document.querySelector('#brief-form');
const briefStatus = document.querySelector('#brief-status');
briefForm.hidden = false;
briefForm.addEventListener('input', (event) => {
  event.target.setCustomValidity('');
  briefStatus.textContent = '';
});

briefForm.addEventListener('submit', (event) => {
  event.preventDefault();
  for (const field of [briefForm.elements.name, briefForm.elements.details]) {
    if (!field.value.trim()) {
      field.setCustomValidity('Please enter some text.');
      field.reportValidity();
      return;
    }
  }

  const fields = new FormData(briefForm);
  const brief = [
    'NakothaCODE — Project brief',
    '',
    `Name: ${fields.get('name').trim()}`,
    `Email: ${fields.get('email').trim()}`,
    `Service: ${fields.get('service')}`,
    '',
    fields.get('details').trim(),
    '',
  ].join('\n');
  const url = URL.createObjectURL(new Blob([brief], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'nakothacode-project-brief.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  briefStatus.textContent = 'Your project brief is ready. Check your browser’s downloads.';
});
