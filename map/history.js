const historicalStones = [
  {
    year: 1657,
    place: 'Nikolaikirche · Mitte',
    map: {
      year: 1652, width: 2400, height: 1792, x: 50.2, y: 41.5,
      source: 'https://commons.wikimedia.org/wiki/File:Memhardt_Grundri%C3%9F_der_Beyden_Churf._Residentz_St%C3%A4tte_Berlin_und_C%C3%B6lln_1652_(1888).jpg',
      de: '1652 · Johann Gregor Memhardt, Berlin und Cölln (Nachdruck von 1888, ZLB)',
      en: '1652 · Johann Gregor Memhardt, Berlin and Cölln (1888 reprint, ZLB)',
      note: {
        de: 'Memhardts Plan entstand fünf Jahre vor Gerhardts Amtsantritt an der Nikolaikirche. Die Kirche ist in der Legende mit G gekennzeichnet. Zu sehen ist der kolorierte Nachdruck von 1888.',
        en: 'Memhardt drew this plan five years before Gerhardt began serving at the Nikolaikirche. The church is marked G in the legend. The scan shows the colored reprint from 1888.'
      }
    },
    source: 'https://www.gedenktafeln-in-berlin.de/gedenktafeln/detail/paul-gerhardt/194',
    hymn: 'https://en.wikipedia.org/wiki/Befiehl_du_deine_Wege',
    de: {
      title: 'Paul Gerhardt und „Befiehl du deine Wege“',
      focus: 'Glaube im Leid',
      body: '1657 kam der lutherische Pfarrer und Liederdichter Paul Gerhardt als Diakon an die Berliner Nikolaikirche. Sein Lied „Befiehl du deine Wege“ war bereits 1653 in einem Berliner Gesangbuch erschienen. Es greift Psalm 37,5 auf und lädt dazu ein, Gott den eigenen Weg und das anzuvertrauen, was das Herz bedrückt. Gerhardt verlor 1666 sein Berliner Amt nach einem Konflikt um das kurfürstliche Toleranzedikt. Sein Lied gibt dem Vertrauen auf Gott auch in Zeiten der Ungewissheit eine Sprache.',
      sourceLabel: 'Berliner Gedenktafel für Paul Gerhardt',
      hymnLabel: 'Über das Lied „Befiehl du deine Wege“'
    },
    en: {
      title: 'Paul Gerhardt and “Befiehl du deine Wege”',
      focus: 'Faith through suffering',
      body: 'In 1657, Lutheran pastor and hymn writer Paul Gerhardt began serving at Berlin’s Nikolaikirche. His hymn “Befiehl du deine Wege” had already appeared in a Berlin hymnal in 1653. Drawing on Psalm 37:5, it invites people to entrust their path and whatever weighs on their hearts to God. Gerhardt lost his Berlin post in 1666 after a dispute over the elector’s edict of toleration. His hymn gives people words for trusting God in times of uncertainty.',
      sourceLabel: 'Berlin’s memorial plaque for Paul Gerhardt',
      hymnLabel: 'About the hymn “Befiehl du deine Wege”'
    }
  },
  {
    year: 1685,
    place: 'Französische Friedrichstadtkirche · Gendarmenmarkt',
    map: {
      year: 1710, width: 2244, height: 1710, x: 20.2, y: 59.7,
      source: 'https://commons.wikimedia.org/wiki/File:Map_de_berlin_1710.jpg',
      de: '1710 · Berlin, rekonstruiert von C. Delius (1869)',
      en: '1710 · Berlin, reconstructed by C. Delius (1869)',
      note: {
        de: 'C. Delius zeichnete diese Rekonstruktion 1869. Sie zeigt die Friedrichstadt um 1710 mit der französischen Kirche, die 1705 nach der Ansiedlung der Hugenotten fertiggestellt wurde.',
        en: 'C. Delius drew this reconstruction in 1869. It shows Friedrichstadt around 1710, including the French church completed in 1705 after the Huguenots settled in Berlin.'
      }
    },
    source: 'https://www.franzoesische-kirche.de/de/ueber-uns/geschichte',
    de: {
      title: 'Hugenotten finden Zuflucht',
      focus: 'Gott als Zuflucht',
      body: 'Als die Ausübung ihres Glaubens 1685 in Frankreich verboten wurde, flohen viele reformierte Protestanten. Das Edikt von Potsdam sicherte ihnen Aufnahme in Brandenburg zu. In Berlin wuchs die französisch-reformierte Gemeinde und baute bis 1705 ihre Kirche am heutigen Gendarmenmarkt. Hier konnten Familien wieder gemeinsam in ihrer eigenen Sprache Gottesdienst feiern.',
      sourceLabel: 'Französische Kirche zu Berlin'
    },
    en: {
      title: 'Huguenots find refuge',
      focus: 'God as refuge',
      body: 'When France outlawed the practice of their faith in 1685, many French Reformed Protestants fled. The Edict of Potsdam offered them refuge in Brandenburg. Berlin’s French Reformed congregation grew and completed its church on what is now Gendarmenmarkt in 1705. Families could gather again to worship in their own language.',
      sourceLabel: 'French Church of Berlin'
    }
  },
  {
    year: 1829,
    place: 'Ehemalige Bethlehemskirche · Mitte',
    map: {
      year: 1833, width: 2400, height: 1922, x: 25.6, y: 57.4,
      source: 'https://commons.wikimedia.org/wiki/File:Berlin_1833.jpg',
      de: '1833 · Stadtplan der Society for the Diffusion of Useful Knowledge',
      en: '1833 · City plan by the Society for the Diffusion of Useful Knowledge',
      note: {
        de: 'Der Plan erschien vier Jahre nach Goßners Amtsantritt. Die Bethlehemskirche ist an der Ecke Mauerstraße und Krausenstraße als „Böhmische Kirche“ eingetragen.',
        en: 'This plan was published four years after Goßner took up his post. It labels the Bethlehemskirche as the Bohemian Church at the corner of Mauerstraße and Krausenstraße.'
      }
    },
    source: 'https://www.gossner-mission.de/im-fokus/250-jahre-gossner',
    de: {
      title: 'Johannes Goßner verbindet Gebet und Mission',
      focus: 'Gebet und Mission',
      body: '1829 wurde Johannes Evangelista Goßner Pfarrer an der Berliner Bethlehemskirche. Aus dem von ihm angeregten Frauenverein ging 1836 ein evangelisches Krankenhaus hervor. Von der Bethlehemskirche aus entsandte er später zwölf Missionare nach Australien. Für Goßner gehörten Gebet, Fürsorge für Menschen in Berlin und die Weitergabe des Glaubens zusammen.',
      sourceLabel: 'Gossner Mission'
    },
    en: {
      title: 'Johannes Goßner brings prayer and mission together',
      focus: 'Prayer and mission',
      body: 'Johannes Evangelista Goßner became pastor of Berlin’s Bethlehemskirche in 1829. A women’s association he helped start established a Protestant hospital in 1836. He later sent twelve missionaries to Australia from the church. For Goßner, prayer went hand in hand with caring for people in Berlin and sharing his faith farther afield.',
      sourceLabel: 'Gossner Mission'
    }
  },
  {
    year: '1931–32',
    place: 'Zionskirche · Mitte',
    map: {
      year: 1929, width: 2400, height: 1779, x: 64.3, y: 21.5,
      source: 'https://commons.wikimedia.org/wiki/File:Pharus_Map_Berlin_1929.jpg',
      de: '1929 · Pharus-Plan, Bibliothèque nationale de France',
      en: '1929 · Pharus map, Bibliothèque nationale de France',
      note: {
        de: 'Der Pharus-Plan zeigt die Zionskirche und die Straßen des Viertels zwei Jahre bevor Bonhoeffer dort seine Konfirmandengruppe übernahm.',
        en: 'The Pharus map shows the Zionskirche and surrounding streets two years before Bonhoeffer took charge of a confirmation class there.'
      }
    },
    source: 'https://www.dietrich-bonhoeffer.net/erinnerungsorte/ort/zionskirche-berlin-mitte/',
    de: {
      title: 'Dietrich Bonhoeffer und der Preis der Nachfolge',
      focus: 'Der Preis der Nachfolge',
      body: '1931 übernahm Dietrich Bonhoeffer eine Konfirmandengruppe an der Zionskirche im Berliner Norden. Die Arbeit brachte ihn mit Jugendlichen und Familien in einem Arbeiterquartier zusammen. Später widersetzte er sich dem Nationalsozialismus und wurde 1945 vom NS-Regime ermordet. Sein Weg stellt eine Frage, die auch sein Buch „Nachfolge“ prägt: Was kostet es, Jesus zu folgen, wenn Überzeugung praktisches Handeln verlangt?',
      sourceLabel: 'Internationale Bonhoeffer-Gesellschaft'
    },
    en: {
      title: 'Dietrich Bonhoeffer and the cost of discipleship',
      focus: 'The cost of discipleship',
      body: 'In 1931, Dietrich Bonhoeffer took charge of a confirmation class at Berlin’s Zionskirche. The work brought him into the lives of young people and families in a working-class neighborhood. He later resisted Nazism and was executed by the regime in 1945. His life raises a question at the heart of his book Discipleship: What does following Jesus cost when conviction calls for action?',
      sourceLabel: 'International Bonhoeffer Society'
    }
  },
  {
    year: 1989,
    place: 'Gethsemanekirche · Prenzlauer Berg',
    map: {
      year: 1985, width: 2400, height: 1802, x: 57.8, y: 40.5,
      source: 'https://maps-prod.lib.utexas.edu/maps/world_cities/txu-oclc-13397481.jpg',
      de: '1985 · Region Berlin, CIA / University of Texas Libraries',
      en: '1985 · Berlin Region, CIA / University of Texas Libraries',
      note: {
        de: 'Die Regionalkarte zeigt das geteilte Berlin vier Jahre vor der Mahnwache. Den Standort der Gethsemanekirche zeigt der verlinkte Bezirksplan von 1989 genauer.',
        en: 'This regional map shows divided Berlin four years before the vigil. The linked 1989 district map shows the Gethsemanekirche location in more detail.'
      }
    },
    source: 'https://www.bundesregierung.de/breg-de/schwerpunkte/deutsche-einheit/deutsche-einheit-mahnwachen-353702',
    de: {
      title: 'Eine Mahnwache in der Gethsemanekirche',
      focus: 'Gebet und friedlicher Wandel',
      body: 'Am 2. Oktober 1989 begannen Bürgerrechtler in der Ost-Berliner Gethsemanekirche eine Mahnwache für Inhaftierte. Menschen kamen zu Friedensgebeten zusammen, zündeten Kerzen an und machten öffentlich auf die Verhaftungen aufmerksam. Die Kirche wurde zu einem Ort, an dem Gebet und gewaltfreies Handeln in der Friedlichen Revolution zusammenkamen.',
      sourceLabel: 'Chronik der Deutschen Einheit'
    },
    en: {
      title: 'A vigil at Gethsemanekirche',
      focus: 'Prayer and peaceful transformation',
      body: 'On 2 October 1989, civil rights activists gathered at East Berlin’s Gethsemanekirche to hold a vigil for people who had been detained. People gathered to pray for peace, lit candles, and drew public attention to the arrests. The church became a place where prayer and nonviolent action came together during the Peaceful Revolution.',
      sourceLabel: 'German federal government chronology'
    }
  }
];

function initializeHistoricalMap() {
  const panel = document.querySelector('#history-map');
  if (!panel) return null;

  const today = document.querySelector('#today-map');
  const controls = document.querySelector('.map-layers');
  const layerButtons = [...controls.querySelectorAll('[data-map-layer]')];
  const pin = panel.querySelector('#history-pin');
  const mapSource = panel.querySelector('#history-map-source');
  const mapNote = panel.querySelector('#history-map-note');
  const fullMap = panel.querySelector('#history-full-map');
  const districtMap = panel.querySelector('#history-district-map');
  const list = panel.querySelector('#history-story-list');
  const image = panel.querySelector('#history-image');
  const place = panel.querySelector('#history-place');
  const title = panel.querySelector('#history-title');
  const body = panel.querySelector('#history-body');
  const focus = panel.querySelector('#history-focus');
  const hymn = panel.querySelector('#history-hymn');
  const source = panel.querySelector('#history-source');
  let selected = 0;
  let language = 'de';

  const buttons = historicalStones.map((stone, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-controls', 'history-story history-map-card');
    button.addEventListener('click', () => {
      selected = index;
      render();
    });
    list.append(button);
    return button;
  });

  function render() {
    historicalStones.forEach((stone, index) => {
      const button = buttons[index];
      button.textContent = `${stone.year} · ${stone[language].title}`;
      button.setAttribute('aria-pressed', String(index === selected));
    });

    const stone = historicalStones[selected];
    const map = stone.map;
    const filename = `berlin-${map.year}.jpg`;
    if (image.getAttribute('src') !== filename) {
      image.width = map.width;
      image.height = map.height;
      image.src = filename;
    }
    image.alt = map[language];
    mapSource.href = map.source;
    mapSource.textContent = map[language];
    mapNote.textContent = map.note[language];
    fullMap.href = filename;
    districtMap.hidden = stone.year !== 1989;
    pin.style.left = `${map.x}%`;
    pin.style.top = `${map.y}%`;
    pin.setAttribute('aria-label', stone.place);

    const copy = stone[language];
    place.textContent = `${stone.year} · ${stone.place}`;
    title.textContent = copy.title;
    body.textContent = copy.body;
    focus.textContent = copy.focus;
    hymn.hidden = !stone.hymn;
    if (stone.hymn) {
      hymn.href = stone.hymn;
      hymn.textContent = `${copy.hymnLabel} ↗`;
    }
    source.href = stone.source;
    source.textContent = `${copy.sourceLabel} ↗`;

  }

  function showLayer(layer) {
    today.hidden = layer === 'history';
    panel.hidden = !today.hidden;
    layerButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.mapLayer === layer));
    });
  }

  layerButtons.forEach((button) => button.addEventListener('click', () => showLayer(button.dataset.mapLayer)));
  const params = new URLSearchParams(location.search);
  showLayer(params.get('layer') === 'history' && !params.has('story') ? 'history' : 'today');
  controls.hidden = false;

  return {
    showToday: () => showLayer('today'),
    setLanguage(lang) {
      language = lang;
      render();
    }
  };
}
