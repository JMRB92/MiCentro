import { cities } from './directory.js';

const storageKey = 'mi-centro.school-id';
const byId = (id) => document.getElementById(id);
const selector = byId('selector');
const portal = byId('portal');
const cityField = byId('city');
const schoolField = byId('school');
const enter = byId('enter');
const cancel = byId('cancel');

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

function openPortal(city, school, moveFocus = true) {
  activeSchool = { city, school };
  byId('school-city').textContent = city.name + ' · ' + city.province;
  byId('school-title').textContent = school.name;
  const links = byId('school-links');
  links.replaceChildren();
  for (const { name, url } of school.links) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = url;
    link.textContent = name;
    item.append(link);
    links.append(item);
  }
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
