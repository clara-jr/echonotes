import { parseHash } from "./location-hash";

export const languages = ["es", "ca", "en", "de"] as const;
export type Lang = (typeof languages)[number];

export const languageNames: Record<Lang, string> = {
  es: "Español",
  ca: "Català",
  en: "English",
  de: "Deutsch",
};

export function normalizeLang(value: string | null | undefined): Lang | undefined {
  if (!value) return undefined;
  const lower = value.toLowerCase();
  if (lower === "ca" || lower.startsWith("ca-")) return "ca";
  if (lower === "es" || lower.startsWith("es-")) return "es";
  if (lower === "de" || lower.startsWith("de-")) return "de";
  if (lower === "en" || lower.startsWith("en-")) return "en";
  return undefined;
}

export function detectLang(): Lang {
  const fromUrl = normalizeLang(parseHash(location.hash).get("lang"))
    ?? normalizeLang(new URLSearchParams(location.search).get("lang"));
  if (fromUrl) return fromUrl;
  try {
    const saved = localStorage.getItem("echonotes-lang");
    const fromSaved = normalizeLang(saved);
    if (fromSaved) return fromSaved;
  } catch {}
  for (const nav of navigator.languages ?? [navigator.language]) {
    const matched = normalizeLang(nav);
    if (matched) return matched;
  }
  return "en";
}

export type Strings = {
  pageTitle: string;
  pageDescription: string;
  noJavaScript: string;
  skipLink: string;
  brand: string;
  languageLabel: string;
  logoAlt: string;
  heroEyebrow: string;
  heroTitleLine: string;
  heroTitlePrefix: string;
  heroTitleAccent: string;
  heroBody: string;
  howTitle: string;
  howBody: string;
  stepOne: string;
  stepTwo: string;
  stepThree: string;
  formTitle: string;
  formIntro: string;
  labelAudio: string;
  hintAudio: string;
  labelImage: string;
  hintImage: string;
  labelTitle: string;
  hintTitle: string;
  labelAuthor: string;
  hintAuthor: string;
  labelDedication: string;
  hintDedication: string;
  placeholderAudio: string;
  placeholderImage: string;
  placeholderTitle: string;
  placeholderAuthor: string;
  placeholderDedication: string;
  errorUrl: string;
  errorRequired: string;
  errorDriveMedia: string;
  errorUrlTooLong: string;
  errorCapsule: string;
  errorCompressionUnsupported: string;
  submit: string;
  copy: string;
  copied: string;
  copyFailed: string;
  previewLabel: string;
  previewNoData: string;
  previewAudio: string;
  cardEyebrow: string;
  cardPlayLabel: string;
  playerTitle: string;
  cardNoAudio: string;
  cardAudioError: string;
  openOriginal: string;
  coverAlt: string;
  edit: string;
  editTitle: string;
  close: string;
  footer: string;
  footerCta: string;
  footerHere: string;
};

export const strings: Record<Lang, Strings> = {
  es: {
    pageTitle: "Echonotes — una canción, una dedicatoria",
    pageDescription: "Convierte un enlace a una canción en una cápsula compartible con portada, título, autor y dedicatoria.",
    noJavaScript: "Activa JavaScript para usar Echonotes.",
    skipLink: "Saltar al contenido",
    brand: "Echonotes",
    languageLabel: "Idioma",
    logoAlt: "Cápsula musical Echonotes",
    heroEyebrow: "Cápsulas musicales para compartir",
    heroTitleLine: "Una canción",
    heroTitlePrefix: "nunca es solo",
    heroTitleAccent: "un archivo",
    heroBody: "Es el momento en que te acordaste de alguien. Añade el enlace de la canción y, si quieres, el de la portada; escribe la dedicatoria y comparte una tarjeta que suena.",
    howTitle: "Cómo funciona",
    howBody: "Rellena el formulario, crea la cápsula y copia el enlace para compartir.",
    stepOne: "Añade el enlace de la canción",
    stepTwo: "Añade portada, título y autor",
    stepThree: "Escribe la dedicatoria y comparte",
    formTitle: "Crea tu cápsula",
    formIntro: "Puedes dejar en blanco lo que no tengas: la cápsula se adapta.",
    labelAudio: "Enlace de la canción",
    hintAudio: "Enlace directo al archivo de audio.",
    labelImage: "Enlace de la portada",
    hintImage: "Enlace directo a la imagen de portada.",
    labelTitle: "Título de la canción",
    hintTitle: "Aparecerá destacado en la cápsula.",
    labelAuthor: "Autor o artista",
    hintAuthor: "La persona o grupo que la interpreta.",
    labelDedication: "Dedicatoria",
    hintDedication: "Unas palabras para quien va a escucharla.",
    placeholderAudio: "https://ejemplo.com/cancion.mp3",
    placeholderImage: "https://ejemplo.com/portada.jpg",
    placeholderTitle: "Nombre de la canción",
    placeholderAuthor: "Nombre del artista",
    placeholderDedication: "Para ti, porque...",
    errorUrl: "Introduce un enlace válido.",
    errorRequired: "El enlace de la canción es obligatorio.",
    errorDriveMedia: "El archivo de Drive debe ser un audio o un vídeo.",
    errorUrlTooLong: "El enlace supera el límite de {max} caracteres. Acorta la dedicatoria o los otros campos.",
    errorCapsule: "El enlace de la cápsula no es válido o está incompleto.",
    errorCompressionUnsupported: "Tu navegador no puede abrir este enlace comprimido. Actualízalo o usa otro navegador.",
    submit: "Crear cápsula",
    copy: "Copiar enlace",
    copied: "Enlace copiado",
    copyFailed: "No se pudo copiar. Selecciona el enlace de la barra de direcciones.",
    previewLabel: "Vista previa",
    previewNoData: "Tu cápsula aparecerá aquí",
    previewAudio: "Canción adjunta",
    cardEyebrow: "Cápsula sonora",
    cardPlayLabel: "Reproducir canción",
    playerTitle: "Reproductor de la canción",
    cardNoAudio: "Esta cápsula no incluye audio.",
    cardAudioError: "No se pudo cargar el audio. Comprueba el enlace.",
    openOriginal: "Abrir enlace original",
    coverAlt: "Portada de",
    edit: "Crear la tuya",
    editTitle: "Editar cápsula",
    close: "Cerrar",
    footer: "Hecho para las canciones que se regalan.",
    footerCta: "Puedes crear tu propia cápsula sonora",
    footerHere: "aquí.",
  },
  ca: {
    pageTitle: "Echonotes — una cançó, una dedicatòria",
    pageDescription: "Converteix un enllaç a una cançó en una càpsula per compartir amb portada, títol, autor i dedicatòria.",
    noJavaScript: "Activa JavaScript per fer servir Echonotes.",
    skipLink: "Vés al contingut",
    brand: "Echonotes",
    languageLabel: "Idioma",
    logoAlt: "Càpsula musical Echonotes",
    heroEyebrow: "Càpsules musicals per compartir",
    heroTitleLine: "Una cançó",
    heroTitlePrefix: "mai és només",
    heroTitleAccent: "un fitxer",
    heroBody: "És el moment en què te'n vas recordar d'algú. Afegeix l'enllaç de la cançó i, si vols, el de la portada; escriu la dedicatòria i comparteix una targeta que sona.",
    howTitle: "Com funciona",
    howBody: "Omple el formulari, crea la càpsula i copia l'enllaç per compartir.",
    stepOne: "Afegeix l'enllaç de la cançó",
    stepTwo: "Afegeix portada, títol i autor",
    stepThree: "Escriu la dedicatòria i comparteix",
    formTitle: "Crea la teva càpsula",
    formIntro: "Pots deixar en blanc el que no tinguis: la càpsula s'adapta.",
    labelAudio: "Enllaç de la cançó",
    hintAudio: "Enllaç directe al fitxer d'àudio.",
    labelImage: "Enllaç de la portada",
    hintImage: "Enllaç directe a la imatge de portada.",
    labelTitle: "Títol de la cançó",
    hintTitle: "Apareixerà destacat a la càpsula.",
    labelAuthor: "Autor o artista",
    hintAuthor: "La persona o grup que la interpreta.",
    labelDedication: "Dedicatòria",
    hintDedication: "Unes paraules per a qui l'escoltarà.",
    placeholderAudio: "https://exemple.com/canco.mp3",
    placeholderImage: "https://exemple.com/portada.jpg",
    placeholderTitle: "Nom de la cançó",
    placeholderAuthor: "Nom de l'artista",
    placeholderDedication: "Per a tu, perquè...",
    errorUrl: "Introdueix un enllaç vàlid.",
    errorRequired: "L'enllaç de la cançó és obligatori.",
    errorDriveMedia: "El fitxer de Drive ha de ser un àudio o un vídeo.",
    errorUrlTooLong: "L'enllaç supera el límit de {max} caràcters. Escurça la dedicatòria o els altres camps.",
    errorCapsule: "L'enllaç de la càpsula no és vàlid o està incomplet.",
    errorCompressionUnsupported: "El teu navegador no pot obrir aquest enllaç comprimit. Actualitza'l o fes servir un altre navegador.",
    submit: "Crear càpsula",
    copy: "Copiar enllaç",
    copied: "Enllaç copiat",
    copyFailed: "No s'ha pogut copiar. Selecciona l'enllaç de la barra d'adreces.",
    previewLabel: "Vista prèvia",
    previewNoData: "La teva càpsula apareixerà aquí",
    previewAudio: "Cançó adjunta",
    cardEyebrow: "Càpsula sonora",
    cardPlayLabel: "Reproduir cançó",
    playerTitle: "Reproductor de la cançó",
    cardNoAudio: "Aquesta càpsula no inclou àudio.",
    cardAudioError: "No s'ha pogut carregar l'àudio. Comprova l'enllaç.",
    openOriginal: "Obre l'enllaç original",
    coverAlt: "Portada de",
    edit: "Crea la teva",
    editTitle: "Editar càpsula",
    close: "Tancar",
    footer: "Fet per a les cançons que es regalen.",
    footerCta: "Pots crear la teva pròpia càpsula sonora",
    footerHere: "aquí.",
  },
  en: {
    pageTitle: "Echonotes — a song, a dedication",
    pageDescription: "Turn a link to a song into a shareable capsule with cover art, title, artist and a dedication.",
    noJavaScript: "Enable JavaScript to use Echonotes.",
    skipLink: "Skip to content",
    brand: "Echonotes",
    languageLabel: "Language",
    logoAlt: "Echonotes music capsule",
    heroEyebrow: "Music capsules worth sharing",
    heroTitleLine: "A song is",
    heroTitlePrefix: "never just",
    heroTitleAccent: "a file",
    heroBody: "It is the moment you thought of someone. Add the song link and, if you like, a cover image link; write the dedication and share a card that plays.",
    howTitle: "How it works",
    howBody: "Fill in the form, create the capsule and copy the link to share.",
    stepOne: "Add the song link",
    stepTwo: "Add cover, title and artist",
    stepThree: "Write the dedication and share",
    formTitle: "Make your capsule",
    formIntro: "Leave anything blank: the capsule adapts to what you give it.",
    labelAudio: "Song link",
    hintAudio: "Direct link to the audio file.",
    labelImage: "Cover image link",
    hintImage: "Direct link to the cover image.",
    labelTitle: "Song title",
    hintTitle: "Featured on the capsule.",
    labelAuthor: "Artist or author",
    hintAuthor: "Who performs the song.",
    labelDedication: "Dedication",
    hintDedication: "A few words for the person listening.",
    placeholderAudio: "https://example.com/song.mp3",
    placeholderImage: "https://example.com/cover.jpg",
    placeholderTitle: "Song title",
    placeholderAuthor: "Artist name",
    placeholderDedication: "For you, because...",
    errorUrl: "Enter a valid link.",
    errorRequired: "The song link is required.",
    errorDriveMedia: "The Drive file must be audio or video.",
    errorUrlTooLong: "The link exceeds the {max}-character limit. Shorten the dedication or the other fields.",
    errorCapsule: "The capsule link is invalid or incomplete.",
    errorCompressionUnsupported: "Your browser cannot open this compressed link. Update it or use another browser.",
    submit: "Create capsule",
    copy: "Copy link",
    copied: "Link copied",
    copyFailed: "Couldn't copy. Select the link in the address bar instead.",
    previewLabel: "Live preview",
    previewNoData: "Your capsule will appear here",
    previewAudio: "Song attached",
    cardEyebrow: "Sound capsule",
    cardPlayLabel: "Play song",
    playerTitle: "Song player",
    cardNoAudio: "This capsule has no audio.",
    cardAudioError: "The audio could not be loaded. Check the link.",
    openOriginal: "Open original link",
    coverAlt: "Cover for",
    edit: "Make yours",
    editTitle: "Edit capsule",
    close: "Close",
    footer: "Made for songs that are gifts.",
    footerCta: "Create your own sound capsule",
    footerHere: "here.",
  },
  de: {
    pageTitle: "Echonotes — ein Lied, eine Widmung",
    pageDescription: "Verwandle einen Link zu einem Lied in eine teilbare Kapsel mit Cover, Titel, Interpret und Widmung.",
    noJavaScript: "Aktiviere JavaScript, um Echonotes zu nutzen.",
    skipLink: "Zum Inhalt springen",
    brand: "Echonotes",
    languageLabel: "Sprache",
    logoAlt: "Echonotes-Musikkapsel",
    heroEyebrow: "Musikkapseln zum Teilen",
    heroTitleLine: "Ein Lied ist",
    heroTitlePrefix: "nie nur",
    heroTitleAccent: "eine Datei",
    heroBody: "Es ist der Moment, in dem du an jemanden gedacht hast. Füge den Link zum Lied und, wenn du möchtest, den Link zum Cover ein; schreibe die Widmung und teile eine Karte, die klingt.",
    howTitle: "So funktioniert es",
    howBody: "Fülle das Formular aus, erstelle die Kapsel und kopiere den Link zum Teilen.",
    stepOne: "Link zum Lied hinzufügen",
    stepTwo: "Cover, Titel und Interpret ergänzen",
    stepThree: "Widmung schreiben und teilen",
    formTitle: "Deine Kapsel erstellen",
    formIntro: "Lass Felder leer – die Kapsel passt sich an.",
    labelAudio: "Lied-Link",
    hintAudio: "Direkter Link zur Audiodatei.",
    labelImage: "Cover-Link",
    hintImage: "Direkter Link zum Coverbild.",
    labelTitle: "Liedtitel",
    hintTitle: "Wird auf der Kapsel hervorgehoben.",
    labelAuthor: "Interpret oder Autor",
    hintAuthor: "Wer das Lied spielt oder singt.",
    labelDedication: "Widmung",
    hintDedication: "Ein paar Worte für die Person, die zuhört.",
    placeholderAudio: "https://beispiel.de/lied.mp3",
    placeholderImage: "https://beispiel.de/cover.jpg",
    placeholderTitle: "Titel des Liedes",
    placeholderAuthor: "Name des Interpreten",
    placeholderDedication: "Für dich, weil ...",
    errorUrl: "Gib einen gültigen Link ein.",
    errorRequired: "Der Lied-Link ist erforderlich.",
    errorDriveMedia: "Die Drive-Datei muss ein Audio oder Video sein.",
    errorUrlTooLong: "Der Link überschreitet das Limit von {max} Zeichen. Kürze die Widmung oder die anderen Felder.",
    errorCapsule: "Der Kapsellink ist ungültig oder unvollständig.",
    errorCompressionUnsupported: "Dein Browser kann diesen komprimierten Link nicht öffnen. Aktualisiere ihn oder verwende einen anderen Browser.",
    submit: "Kapsel erstellen",
    copy: "Link kopieren",
    copied: "Link kopiert",
    copyFailed: "Kopieren fehlgeschlagen. Markiere den Link in der Adresszeile.",
    previewLabel: "Live-Vorschau",
    previewNoData: "Deine Kapsel erscheint hier",
    previewAudio: "Lied angehängt",
    cardEyebrow: "Klangkapsel",
    cardPlayLabel: "Lied abspielen",
    playerTitle: "Lied-Player",
    cardNoAudio: "Diese Kapsel enthält kein Audio.",
    cardAudioError: "Audio konnte nicht geladen werden. Prüfe den Link.",
    openOriginal: "Original-Link öffnen",
    coverAlt: "Cover für",
    edit: "Eigene erstellen",
    editTitle: "Kapsel bearbeiten",
    close: "Schließen",
    footer: "Für Lieder, die man verschenkt.",
    footerCta: "Erstelle deine eigene Klangkapsel",
    footerHere: "hier.",
  },
};
