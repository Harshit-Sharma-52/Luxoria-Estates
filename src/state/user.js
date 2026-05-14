const DEFAULT_USER = {
  name: 'Alexander Pierce',
  email: 'alex@example.com',
  avatar: 'AP',
  savedProperties: [1, 3, 5],
  recentViews: [2, 4, 8],
  consultations: [
    { property: 'Skyline Penthouse', date: 'May 15, 2026', status: 'confirmed' },
    { property: 'Villa Azure', date: 'May 20, 2026', status: 'pending' }
  ]
};

let userData = { ...DEFAULT_USER, savedProperties: [...DEFAULT_USER.savedProperties], recentViews: [...DEFAULT_USER.recentViews], consultations: [...DEFAULT_USER.consultations] };

export function getUserData() {
  return userData;
}

export function toggleSaved(id) {
  const idx = userData.savedProperties.indexOf(id);
  if (idx > -1) userData.savedProperties.splice(idx, 1);
  else userData.savedProperties.push(id);
}

export function removeSaved(id) {
  userData.savedProperties = userData.savedProperties.filter(p => p !== id);
}

export function isSaved(id) {
  return userData.savedProperties.includes(id);
}

export function getSavedProperties(allProperties) {
  return allProperties.filter(p => userData.savedProperties.includes(p.id));
}

export function addConsultation(consultation) {
  userData.consultations.unshift(consultation);
}

export function addRecentView(id) {
  userData.recentViews = [id, ...userData.recentViews.filter(v => v !== id)].slice(0, 10);
}
