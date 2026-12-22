(function () {
  var dict = {
    es: {
      'nav.inicio': 'Inicio',
      'nav.sobremi': 'Sobre mí',
      'nav.proyectos': 'Proyectos',
      'nav.musica': 'Música',
      'nav.videos': 'Videos',
      'nav.fotos': 'Fotos',
      'nav.shows': 'Shows',
      'nav.contacto': 'Contacto',

      'hero.kicker': 'Cantante · Pianista',
      'hero.tagline': 'Clásico, jazz, techno y hard rock. Historias íntimas en piano cinemático, desde Buenos Aires.',
      'hero.cta_music': 'Escuchar música',
      'hero.cta_contact': 'Contacto',

      'about.kicker': 'Sobre mí',
      'about.title': 'Angie Kav',
      'about.p1': 'Soy cantante, pianista y compositora argentina, radicada en Buenos Aires. Mi formación combina el piano clásico —Conservatorio "Alberto Ginastera" y Licenciatura en Artes Musicales (UNA)— con talleres de jazz junto a Roberto García Araujo y Osvaldo Pugliese, y canto en la Academia E. Scaiola.',
      'about.p2': 'Esa base clásica convive con una curiosidad constante: hoy me muevo con la misma comodidad entre un piano acústico, un set techno y un escenario de hard rock. Como solista, "Angie Kav" explora un costado más íntimo y cinemático, con temas como Mint, Triceratops y Goodbye.',
      'about.tag_classic': 'Clásico',
      'about.tag_jazz': 'Jazz',
      'about.tag_techno': 'Techno',
      'about.tag_hardrock': 'Hard Rock',
      'about.influences': '<strong>Influencias:</strong> The Beatles, Queen, Muse, Charly García, Toto, A-ha, Gustavo Cerati.',

      'projects.kicker': 'Trayectoria',
      'projects.title': 'Proyectos',
      'projects.lead': 'De la música gótica al hard rock, pasando por una big band: un recorrido que refleja la versatilidad de mi formación.',
      'status.active': 'Activo',
      'status.past': 'Pasado',
      'projects.kav.dates': 'Buenos Aires · Actualidad',
      'projects.kav.desc': 'Proyecto solista de indie pop / folk y piano cinemático. Temas propios: Mint, Triceratops y Goodbye.',
      'projects.drhardrock.dates': 'Actualidad',
      'projects.drhardrock.desc': 'Cantante de la banda. Hard rock en estado puro, en vivo. Show en Sala Moby Dick (Madrid, España), 4 de septiembre de 2026.',
      'projects.frankenstein.dates': 'Marzo 2024 – mediados 2025',
      'projects.frankenstein.desc': 'Cantante y tecladista junto a Jesús Alcolea, con shows en Sala Nazca y Sala White (Madrid).',
      'projects.bigband.dates': 'Octubre 2024 – Octubre 2025',
      'projects.bigband.desc': 'Tecladista/pianista, un año tocando repertorio de big band en formato orquesta.',
      'projects.lemonpad.dates': 'Buenos Aires',
      'projects.lemonpad.desc': 'Tecladista, compositora y coproductora. La música no hace cuarentena: giras y grabaciones durante 2020-2021 y años posteriores.',
      'projects.celestiales.dates': 'Buenos Aires',
      'projects.celestiales.desc': 'Cantante del grupo de música gótica.',

      'music.kicker': 'Escuchar',
      'music.title': 'Música',
      'music.h1': 'Composición, coproducción, teclados y voces',
      'music.h2': 'Tecladista intérprete',
      'music.h3': 'Cantante intérprete',
      'music.solo_intro': 'Como solista, "Angie Kav", podés escuchar mis temas propios en:',
      'music.youtube_cta': 'Ver en YouTube',

      'videos.kicker': 'Mirar',
      'videos.title': 'Videos',

      'photos.kicker': 'Galería',
      'photos.title': 'Fotos',

      'shows.kicker': 'En vivo',
      'shows.title': 'Shows',
      'shows.lead': 'Próximas fechas y escenarios donde ya toqué.',
      'shows.venues_title': 'Escenarios donde toqué',
      'shows.cert_title': 'Reconocimientos',
      'shows.cert_desc': 'Certificado de participación – Live Audition, 18ª edición, categoría Cantautores. Interpreté en vivo mi tema propio "Heavy Day". 20 de octubre de 2026.',
      'shows.cert_cta': 'Ver certificado',

      'contact.kicker': 'Booking',
      'contact.title': 'Contacto',
      'contact.p1': 'Para shows, colaboraciones o prensa, escribime:',

      'footer.rights': 'Derechos reservados'
    },

    en: {
      'nav.inicio': 'Home',
      'nav.sobremi': 'About',
      'nav.proyectos': 'Projects',
      'nav.musica': 'Music',
      'nav.videos': 'Videos',
      'nav.fotos': 'Photos',
      'nav.shows': 'Shows',
      'nav.contacto': 'Contact',

      'hero.kicker': 'Singer · Pianist',
      'hero.tagline': 'Classical, jazz, techno and hard rock. Intimate stories in cinematic piano, from Buenos Aires.',
      'hero.cta_music': 'Listen to music',
      'hero.cta_contact': 'Contact',

      'about.kicker': 'About me',
      'about.title': 'Angie Kav',
      'about.p1': 'I am an Argentine singer, pianist and composer based in Buenos Aires. My training combines classical piano —Conservatorio "Alberto Ginastera" and a degree in Musical Arts (UNA)— with jazz workshops alongside Roberto García Araujo and Osvaldo Pugliese, and vocal training at the E. Scaiola Academy.',
      'about.p2': 'That classical foundation lives alongside constant curiosity: today I move just as comfortably between an acoustic piano, a techno set and a hard rock stage. As a solo artist, "Angie Kav" explores a more intimate, cinematic side, with tracks like Mint, Triceratops and Goodbye.',
      'about.tag_classic': 'Classical',
      'about.tag_jazz': 'Jazz',
      'about.tag_techno': 'Techno',
      'about.tag_hardrock': 'Hard Rock',
      'about.influences': '<strong>Influences:</strong> The Beatles, Queen, Muse, Charly García, Toto, A-ha, Gustavo Cerati.',

      'projects.kicker': 'Background',
      'projects.title': 'Projects',
      'projects.lead': 'From gothic music to hard rock, by way of a big band: a path that reflects the versatility of my training.',
      'status.active': 'Active',
      'status.past': 'Past',
      'projects.kav.dates': 'Buenos Aires · Ongoing',
      'projects.kav.desc': 'Solo project blending indie pop / folk with cinematic piano. Original songs: Mint, Triceratops and Goodbye.',
      'projects.drhardrock.dates': 'Ongoing',
      'projects.drhardrock.desc': 'Lead singer of the band. Pure hard rock, live. Show at Sala Moby Dick (Madrid, Spain), September 4, 2026.',
      'projects.frankenstein.dates': 'March 2024 – mid 2025',
      'projects.frankenstein.desc': 'Singer and keyboardist alongside Jesús Alcolea, with shows at Sala Nazca and Sala White (Madrid).',
      'projects.bigband.dates': 'October 2024 – October 2025',
      'projects.bigband.desc': 'Keyboardist/pianist, a year performing big band repertoire in orchestra format.',
      'projects.lemonpad.dates': 'Buenos Aires',
      'projects.lemonpad.desc': 'Keyboardist, songwriter and co-producer. Music doesn\'t quarantine: touring and recording through 2020-2021 and beyond.',
      'projects.celestiales.dates': 'Buenos Aires',
      'projects.celestiales.desc': 'Singer of the gothic music band.',

      'music.kicker': 'Listen',
      'music.title': 'Music',
      'music.h1': 'Songwriting, co-production, keys and vocals',
      'music.h2': 'Keyboardist',
      'music.h3': 'Vocalist',
      'music.solo_intro': 'As a solo artist, "Angie Kav", you can listen to my original songs on:',
      'music.youtube_cta': 'Watch on YouTube',

      'videos.kicker': 'Watch',
      'videos.title': 'Videos',

      'photos.kicker': 'Gallery',
      'photos.title': 'Photos',

      'shows.kicker': 'Live',
      'shows.title': 'Shows',
      'shows.lead': 'Upcoming dates and stages I\'ve already played.',
      'shows.venues_title': 'Stages I\'ve played',
      'shows.cert_title': 'Recognition',
      'shows.cert_desc': 'Certificate of participation – Live Audition, 18th edition, Singer-songwriter category. I performed my original song "Heavy Day" live. October 20, 2026.',
      'shows.cert_cta': 'View certificate',

      'contact.kicker': 'Booking',
      'contact.title': 'Contact',
      'contact.p1': 'For shows, collaborations or press, get in touch:',

      'footer.rights': 'All rights reserved'
    }
  };

  var STORAGE_KEY = 'angiekav_lang';

  function applyLang(lang) {
    document.documentElement.setAttribute('lang', lang);
    var strings = dict[lang] || dict.es;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var value = strings[key];
      if (value === undefined) return;

      if (el.hasAttribute('data-i18n-html')) {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    });

    var toggle = document.getElementById('langToggle');
    if (toggle) {
      toggle.textContent = lang === 'es' ? 'EN' : 'ES';
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var saved = localStorage.getItem(STORAGE_KEY) || 'es';
    applyLang(saved);

    var toggle = document.getElementById('langToggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        var current = document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'es';
        var next = current === 'es' ? 'en' : 'es';
        localStorage.setItem(STORAGE_KEY, next);
        applyLang(next);
      });
    }
  });
})();
