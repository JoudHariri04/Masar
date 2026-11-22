// saving favorites and quiz results in localStorage
// each user gets their own key so two students on one laptop dont mix their data

export function getFavorites(uid) {
  const saved = localStorage.getItem('favorites-' + uid);
  return saved ? JSON.parse(saved) : [];
}

// adds the id if its not saved yet, removes it if it is
export function toggleFavorite(uid, id) {
  let favorites = getFavorites(uid);
  if (favorites.includes(id)) {
    favorites = favorites.filter((f) => f !== id);
  } else {
    favorites.push(id);
  }
  localStorage.setItem('favorites-' + uid, JSON.stringify(favorites));
  return favorites;
}

export function getResult(uid) {
  const saved = localStorage.getItem('result-' + uid);
  return saved ? JSON.parse(saved) : null;
}

export function saveResult(uid, result) {
  localStorage.setItem('result-' + uid, JSON.stringify(result));
}
