import { education } from './education.js';
import { cities, regionalCalendar, services } from './directory.js';

const storageKey = 'mi-centro.school-id';
const byId = (id) => document.getElementById(id);
const selector = byId('selector');
const portal = byId('portal');
const cityField = byId('city');
const schoolField = byId('school');
const enter = byId('enter');
const cancel = byId('cancel');

const viewer = byId('viewer');
const viewerPage = byId('viewer-page');
const viewerBack = byId('viewer-back');

function openViewer({ name, url, detail, source, related, embedded = false, showContact = false }) {
  const { school } = activeSchool;
  const summary = byId('viewer-summary');
  byId('viewer-school').textContent = source ? 'Guía educativa' : school.name;
  byId('viewer-description').textContent = detail;
  const address = byId('viewer-address');
  const phone = byId('viewer-phone');
  address.hidden = !showContact;
  phone.hidden = !showContact;
  if (showContact) {
    address.textContent = school.address;
    phone.textContent = 'Llamar al ' + school.phone;
    phone.href = 'tel:+34' + school.phone.replaceAll(' ', '');
  }
  summary.hidden = embedded;
  viewerPage.hidden = !embedded;
  byId('viewer-title').textContent = name;
  const external = byId('viewer-external');
  external.href = url;
  external.textContent = source ?? 'Abrir página original';
  const relatedLink = byId('viewer-related');
  relatedLink.hidden = !related;
  if (related) {
    relatedLink.href = related.url;
    relatedLink.textContent = related.label;
  }
  viewerPage.title = name;
  if (embedded) viewerPage.src = url;
  viewer.showModal();
}

viewerBack.addEventListener('click', () => viewer.close());
viewer.addEventListener('close', () => viewerPage.removeAttribute('src'));

let activeSchool = null;
let selectionSaved = true;

function updateSchools(schoolId = '') {
  const city = cities.find(({ id }) => id === cityField.value);
  const schools = city?.schools ?? [];
  schoolField.replaceChildren(new Option(city ? 'Selecciona un centro' : 'Elige primero una ciudad', ''));
  for (const school of schools) schoolField.add(new Option(school.name, school.id));
  schoolField.value = schools.some(({ id }) => id === schoolId) ? schoolId : '';
  schoolField.disabled = schools.length === 0;
  enter.disabled = !schoolField.value;
}

const searchField = byId('portal-search');
const searchStatus = byId('search-status');

function searchable(text) {
  return text.toLocaleLowerCase('es').normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

const pages = [...portal.querySelectorAll('.portal-section')];
const navigation = [...portal.querySelectorAll('.section-nav a')];
let currentPage = pages[0];

function filterLinks() {
  const tokens = searchable(searchField.value).trim().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const item of currentPage.querySelectorAll('[data-search]')) {
    item.hidden = !tokens.every((token) => item.dataset.search.includes(token));
    if (!item.hidden) count++;
  }
  searchStatus.hidden = tokens.length === 0;
  searchStatus.textContent = count === 0 ? 'Sin resultados en esta página.' :
    count === 1 ? '1 resultado' : count + ' resultados';
}

function showPage(moveFocus = false) {
  currentPage = pages.find(({ id }) => '#' + id === location.hash) ?? pages[0];
  for (const page of pages) page.hidden = page !== currentPage;
  for (const link of navigation) {
    if (link.hash === '#' + currentPage.id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  searchField.value = '';
  filterLinks();
  const heading = byId(currentPage.getAttribute('aria-labelledby'));
  document.title = heading.textContent + ' | ' + activeSchool.school.name + ' | Mi Centro';
  if (moveFocus) {
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

searchField.addEventListener('input', filterLinks);
window.addEventListener('hashchange', () => {
  if (!portal.hidden) showPage(true);
});
for (const link of navigation) {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.hash !== location.hash) history.pushState(null, '', link.hash);
    showPage(true);
  });
}

function renderLinks(listId, entries) {
  const links = byId(listId);
  links.replaceChildren();
  for (const entry of entries) {
    const { name, url, detail, source, tags } = entry;
    const searchText = searchable([name, detail, source, tags].filter(Boolean).join(" "));
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    item.dataset.search = searchText;
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openViewer(entry);
    });
    link.textContent = name;
    item.append(link);
    links.append(item);
  }
}

function openPortal(city, school, moveFocus = true) {
  activeSchool = { city, school };
  byId('school-city').textContent = city.name + ' · ' + city.province;
  byId('school-title').textContent = school.name;
  byId('school-studies').textContent = school.studies;
  byId('school-address').textContent = school.address;
  const phone = byId('school-phone');
  phone.textContent = school.phone;
  phone.href = 'tel:+34' + school.phone.replaceAll(' ', '');
  renderLinks('news-links', [...school.news, regionalCalendar]);
  renderLinks('school-links', school.links);
  renderLinks('service-links', [school.secretary, ...services]);
  renderLinks('education-links', education);
  byId('storage-note').hidden = selectionSaved;
  const badge = byId('school-logo');
  badge.src = school.logo;
  portal.dataset.school = school.id;
  portal.style.setProperty('--accent', school.accent);
  portal.style.setProperty('--school-highlight', school.highlight);
  viewer.style.setProperty('--accent', school.accent);
  selector.hidden = true;
  portal.hidden = false;
  showPage();
  if (moveFocus) byId('school-title').focus();
}

for (const city of cities) cityField.add(new Option(city.name, city.id));
cityField.addEventListener('change', () => updateSchools());
schoolField.addEventListener('change', () => { enter.disabled = !schoolField.value; });

byId('school-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const city = cities.find(({ id }) => id === cityField.value);
  const school = city?.schools.find(({ id }) => id === schoolField.value);
  if (!school) return;

  try {
    localStorage.setItem(storageKey, school.id);
    selectionSaved = true;
  } catch {
    selectionSaved = false;
  }
  openPortal(city, school);
});

byId('change').addEventListener('click', () => {
  cityField.value = activeSchool.city.id;
  updateSchools(activeSchool.school.id);
  cancel.hidden = false;
  portal.hidden = true;
  selector.hidden = false;
  document.title = 'Mi Centro';
  byId('selector-title').focus();
});

cancel.addEventListener('click', () => openPortal(activeSchool.city, activeSchool.school));

let savedId;
try {
  savedId = localStorage.getItem(storageKey);
} catch {
  // La selección también funciona en navegadores que bloquean el almacenamiento.
}
for (const city of cities) {
  const savedSchool = city.schools.find(({ id }) => id === savedId);
  if (savedSchool) {
    openPortal(city, savedSchool, false);
    break;
  }
}
