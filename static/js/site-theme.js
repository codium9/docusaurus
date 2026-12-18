// Chargé dans <head> avant le rendu : applique le thème mémorisé sans flash.
try {
  // Thème par défaut à la première visite : sombre (doit correspondre à colorMode.defaultMode)
  var t = localStorage.getItem('site-theme') || 'dark';
  document.documentElement.dataset.siteTheme = t;
} catch (e) {}
