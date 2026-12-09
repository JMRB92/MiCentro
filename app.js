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

function openViewer({ name, url, detail, embedded = false, showContact = false }) {
  const { school } = activeSchool;
  const summary = byId('viewer-summary');
  byId('viewer-school').textContent = school.name;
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
  byId('viewer-external').href = url;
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

function renderLinks(listId, entries) {
  const links = byId(listId);
  links.replaceChildren();
  for (const entry of entries) {
    const { name, url, detail } = entry;
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openViewer(entry);
    });
    link.textContent = name;
    if (detail) {
      const description = document.createElement('span');
      description.textContent = detail;
      link.append(description);
    }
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
  byId('storage-note').hidden = selectionSaved;
  portal.style.setProperty('--accent', school.accent);
  document.title = school.name + ' | Mi Centro';
  selector.hidden = true;
  portal.hidden = false;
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
  if (['#actualidad', '#informacion', '#tramites'].includes(location.hash)) {
    history.replaceState(null, '', location.pathname + location.search);
  }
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
