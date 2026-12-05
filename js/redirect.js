// Redirige les anciens liens lawdigitals.com/invest/... et /certifs/... vers leurs sous-domaines,
// en conservant le chemin, les paramètres et l'ancre.
{
  const apps = { invest: 'https://invest.lawdigitals.com', certifs: 'https://certifs.lawdigitals.com' };
  const m = location.pathname.match(/^\/(invest|certifs)(\/.*)?$/i);
  if (m) location.replace(apps[m[1].toLowerCase()] + (m[2] || '/') + location.search + location.hash);
}
