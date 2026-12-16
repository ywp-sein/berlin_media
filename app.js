const siteRoot = new URL('.', document.currentScript.src);
const bezirke = window.BERLIN_BEZIRKE || [];
const initialStories = window.BERLIN_STORIES || [];
const translations = {
  de: {
    'form.eyebrow': 'DEINEN STEPPING STONE HINZUFÜGEN',
    'form.heading': 'Hoffnung hat eine Geschichte.',
    'form.headingPrompt': 'Erzähl uns deine.',
    'form.name': 'Dein Name',
    'form.neighborhood': 'Nachbarschaft',
    'form.neighborhoodPrompt': 'Wähle eine Nachbarschaft',
    'form.storyTitle': 'Geschichtstitel',
    'form.storyBody': 'Deine Geschichte',
    'form.submit': 'Meinen Stepping Stone platzieren',
    'form.close': 'Schließen',
    'form.namePlaceholder': 'z. B. Beispielname',
    'form.titlePlaceholder': 'Beispieltitel',
    'form.bodyPlaceholder': 'Beispieltext nur zur Anzeige und zum Testen...',
    'form.prototypeNotice': 'Dies ist ein Prototyp. Über dieses Formular kannst du derzeit keine Geschichte senden.',
    'form.contactInstead': 'Wenn du deine Geschichte teilen möchtest, nutze bitte unsere Kontaktseite.',
    'nav.contact': 'Kontakt',
    'page.contact': 'Kontakt | Berlin Media',
    'contact.intro': 'Wir ernten Geschichten aus ganz Berlin, von damals bis heute. Wir wünschen uns Frieden für diese Stadt und suchen nach Gottes Spuren in ihr.',
    'contact.invite': 'Wir möchten von Menschen hören, die Gottes Treue im Laufe ihres Lebens erfahren haben und erzählen möchten, was sie damals und heute erlebt haben. Wenn du Teil dieser Reise sein möchtest, schreib uns gern.',
    'contact.prayer': 'Bete mit uns für Berlin, für die Menschen in dieser Stadt und dafür, dass Gottes Wille hier geschieht.',
    'map.layers': 'Kartenansicht',
    'map.today': 'Heute',
    'history.heading': 'Historische Stepping Stones',
    'history.intro': 'Wähle eine Geschichte, um den Ort auf einer Karte aus ihrer Zeit zu entdecken.',
    'history.mapView': 'Karte',
    'history.lyricsView': 'Liedtext',
    'history.prevVerse': '← Zurück',
    'history.nextVerse': 'Weiter →',
    'history.discoveryNote': 'Auf der Suche nach Spuren von Gottes Wirken in Berlins Geschichte sind wir im Internet auf diese Geschichten gestoßen. Wir möchten die Orte besuchen, an denen sie sich zugetragen haben, historische Quellen lesen und mit Menschen sprechen, die ihre Geschichte kennen. So hoffen wir, mehr darüber zu erfahren, was damals geschah, wie Gottes Gnade wirkte und welcher Segen von einer Generation an die nächste weitergegeben wurde. Wir glauben, dass auch das, was wir auf diesem Weg entdecken, zu einem Zeugnis werden kann.',
    'history.positions': 'Ungefährer Standort',
    'history.districtMap': 'Prenzlauer Berg 1989 · Museum Pankow ↗',
    'history.fullMap': 'Karte vergrößern ↗',
    'map.history': 'Historische Karten',
    'map.intro': 'Wähle einen Punkt auf der Karte, um die Geschichte zu lesen, die dort begonnen hat. Wähle einen Bezirk, um Geschichten aus seinen Nachbarschaften zu finden.',
    'stories.intro': 'Hier sammeln wir Berliner Geschichten von Hoffnung, Begegnung und Neuanfang. Suche nach einer Geschichte oder wähle eine Nachbarschaft, um zu erfahren, was Menschen dort erlebt haben.',
    'about.intro': 'Berlin Media sammelt Geschichten von Hoffnung, Begegnung und Neuanfang aus Berliner Nachbarschaften. Uns interessiert, wie Menschen Gottes Wirken im Alltag wahrnehmen und welche Geschichten sie darüber erzählen.',
    'page.map': 'Karte erkunden | Berlin Media',
    'page.stories': 'Geschichten | Berlin Media',
    'page.journal': 'Wie alles begann | Berlin Media',
    'page.about': 'Über uns | Berlin Media',
    'map.library': 'Geschichten ansehen',
    'stories.clearDistrict': 'Alle Bezirke anzeigen',
    'map.libraryDistrict': 'Geschichten aus {bezirk} ansehen',
    'map.countSingle': '{count} GESCHICHTE',
    'map.countMany': '{count} GESCHICHTEN',
    'nav.journal': 'Wie alles begann',
    'journal.intro': 'Jeder Punkt auf der Karte ist Teil einer Geschichte, die weitergeht. Hier halte ich fest, warum ich Berlin Media begonnen habe und wie Gott mich auf diesem Weg führt.',
    'journal.testimony': 'Mein Zeugnis',
    'journal.column': 'Unterwegs in Berlin',
    'journal.entriesEmpty': 'Die ersten Einträge folgen.',
    'journal.follow': 'Im Journal weiterlesen',
    'journal.openOrigin': 'Wie alles begann – weiterlesen',
    'journal.readTime': '3 Min. Lesezeit',
    'journal.map': 'Auf der Karte ansehen',
    'journal.next': 'Nächster Eintrag zu diesem Ort',
    'nav.map': 'Karte erkunden',
    'nav.stories': 'Geschichten',
    'nav.about': 'Über uns',
    'about.people': 'Menschen',
    'about.yuanWeiQuote': '„Solange wir mit Gott unterwegs sind, gibt es immer wieder Zeugnisse zu teilen.“',
    'about.peopleSubtitle': 'Es beginnt mit einer Geschichte – offen für weitere.',
    'header.cta': 'Erzähl uns deine Geschichte',
    'hero.eyebrow': 'GESCHICHTEN DER HOFFNUNG, VERWURZELT IN BERLIN',
    'hero.title': 'Gute Nachrichten<br />passieren <em>hier.</em>',
    'hero.intro': 'Jede Nachbarschaft trägt eine Geschichte der Hoffnung in sich. Entdecke die kleinen Zeichen, die uns daran erinnern, dass Gutes auch in unserer Stadt entsteht.',
    'hero.ctaPrimary': 'Karte erkunden',
    'hero.steppingStones': 'Warum Stepping Stones?',
    'hero.note': 'Geschichten, die Raum für Hoffnung schaffen,<br />Nachbarschaft für Nachbarschaft.',
    'map.label': 'BERLINER GESCHICHTENKARTE',
    'map.resetLabel': 'Ganz Berlin',
    'map.footerLeft': 'Illustrierte Nachbarschaftskarte · nicht maßstabsgerecht',
    'map.footerRight': 'Wähle einen Bereich',
    'stories.filterAll': 'Alle Nachbarschaften',
    'stories.summaryNone': 'Keine Geschichten zum Anzeigen',
    'stories.summarySingle': '{count} Geschichte wird angezeigt',
    'stories.summaryMany': '{count} Geschichten werden angezeigt',
    'stories.showMoreShow': 'Alle Geschichten ansehen',
    'stories.showMoreHide': 'Weniger Geschichten anzeigen',
    'stories.emptyState': 'Noch keine Geschichten in dieser Nachbarschaft. Probiere einen anderen Bereich oder eine andere Suche.',
    'story.card.aria': 'Geschichte {title} von {author} in {ortsteil}, {bezirk} lesen',
    'story.dialog.meta': 'Geschichte geteilt von {author} · {readTime}',
    'story.dialog.footer': 'Gott ist auch hier noch am Werk. ✳',
    'story.emptyTitle': 'Setze den ersten Stepping Stone',
    'story.emptyText': 'Aus {bezirkName} gibt es noch keine Geschichten. Hier kann die erste Geschichte deiner Nachbarschaft beginnen.',
    'story.emptyAuthor': 'Eure Nachbarn',
    'story.emptyLocation': 'Seid die ersten',
    'form.status.added': 'Dein Stepping Stone wurde hinzugefügt. Vielen Dank, dass du Hoffnung teilst.',
    'about.note': 'ein Schritt<br />nach dem anderen',
    'about.eyebrow': 'WARUM STEPPING STONES?',
    'about.heading': 'Eine Geschichte ist nie<br />nur ein <em>einzelner Moment.</em>',
    'about.p1': 'Vor Jahrzehnten wurden in Deutschland Stolpersteine verlegt, um uns zu erinnern – damit Geschichten aus der Vergangenheit auch in der Gegenwart weiterleben.',
    'about.p2': 'Heute wollen wir in unserer Stadt Stepping Stones der Hoffnung setzen. Jeder einzelne zeigt den Weg einer größeren Geschichte: eine Spur aus Begegnungen, Orten, Menschen und Generationen.',
    'about.p3': 'Zusammengenommen erinnern diese Geschichten daran: Gott spricht noch. Gott ist noch am Werk. Gott ist noch hier. Sie helfen uns, seine Gegenwart zu erkennen, Hoffnung für heute zu finden und den nächsten Schritt zu gehen.',
    'about.cta': 'Durch die Geschichten gehen',
    'invite.eyebrow': 'DEINE GESCHICHTE GEHÖRT HIER HER',
    'invite.heading': 'Wie hat Hoffnung<br />auf deiner Straße ausgesehen?',
    'invite.cta': 'Stepping Stone setzen',
    'footer.tagline': 'Teile die guten Nachrichten. Erzähle eine bessere Geschichte.',
    'footer.credit': 'ERSTELLT MIT HOFFNUNG IN BERLIN <b>✳</b> © 2026'
  },
  en: {
    'form.eyebrow': 'ADD YOUR STEPPING STONE',
    'form.heading': 'Hope has a story.',
    'form.headingPrompt': 'Tell us yours.',
    'form.name': 'Your name',
    'form.neighborhood': 'Neighborhood',
    'form.neighborhoodPrompt': 'Choose a neighborhood',
    'form.storyTitle': 'Story title',
    'form.storyBody': 'Your story',
    'form.submit': 'Place my stepping stone',
    'form.close': 'Close',
    'form.namePlaceholder': 'e.g. Alex',
    'form.titlePlaceholder': 'Example title',
    'form.bodyPlaceholder': 'Sample text for testing the prototype…',
    'form.prototypeNotice': 'This is a prototype. You can’t submit a story through this form at the moment.',
    'form.contactInstead': 'To share your story, please use our Contact page for now.',
    'nav.contact': 'Contact',
    'page.contact': 'Contact | Berlin Media',
    'contact.intro': 'We’re harvesting stories from across Berlin, from the past to the present. We seek peace for this city and look for God’s fingerprints in it.',
    'contact.invite': 'We’d love to hear from people who have experienced God’s faithfulness throughout their lives and want to share what they’ve seen, then and now. If you’d like to be part of this journey, please get in touch.',
    'contact.prayer': 'Please join us in praying for Berlin, for the people of this city, and that God’s will be done here.',
    'map.layers': 'Map view',
    'map.today': 'Today',
    'history.heading': 'Historical stepping stones',
    'history.intro': 'Choose a story to see its location on a map of Berlin from around that time.',
    'history.mapView': 'Map',
    'history.lyricsView': 'Lyrics (German)',
    'history.prevVerse': '← Previous',
    'history.nextVerse': 'Next →',
    'history.discoveryNote': 'When we began looking online for traces of God’s work in Berlin’s past, we came across these stories. We want to visit the places where they happened, read historical records, and talk with people who know their history. As we learn more about what happened, we hope to see how God’s grace was at work and what blessings were passed from one generation to the next. We believe that what we discover along the way can itself become a testimony.',
    'history.positions': 'Approximate location',
    'history.districtMap': 'Prenzlauer Berg 1989 · Museum Pankow ↗',
    'history.fullMap': 'View full-size map ↗',
    'map.history': 'Historical maps',
    'map.intro': 'Choose a pin to read the story that began there. Select a borough to find stories from its neighborhoods.',
    'stories.intro': 'We gather stories of hope, connection, and new beginnings across Berlin. Search for a story or choose a neighborhood to read what people have experienced there.',
    'about.intro': 'Berlin Media gathers stories of hope, connection, and new beginnings from neighborhoods across the city. We’re interested in how people see God at work in everyday life and the stories they tell about it.',
    'page.map': 'Explore the map | Berlin Media',
    'page.stories': 'Stories | Berlin Media',
    'page.journal': 'How It Started | Berlin Media',
    'page.about': 'About Us | Berlin Media',
    'map.library': 'Browse stories',
    'stories.clearDistrict': 'Show all boroughs',
    'map.libraryDistrict': 'Browse stories from {bezirk}',
    'map.countSingle': '{count} STORY',
    'map.countMany': '{count} STORIES',
    'nav.journal': 'How It Started',
    'journal.intro': 'Each point on the map is part of an ongoing story. This is where I write about why I started Berlin Media and how God is leading me along the way.',
    'journal.testimony': 'My testimony',
    'journal.column': 'Along the way in Berlin',
    'journal.entriesEmpty': 'The first entries are coming soon.',
    'journal.follow': 'Continue in the journal',
    'journal.openOrigin': 'Read how it started',
    'journal.readTime': '3 min read',
    'journal.map': 'Find it on the map',
    'journal.next': 'Next entry for this place',
    'nav.map': 'Explore the map',
    'nav.stories': 'Stories',
    'nav.about': 'About Us',
    'about.people': 'People',
    'about.yuanWeiQuote': '“As long as we walk with God, there will always be testimonies to share.”',
    'about.peopleSubtitle': 'Beginning with one story, open for more.',
    'header.cta': 'Share your story',
    'hero.eyebrow': 'STORIES OF HOPE, ROOTED IN BERLIN',
    'hero.title': 'Good news is<br />happening <em>here.</em>',
    'hero.intro': 'Every neighborhood holds a story of grace. Find the small signs of hope that remind us God is still at work in our city.',
    'hero.ctaPrimary': 'Explore the map',
    'hero.steppingStones': 'Why Stepping Stones?',
    'hero.note': 'Stories that make room for hope,<br />one neighborhood at a time.',
    'map.label': 'BERLIN STORY MAP',
    'map.resetLabel': 'All Berlin',
    'map.footerLeft': 'Illustrated neighborhood map · not to scale',
    'map.footerRight': 'Choose an area',
    'stories.filterAll': 'All neighborhoods',
    'stories.summaryNone': 'No stories to display',
    'stories.summarySingle': 'of {count} story is shown',
    'stories.summaryMany': 'of {count} stories are shown',
    'stories.showMoreShow': 'See all stories',
    'stories.showMoreHide': 'Show fewer stories',
    'stories.emptyState': 'No stories found in this neighborhood yet. Try another area or search.',
    'story.card.aria': 'Story {title} by {author} in {ortsteil}, {bezirk}',
    'story.dialog.meta': 'Shared by {author} · {readTime}',
    'story.dialog.footer': 'God is still at work here too. ✳',
    'story.emptyTitle': 'Be the first to add a stepping stone',
    'story.emptyText': 'There are no stories from {bezirkName} yet. This is where your neighborhood’s first story could begin.',
    'story.emptyAuthor': 'Your neighbors',
    'story.emptyLocation': 'Be the first',
    'form.status.added': 'Your stepping stone was added. Thank you for sharing hope.',
    'about.note': 'one step<br />at a time',
    'about.eyebrow': 'WHY STEPPING STONES?',
    'about.heading': 'A story is never<br />just a <em>single moment.</em>',
    'about.p1': 'Decades ago, stumbling stones were placed throughout Germany to help us remember—to keep the stories of the past present as we move forward.',
    'about.p2': 'Today, we want to place stepping stones of hope throughout our city. Each one points to a journey: a trajectory of grace unfolding through people, places, encounters, and generations.',
    'about.p3': 'Together, these testimonies remind us: God is still speaking. God is still at work. God is still here. They help us recognize God\'s presence, find hope for today, and take the next step forward.',
    'about.cta': 'Walk the stories',
    'invite.eyebrow': 'YOUR STORY BELONGS HERE',
    'invite.heading': 'What has hope looked like<br />on your street?',
    'invite.cta': 'Place a stepping stone',
    'footer.tagline': 'Share the good news. Tell a better story.',
    'footer.credit': 'MADE WITH HOPE IN BERLIN <b>✳</b> © 2026'
  }
};
const bezirkPositions = {
  Mitte: [320, 222],
  'Friedrichshain-Kreuzberg': [405, 310],
  Pankow: [400, 125],
  'Charlottenburg-Wilmersdorf': [215, 214],
  Spandau: [108, 213],
  'Steglitz-Zehlendorf': [165, 327],
  'Tempelhof-Schöneberg': [284, 344],
  Neukölln: [357, 417],
  'Treptow-Köpenick': [505, 389],
  'Marzahn-Hellersdorf': [586, 244],
  Lichtenberg: [472, 238],
  Reinickendorf: [280, 108]
};
const legacyLocations = {
  Charlottenburg: { bezirk: 'Charlottenburg-Wilmersdorf', ortsteil: 'Charlottenburg' },
  Moabit: { bezirk: 'Mitte', ortsteil: 'Moabit' },
  Wedding: { bezirk: 'Mitte', ortsteil: 'Wedding' },
  Mitte: { bezirk: 'Mitte', ortsteil: 'Mitte' },
  Pankow: { bezirk: 'Pankow', ortsteil: 'Pankow' },
  Friedrichshain: { bezirk: 'Friedrichshain-Kreuzberg', ortsteil: 'Friedrichshain' },
  Tiergarten: { bezirk: 'Mitte', ortsteil: 'Tiergarten' },
  Kreuzberg: { bezirk: 'Friedrichshain-Kreuzberg', ortsteil: 'Kreuzberg' },
  Schöneberg: { bezirk: 'Tempelhof-Schöneberg', ortsteil: 'Schöneberg' },
  Neukölln: { bezirk: 'Neukölln', ortsteil: 'Neukölln' }
};

const storyGrid = document.querySelector('#story-grid');
const filter = document.querySelector('#ortsteil-filter');
const form = document.querySelector('#story-form');
const formOrtsteil = form.elements.ortsteil;
const searchInput = document.querySelector('#story-search');
const mapPins = document.querySelector('#map-pins');
const languageButtons = document.querySelectorAll('.lang-btn');
let activeLanguage = 'de';
try {
  if (localStorage.getItem('berlin-media-language') === 'en') activeLanguage = 'en';
} catch {
  // The language switch still works when browser storage is unavailable.
}
const pageParams = new URLSearchParams(location.search);
const journalEntries = document.querySelector('#journal-entries');
const mapLibrary = document.querySelector('#map-library');
let stories = loadStories();
let activeStoryId = stories.find((story) => story.id === pageParams.get('story'))?.id || stories[0]?.id;
let showAllStories = false;
let activeBezirkFilter = bezirke.find((bezirk) => bezirk.name === pageParams.get('bezirk'))?.name || 'all';

function normalizeStory(story) {
  if (story.bezirk && story.ortsteil) return story;
  const location = legacyLocations[story.district];
  return location ? { ...story, ...location, isLocal: true } : null;
}

function loadStories() {
  try {
    const saved = JSON.parse(localStorage.getItem('berlin-media-stories') || '[]');
    if (Array.isArray(saved)) {
      return [...saved.map(normalizeStory).filter(Boolean), ...initialStories];
    }
  } catch (error) {
    console.warn('Saved stories could not be loaded.', error);
  }
  return [...initialStories];
}

function saveStories() {
  const addedStories = stories.filter((story) => story.isLocal);
  try {
    localStorage.setItem('berlin-media-stories', JSON.stringify(addedStories));
  } catch (error) {
    console.warn('Stories could not be saved in this browser.', error);
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function t(key, replacements = {}) {
  const values = translations[activeLanguage] || translations.de;
  let text = values[key] || translations.de[key] || key;
  Object.entries(replacements).forEach(([name, value]) => {
    text = text.replace(new RegExp(`\\{${name}\\}`, 'g'), value);
  });
  return text;
}

function applyLanguage(lang) {
  activeLanguage = lang;
  document.documentElement.lang = lang;
  const values = translations[lang] || translations.de;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    const text = values[key];
    if (!text) return;
    element.innerHTML = text;
  });

  form.querySelectorAll('[data-i18n-placeholder]').forEach((field) => {
    field.placeholder = t(field.dataset.i18nPlaceholder);
  });
  document.querySelector('#form-dialog .dialog-close').setAttribute('aria-label', t('form.close'));

  document.querySelectorAll('[data-member-language]').forEach((bio) => {
    bio.hidden = bio.dataset.memberLanguage !== lang;
  });

  if (searchInput) {
    const searchLabel = lang === 'de' ? 'Geschichte suchen' : 'Search for a story';
    searchInput.placeholder = `${searchLabel}...`;
    searchInput.setAttribute('aria-label', searchLabel);
    filter.setAttribute('aria-label', lang === 'de' ? 'Geschichten nach Nachbarschaft filtern' : 'Filter stories by neighborhood');
    renderStories();
  }
  if (mapLibrary) {
    updateMapLibrary();
    if (document.querySelector('#read-feature').disabled) renderMapPins();
    else selectStory(activeStoryId);
  }
  if (journalEntries) renderJournal();
  historicalMap?.setLanguage(lang);

  languageButtons.forEach((button) => {
    const isActive = button.dataset.lang === lang;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}

function updateMapLibrary() {
  const hasDistrict = activeBezirkFilter !== 'all';
  const storiesUrl = new URL('stories/index.html', siteRoot);
  if (hasDistrict) storiesUrl.searchParams.set('bezirk', activeBezirkFilter);
  mapLibrary.href = storiesUrl.href;
  mapLibrary.textContent = hasDistrict ? t('map.libraryDistrict', { bezirk: activeBezirkFilter }) : t('map.library');
}

function renderScripture(scripture) {
  if (!scripture) return '';
  const verses = scripture.verses.map((verse, index) =>
    `<p><sup>${index + 1}</sup> ${escapeHtml(verse)}</p>`
  ).join('');
  return `<figure class="journal-scripture">
    <blockquote>${verses}</blockquote>
    <figcaption>${escapeHtml(scripture.reference)}</figcaption>
  </figure>`;
}

function renderJournal() {
  const testimonyLanguage = journal.testimony[activeLanguage].length
    ? activeLanguage
    : activeLanguage === 'de' ? 'en' : 'de';
  const testimony = journal.testimony[testimonyLanguage];
  document.querySelector('#testimony').hidden = !testimony.length;
  document.querySelector('#testimony-body').innerHTML =
    `<div lang="${testimonyLanguage}">${testimony.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}</div>`;

  const entries = [...journal.entries].sort((a, b) => a.date.localeCompare(b.date));
  const dayFormat = new Intl.DateTimeFormat(activeLanguage, { dateStyle: 'long', timeZone: 'UTC' });
  const monthFormat = new Intl.DateTimeFormat(activeLanguage, { year: 'numeric', month: 'long', timeZone: 'UTC' });
  journalEntries.innerHTML = entries.length ? entries.map((entry, index) => {
    const language = entry[activeLanguage] ? activeLanguage : activeLanguage === 'de' ? 'en' : 'de';
    const { title, paragraphs, scripture } = entry[language];
    const story = stories.find((item) => item.id === entry.storyId);
    const dateFormat = entry.date.length === 7 ? monthFormat : dayFormat;
    const next = story && entries.find((item, position) => position > index && item.storyId === story.id);
    return `
      <article class="journal-entry" id="journal-${escapeHtml(entry.id)}" tabindex="-1">
        <time datetime="${escapeHtml(entry.date)}">${dateFormat.format(new Date(entry.date))}</time>
        <div lang="${language}">
          <h3>${escapeHtml(title)}</h3>
          ${paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}
          ${renderScripture(scripture)}
        </div>
        ${story ? `<a class="journal-map-link" href="${escapeHtml(new URL(`map/index.html?story=${encodeURIComponent(story.id)}`, siteRoot).href)}">${t('journal.map')} · ${escapeHtml(story.ortsteil)}</a>` : ''}
        ${next ? `<a class="journal-map-link" href="#journal-${escapeHtml(next.id)}">${t('journal.next')}</a>` : ''}
      </article>`;
  }).join('') : `<p>${t('journal.entriesEmpty')}</p>`;
}

function initializeLocations() {
  bezirke.forEach((bezirk) => {
    bezirk.ortsteile.forEach((ortsteil) => {
      const option = document.createElement('option');
      option.value = ortsteil;
      option.textContent = ortsteil;
      filter?.append(option);

      const formOption = option.cloneNode(true);
      formOption.dataset.bezirk = bezirk.name;
      formOrtsteil.append(formOption);
    });
  });
}

function getInitial(name) {
  return escapeHtml(name.trim().charAt(0).toUpperCase() || '?');
}

function firstJournalEntry(storyId) {
  return journal.entries
    .filter((entry) => entry.storyId === storyId)
    .sort((a, b) => a.date.localeCompare(b.date))[0];
}

function journalEntryUrl(entry) {
  const anchor = entry ? `#journal-${entry.id}` : '#journal';
  return new URL(`about/how-it-started/index.html${anchor}`, siteRoot).href;
}

function getStoryCopy(story) {
  if (!story.isOriginStory) return story;
  const entry = firstJournalEntry(story.id);
  const copy = entry?.[activeLanguage] || entry?.en || entry?.de;
  const paragraphs = copy?.paragraphs || journal.testimony[activeLanguage];
  return {
    ...story,
    title: t('nav.journal'),
    excerpt: paragraphs[0] || '',
    body: paragraphs.join('\n\n'),
    scripture: copy?.scripture,
    readTime: t('journal.readTime')
  };
}

function renderStories() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const selectedOrtsteil = filter.value;
  document.querySelector('#clear-district').hidden = activeBezirkFilter === 'all';
  const filtered = stories.map(getStoryCopy).filter((story) => {
    const ortsteilMatches = selectedOrtsteil === 'all' || story.ortsteil === selectedOrtsteil;
    const bezirkMatches = activeBezirkFilter === 'all' || story.bezirk === activeBezirkFilter;
    const queryMatches = !query || `${story.title} ${story.author} ${story.bezirk} ${story.ortsteil} ${story.excerpt}`.toLocaleLowerCase().includes(query);
    return ortsteilMatches && bezirkMatches && queryMatches;
  });
  const visible = showAllStories ? filtered : filtered.slice(0, 6);

  storyGrid.innerHTML = visible.length ? visible.map((story) => `
    <article class="story-card" data-story-id="${escapeHtml(story.id)}" tabindex="0" role="button" aria-label="${escapeHtml(t('story.card.aria', { title: story.title, author: story.author, ortsteil: story.ortsteil, bezirk: story.bezirk }))}">
      <div class="story-card-top"><span title="${escapeHtml(story.ortsteil)}">${escapeHtml(story.ortsteil.toUpperCase())}</span><span title="${escapeHtml(story.bezirk)}">${escapeHtml(story.bezirk.toUpperCase())}</span></div>
      <h3>${escapeHtml(story.title)}</h3>
      <p>${escapeHtml(story.excerpt)}</p>
      <div class="story-card-bottom"><span class="mini-avatar">${getInitial(story.author)}</span><span>${escapeHtml(story.author)}</span><span class="card-open" aria-hidden="true">↗</span></div>
    </article>`).join('') : `<div class="empty-state">${t('stories.emptyState')}</div>`;

  document.querySelector('#stories-summary').textContent = filtered.length
    ? t(filtered.length === 1 ? 'stories.summarySingle' : 'stories.summaryMany', { count: filtered.length })
    : t('stories.summaryNone');
  const moreButton = document.querySelector('#show-more');
  moreButton.hidden = filtered.length <= 6;
  moreButton.innerHTML = `${showAllStories ? t('stories.showMoreHide') : t('stories.showMoreShow')} <span aria-hidden="true">${showAllStories ? '↑' : '→'}</span>`;
  if (!visible.length) {
    storyGrid.innerHTML = `<div class="empty-state">${t('stories.emptyState')}</div>`;
  }
}

function renderMapPins() {
  const totals = Object.fromEntries(bezirke.map((bezirk) => [bezirk.name, 0]));
  mapPins.innerHTML = stories.map((story) => {
    const [baseX, baseY] = bezirkPositions[story.bezirk] || bezirkPositions.Mitte;
    const offset = totals[story.bezirk]++;
    const angle = offset * 2.4;
    const radius = offset ? 12 + Math.floor(offset / 7) * 5 : 0;
    const x = baseX + Math.cos(angle) * radius;
    const y = baseY + Math.sin(angle) * radius;
    const selected = story.id === activeStoryId;
    const { title } = getStoryCopy(story);
    return `<g class="map-pin${selected ? ' is-selected' : ''}${story.isLocal ? ' is-new' : ''}" data-story-id="${escapeHtml(story.id)}" role="button" tabindex="0" aria-label="${escapeHtml(title)} in ${escapeHtml(story.ortsteil)}, ${escapeHtml(story.bezirk)}">
      <circle class="pin-shadow" cx="${x}" cy="${y + 2}" r="8" />
      <circle class="pin-ring" cx="${x}" cy="${y}" r="8" />
      <circle class="pin-dot" cx="${x}" cy="${y}" r="6" />
    </g>`;
  }).join('');
  document.querySelector('#map-count').textContent = t(stories.length === 1 ? 'map.countSingle' : 'map.countMany', { count: stories.length });
  document.querySelector('#key-count').textContent = stories.length;
}

function selectStory(id) {
  const story = stories.find((item) => item.id === id);
  if (!story) return;
  if (activeBezirkFilter !== 'all' && activeBezirkFilter !== story.bezirk) {
    activeBezirkFilter = 'all';
    updateMapLibrary();
  }
  activeStoryId = story.id;
  const { title, excerpt, readTime } = getStoryCopy(story);
  document.querySelector('#feature-ortsteil').textContent = story.ortsteil.toUpperCase();
  document.querySelector('#feature-bezirk').textContent = story.bezirk.toUpperCase();
  document.querySelector('#feature-index').textContent = `${String(stories.indexOf(story) + 1).padStart(2, '0')} / ${String(stories.length).padStart(2, '0')}`;
  document.querySelector('#feature-title').textContent = title;
  document.querySelector('#feature-excerpt').textContent = excerpt;
  document.querySelector('#feature-avatar').textContent = story.author.trim().charAt(0).toUpperCase() || '?';
  document.querySelector('#feature-author').textContent = story.author;
  document.querySelector('#feature-location').textContent = `${story.ortsteil}, ${story.bezirk} · ${readTime}`;
  document.querySelector('#feature-number').textContent = String(stories.indexOf(story) + 1).padStart(2, '0');
  renderMapPins();
  document.querySelectorAll('.district').forEach((shape) => shape.classList.toggle('is-active', shape.dataset.bezirk === story.bezirk));
  const readButton = document.querySelector('#read-feature');
  readButton.dataset.storyId = story.id;
  readButton.disabled = false;
  const journalLink = document.querySelector('#feature-journal');
  const firstEntry = firstJournalEntry(story.id);
  journalLink.hidden = !firstEntry && !story.isOriginStory;
  journalLink.textContent = t(story.isOriginStory ? 'journal.openOrigin' : 'journal.follow');
  if (!journalLink.hidden) journalLink.href = journalEntryUrl(firstEntry);
  else journalLink.removeAttribute('href');
}

function showEmptyBezirk(bezirkName) {
  document.querySelector('#feature-ortsteil').textContent = 'NEUE GESCHICHTE';
  document.querySelector('#feature-bezirk').textContent = bezirkName.toUpperCase();
  document.querySelector('#feature-index').textContent = '—';
  document.querySelector('#feature-title').textContent = t('story.emptyTitle');
  document.querySelector('#feature-excerpt').textContent = t('story.emptyText', { bezirkName });
  document.querySelector('#feature-avatar').textContent = '✳';
  document.querySelector('#feature-author').textContent = t('story.emptyAuthor');
  document.querySelector('#feature-location').textContent = t('story.emptyLocation');
  document.querySelector('#feature-number').textContent = '—';
  document.querySelector('#read-feature').disabled = true;
  document.querySelector('#feature-journal').hidden = true;
}

function openStory(id) {
  const story = stories.find((item) => item.id === id);
  if (!story) return;
  const { title, body, readTime, scripture } = getStoryCopy(story);
  const paragraphs = body.split(/\n\n+/).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('');
  document.querySelector('#dialog-content').innerHTML = `
    <div class="eyebrow"><span class="eyebrow-dot"></span> ${activeLanguage === 'de' ? 'EIN STEPPING STONE AUS' : 'A STEPPING STONE FROM'} ${escapeHtml(story.ortsteil.toUpperCase())} · ${escapeHtml(story.bezirk.toUpperCase())}</div>
    <h2 id="dialog-title">${escapeHtml(title)}</h2>
    <div class="dialog-meta">${t('story.dialog.meta', { author: story.author, readTime })}</div>
    ${paragraphs}
    ${renderScripture(scripture)}
    ${story.isOriginStory ? `<a class="journal-map-link" href="${escapeHtml(journalEntryUrl(firstJournalEntry(story.id)))}">${t('journal.openOrigin')}</a>` : ''}
    <div class="dialog-end">${t('story.dialog.footer')}</div>`;
  document.querySelector('#story-dialog').showModal();
}

function chooseBezirk(bezirkName) {
  activeBezirkFilter = bezirkName;
  updateMapLibrary();
  document.querySelectorAll('.district').forEach((shape) => shape.classList.toggle('is-active', shape.dataset.bezirk === bezirkName));
  const firstStory = stories.find((story) => story.bezirk === bezirkName);
  if (firstStory) selectStory(firstStory.id);
  else showEmptyBezirk(bezirkName);
}

function addStory(event) {
  event.preventDefault();
  const formData = new FormData(form);
  const author = String(formData.get('author')).trim();
  const ortsteil = String(formData.get('ortsteil'));
  const bezirk = formOrtsteil.selectedOptions[0]?.dataset.bezirk;
  const title = String(formData.get('title')).trim();
  const body = String(formData.get('body')).trim();
  const location = bezirke.find((item) => item.name === bezirk);
  if (!location || !location.ortsteile.includes(ortsteil)) return;

  const story = {
    id: `local-${Date.now()}`, author, bezirk, ortsteil, title,
    excerpt: body.length > 145 ? `${body.slice(0, 142).trimEnd()}…` : body,
    body, readTime: `${Math.max(1, Math.ceil(body.split(/\s+/).length / 170))} min read`,
    date: 'Just shared', isLocal: true
  };
  stories.unshift(story);
  saveStories();
  form.reset();
  document.querySelector('#form-status').textContent = t('form.status.added');
  window.setTimeout(() => {
    document.querySelector('#form-dialog').close();
    document.querySelector('#form-status').textContent = '';
    if (mapPins) {
      if (journalEntries) renderJournal();
      historicalMap?.showToday();
      selectStory(story.id);
      document.querySelector('#map').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      location.href = new URL(`map/index.html?story=${encodeURIComponent(story.id)}`, siteRoot).href;
    }
  }, 950);
}

const historicalMap = typeof initializeHistoricalMap === 'function' ? initializeHistoricalMap() : null;
initializeLocations();
applyLanguage(activeLanguage);

languageButtons.forEach((button) => {
  button.addEventListener('click', () => {
    applyLanguage(button.dataset.lang);
    try {
      localStorage.setItem('berlin-media-language', activeLanguage);
    } catch {
      // The current page has already switched languages.
    }
  });
});

document.querySelectorAll('[data-open-form]').forEach((button) => button.addEventListener('click', () => document.querySelector('#form-dialog').showModal()));
form.addEventListener('submit', addStory);

if (storyGrid) {
  document.querySelector('#show-more').addEventListener('click', () => {
    showAllStories = !showAllStories;
    renderStories();
  });
  searchInput.addEventListener('input', () => {
    showAllStories = false;
    renderStories();
  });
  filter.addEventListener('change', () => {
    activeBezirkFilter = 'all';
    showAllStories = false;
    renderStories();
  });
  bindSelection(storyGrid, '[data-story-id]', (card) => openStory(card.dataset.storyId));
}

if (mapPins) {
  document.querySelector('#read-feature').addEventListener('click', (event) => openStory(event.currentTarget.dataset.storyId));
  document.querySelector('#reset-map').addEventListener('click', () => {
    activeBezirkFilter = 'all';
    updateMapLibrary();
    selectStory(stories[0]?.id);
  });
  bindSelection(mapPins, '[data-story-id]', (pin) => selectStory(pin.dataset.storyId));
  bindSelection(document.querySelector('.district-shapes'), '[data-bezirk]', (district) => chooseBezirk(district.dataset.bezirk));
}

if (journalEntries && location.hash.startsWith('#journal-')) {
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

function bindSelection(container, selector, select) {
  container.addEventListener('click', (event) => {
    const item = event.target.closest(selector);
    if (item) select(item);
  });
  container.addEventListener('keydown', (event) => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches(selector)) {
      event.preventDefault();
      select(event.target);
    }
  });
}

document.querySelector('#menu-toggle').addEventListener('click', (event) => {
  const button = event.currentTarget;
  const isOpen = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!isOpen));
  document.querySelector('.main-nav').classList.toggle('is-open', !isOpen);
});
document.querySelectorAll('.main-nav a').forEach((link) => link.addEventListener('click', () => {
  document.querySelector('.main-nav').classList.remove('is-open');
  document.querySelector('#menu-toggle').setAttribute('aria-expanded', 'false');
}));