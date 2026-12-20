// Mark every page as part of the 'music' section: <body data-section="music">,
// which switches on the style in docs/stylesheets/music.css.
//
// The combined website (https://richelbilderbeek.github.io/richelbilderbeek/)
// copies that stylesheet and sets the section by itself.
//
// The site uses instant navigation, which loads pages without a browser refresh,
// so the section is set again each time Zensical reports a page load.
document$.subscribe(function () {
  document.body.dataset.section = "music";
});
