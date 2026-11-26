// Chargé dans <head> avant le rendu : applique le thème mémorisé sans flash.
try {
  var t = localStorage.getItem('site-theme');
  if (t) document.documentElement.dataset.siteTheme = t;
} catch (e) {}
