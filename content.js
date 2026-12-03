// content.js
// Hides the "People You May Know" section on Facebook.
// Uses FBCore from core.js (loaded first, see manifest.json).
(function () {
  // Lowercase titles to hide. Add translations here if your Facebook isn't in English.
  const TARGET_TITLES = new Set([
    'people you may know',
  ]);

  const sections = FBCore.tracker(20);

  // Find the section by its heading, then hide the whole feed unit containing it.
  // Matching on heading text and the feed's structure (not class names or ids) keeps
  // this working when Facebook changes its generated markup.
  FBCore.watch(() => {
    const headings = document.querySelectorAll('[role="main"] h2, [role="main"] h3, [role="main"] [role="heading"]');
    for (const h of headings) {
      if (sections.isDone(h) || !TARGET_TITLES.has(FBCore.normText(h))) continue;
      const r = FBCore.findFeedUnit(h);
      if (!r.done) { sections.fail(h); continue; }
      if (r.node) FBCore.hide(r.node);
      sections.markDone(h);
    }
  });
})();
