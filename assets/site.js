const supportedLanguages = new Set(['ar', 'en']);
const panels = [...document.querySelectorAll('[data-lang-panel]')];
const switches = [...document.querySelectorAll('[data-language-switch]')];
const localizedCopy = [...document.querySelectorAll('[data-copy-ar][data-copy-en]')];
const localizedLabels = [...document.querySelectorAll('[data-label-ar][data-label-en]')];
const localLinks = [...document.querySelectorAll('a[href^="/SummitQuizLegal/"]')];

function setLanguage(language, updateUrl = false) {
  const selected = supportedLanguages.has(language) ? language : 'ar';
  document.documentElement.lang = selected;
  document.documentElement.dir = selected === 'ar' ? 'rtl' : 'ltr';

  for (const panel of panels) panel.hidden = panel.dataset.langPanel !== selected;
  for (const control of switches) {
    control.setAttribute('aria-pressed', String(control.dataset.languageSwitch === selected));
  }
  for (const element of localizedCopy) {
    element.textContent = selected === 'en' ? element.dataset.copyEn : element.dataset.copyAr;
  }
  for (const element of localizedLabels) {
    element.setAttribute('aria-label', selected === 'en' ? element.dataset.labelEn : element.dataset.labelAr);
  }
  for (const link of localLinks) {
    const url = new URL(link.href);
    if (selected === 'en') url.searchParams.set('lang', selected);
    else url.searchParams.delete('lang');
    link.href = `${url.pathname}${url.search}${url.hash}`;
  }

  if (updateUrl) {
    const url = new URL(window.location.href);
    if (selected === 'ar') url.searchParams.delete('lang');
    else url.searchParams.set('lang', selected);
    if (url.hash === '#delete-account-ar' || url.hash === '#delete-account-en') {
      url.hash = `delete-account-${selected}`;
    }
    window.history.replaceState(null, '', url);
  }
}

for (const control of switches) {
  control.addEventListener('click', () => setLanguage(control.dataset.languageSwitch, true));
}

const requestedLanguage = new URL(window.location.href).searchParams.get('lang');
const deletionTarget = /^#delete-account-(ar|en)$/.exec(window.location.hash);
setLanguage(deletionTarget?.[1] ?? requestedLanguage ?? 'ar');
if (deletionTarget) {
  document.getElementById(deletionTarget[0].slice(1))?.scrollIntoView?.({ behavior: 'instant' });
}
