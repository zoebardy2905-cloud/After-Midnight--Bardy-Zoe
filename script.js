// Sorties de décembre 2026 : artiste, album, date
const sorties = [
  ["Booba", "Humains (avec K-Reen)", "18 décembre"],
  ["Josman", "Memento Mori", "12 décembre"],
  ["Alpha Wann", "Du pain et des jeux", "11 décembre"],
  ["RK", "Top Boy II", "11 décembre"],
  ["Zamdane", "Sabr", "11 décembre"],
  ["Justice", "Grand Theft Auto VI: Original Score", "11 décembre"],
  ["Jul", "Rien à prouver", "4 décembre"],
  ["Laylow", "Intense", "4 décembre"],
  ["Ambre", "Victoria", "4 décembre"],
  ["Don Toliver", "Nitrous", "4 décembre"],
  ["Slayyyter", "Wor$t Man in America", "4 décembre"]
];

const artistes = [
  ["The Weeknd", "After Hours (2020)", "Un album nocturne où il joue un personnage en veste rouge, perdu entre Las Vegas, excès et regrets.", "1Xyo4u8uXC1ZmMpatF05PJ"],
  ["Lana Del Rey", "Born to Die (2012)", "Un univers mélancolique et cinématographique, inspiré d'une Amérique rétro et d'amours tragiques.", "00FQb4jTyendYWaN8pK0wa"],
  ["Billie Eilish", "Hit Me Hard and Soft (2024)", "Créé avec son frère Finneas, il explore l'identité, le désir et le besoin de se retrouver.", "6qqNVTkY8uBg9cP3Jd7DAH"],
  ["Nirvana", "Nevermind (1991)", "Kurt Cobain mêle l'énergie du punk à des mélodies pop. L'album devient la voix d'une génération.", "6olE6TJLqED3rqDCT0FyPh"],
  ["AC/DC", "Back in Black (1980)", "Un hommage au chanteur Bon Scott, mort en 1980. Brian Johnson prend sa place.", "711MCceyCBcFnzjGY4Q7Un"],
  ["Olivia Rodrigo", "You Seem Pretty Sad for a Girl So in Love (2026)", "Inspiré par sa relation avec l'acteur Louis Partridge et son temps à Londres, avec un son plus rêveur.", "1McMsnEElThX1knmY4oliG"],
  ["Taylor Swift", "Folklore (2020)", "Écrit pendant le confinement, il raconte des histoires de personnages imaginés dans un style folk.", "06HL4z0CvFAxyc27GXpf02"],
  ["Raye", "My 21st Century Blues (2023)", "Son premier album, sorti en indépendante après des années bloquée par son label. Elle y parle sans détour de ses blessures.", ""],
  ["Faouzia", "Tears of Gold (2020)", "Chanteuse canadienne née au Maroc, elle se distingue par sa voix puissante et ses influences variées.", ""]
];

const solos = {
  "Harry Styles": "En solo : Fine Line (2019), Harry's House (2022), Kiss All the Time. Disco, Occasionally (2026).",
  "Zayn Malik": "Parti du groupe en 2015. En solo : Mind of Mine (2016), Konnakol (2026).",
  "Niall Horan": "En solo : Flicker (2017), Heartbreak Weather (2020), The Show (2023).",
  "Louis Tomlinson": "En solo : Walls (2020), Faith in the Future (2022), How Did I Get Here? (2026).",
  "Liam Payne": "En solo : l'album LP1 (2019). Il est mort en 2024.",
  "Camila Cabello": "Partie du groupe en 2016. En solo : Camila (2018), C,XOXO (2024).",
  "Normani": "En solo : le titre Motivation (2019), puis l'album Dopamine (2024).",
  "Lauren Jauregui": "En solo : le projet Prelude (2021).",
  "Ally Brooke": "En solo : le single Low Key (2019).",
  "Dinah Jane": "En solo : l'EP Dinah Jane 1 (2019)."
};

const catalogue = {
  "Rap": "Jul,Ninho,Werenoi,PLK,Tiakola,SDM,PNL,SCH,Damso,Orelsan,Disiz,Gazo,Booba,Nekfeu,Laylow,Alpha Wann,Josman,RK,Zamdane,Freeze Corleone,Soprano,IAM,Suprême NTM,MC Solaar,Rohff,La Fouine,Kaaris,Niska,Naps,SDM,Hamza,Lomepal,Vald,Bigflo et Oli,Ziak,Leto,Koba LaD,Maes,Dinos,Kendrick Lamar,Drake,Travis Scott,Eminem,Jay-Z,Kanye West,Nicki Minaj,Cardi B,Doja Cat,Post Malone,J. Cole,Tyler, the Creator,21 Savage,Don Toliver,Central Cee,Megan Thee Stallion,La Rvfleuze,Lacrim,Sofiane,Sadek,Alonzo,Youssoupha,Kery James,Médine,Dosseh,Georgio,Lefa,Rim'K,Akhenaton,Oxmo Puccino,Timal,Soso Maness,Kalash,Lil Wayne,Snoop Dogg,50 Cent,Kid Cudi,A$AP Rocky,Metro Boomin,Little Simz",
  "Pop": "Theodora,Angèle,Aya Nakamura,Gims,Stromae,Clara Luciani,Zaho de Sagazan,Pierre Garnier,Santa,Louane,Mylène Farmer,Slimane,Vianney,Amel Bent,Vitaa,Kendji Girac,Julien Doré,Pomme,Juliette Armanet,Christine and the Queens,Zaz,Indila,Tayc,Dadju,Matt Pokora,Jenifer,Christophe Maé,The Weeknd,Lana Del Rey,Billie Eilish,Olivia Rodrigo,Taylor Swift,Raye,Faouzia,Ariana Grande,Dua Lipa,Sabrina Carpenter,Chappell Roan,Bruno Mars,Lady Gaga,Rihanna,Beyoncé,Bad Bunny,Ed Sheeran,Justin Bieber,Adele,Sia,Katy Perry,Miley Cyrus,Selena Gomez,Shawn Mendes,Charlie Puth,Lorde,Halsey,Charli XCX,Tate McRae,Gracie Abrams,Benson Boone,Teddy Swims,Lewis Capaldi,Sam Smith,Shakira,Rosalía,Karol G,Michael Jackson,Madonna,Britney Spears,Christina Aguilera,Hoshi,Suzane,Yseult,Mentissa,Nej,Lynda,Marine,Amir,Grégoire,Calogero,Zazie,Pascal Obispo,Florent Pagny,Patrick Fiori,Christophe Willem,Shy'm,Lorie,Alizée,Olivia Newton-John,Elton John,George Michael,Cyndi Lauper,ABBA,Spice Girls,Backstreet Boys,Jonas Brothers,Little Mix,Conan Gray,Troye Sivan,Zara Larsson,Ellie Goulding,Meghan Trainor,P!nk,Robbie Williams,Lily Allen",
  "R&B et soul": "SZA,Frank Ocean,Alicia Keys,Usher,Chris Brown,Tyla,Olivia Dean,Amy Winehouse,Whitney Houston,Stevie Wonder,Aretha Franklin,Marvin Gaye,Prince,Daniel Caesar,Khalid,H.E.R.,Summer Walker,Jorja Smith,John Legend,Mary J. Blige,D'Angelo,Erykah Badu,Lauryn Hill,Otis Redding,James Brown,Tina Turner",
  "Rock": "Nirvana,AC/DC,Queen,Arctic Monkeys,Muse,Linkin Park,Indochine,The Beatles,The Rolling Stones,Pink Floyd,Led Zeppelin,Metallica,Guns N' Roses,Red Hot Chili Peppers,Foo Fighters,Green Day,Radiohead,Oasis,Coldplay,Imagine Dragons,U2,The Cure,Depeche Mode,David Bowie,Pearl Jam,Paramore,Evanescence,Måneskin,The Strokes,Téléphone,Noir Désir,Shaka Ponk,Superbus,Kyo,Blink-182,The Killers,Franz Ferdinand,The White Stripes,System of a Down,Slipknot,Iron Maiden,Black Sabbath,Deep Purple,The Who,The Doors,Jimi Hendrix,Bon Jovi,Aerosmith,Scorpions,Placebo,Blur,Gorillaz,The Police,Fleetwood Mac,Eagles,Bruce Springsteen,Trust,Louise Attaque,Matmatah",
  "Électro": "David Guetta,DJ Snake,Daft Punk,Justice,Hugel,Calvin Harris,Avicii,Martin Garrix,Kygo,Skrillex,Fred Again,Peggy Gou,Jean-Michel Jarre,Kavinsky,Petit Biscuit,Polo & Pan,The Blaze,Gesaffelstein,Kungs,Ofenbach,Marshmello,The Chemical Brothers,The Prodigy,Bob Sinclar,Martin Solveig,Cassius,Breakbot,Madeon,Worakls,Vladimir Cauchemar,Feder,Tiësto,Swedish House Mafia,Deadmau5,Disclosure,Kraftwerk",
  "Chanson française": "Johnny Hallyday,Charles Aznavour,Édith Piaf,Jacques Brel,Serge Gainsbourg,France Gall,Michel Berger,Jean-Jacques Goldman,Céline Dion,Francis Cabrel,Renaud,Alain Souchon,Étienne Daho,Dalida,Claude François,Françoise Hardy,Sylvie Vartan,Eddy Mitchell,Michel Sardou,Julien Clerc,Laurent Voulzy,Alain Bashung,Georges Brassens,Léo Ferré,Barbara,Nino Ferrer,Joe Dassin,Daniel Balavoine,Véronique Sanson",
  "K-pop": "BTS,Blackpink,Stray Kids,Twice,NewJeans,Seventeen,Ateez,Jungkook,Jennie,Rosé,Lisa",
  "Latino et reggae": "J Balvin,Daddy Yankee,Maluma,Ozuna,Rauw Alejandro,Peso Pluma,Enrique Iglesias,Ricky Martin,Bob Marley,Sean Paul,Shaggy,Tiken Jah Fakoly",
  "Jazz et country": "Louis Armstrong,Miles Davis,Nina Simone,Ella Fitzgerald,Billie Holiday,John Coltrane,Norah Jones,Dolly Parton,Johnny Cash,Morgan Wallen,Zach Bryan,Luke Combs",
  "One Direction": "One Direction,Harry Styles,Zayn Malik,Niall Horan,Louis Tomlinson,Liam Payne",
  "Fifth Harmony": "Fifth Harmony,Camila Cabello,Normani,Lauren Jauregui,Ally Brooke,Dinah Jane"
};

// "Tyler, the Creator" contient une virgule : on le protège
const vus = new Set();
const artistesTous = Object.entries(catalogue).flatMap(([genre, liste]) =>
  liste.replace("Tyler, the", "Tyler‚ the").split(",").map(n => ({ genre, nom: n.replace("‚", ",") })))
  .filter(a => !vus.has(a.nom) && vus.add(a.nom));

const simple = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// Photo et résumé : on essaie plusieurs titres Wikipédia jusqu'à trouver un musicien
const memoire = {};
function wiki(nom) {
  return memoire[nom] ??= (async () => {
    for (const fin of ["", " (rappeur)", " (chanteuse)", " (chanteur)", " (groupe)", " (musicien)", " (rappeuse)"]) {
      try {
        const r = await fetch("https://fr.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(nom + fin));
        if (!r.ok) continue;
        const info = await r.json();
        if (info.type === "standard" && /chant|rapp|groupe|music|disc.jockey|DJ|compositeur/i.test(info.description + " " + info.extract)) return info;
      } catch (e) {}
    }
    return {};
  })();
}

// Met la photo de l'artiste derrière le texte
async function fond(element, nom) {
  const info = await wiki(nom);
  element.style.backgroundImage = info.thumbnail
    ? `linear-gradient(rgba(10,0,16,.65), rgba(10,0,16,.9)), url("${info.thumbnail.source}")` : "";
}
// On charge une photo seulement quand la case arrive à l'écran
const guetteur = new IntersectionObserver(vues => vues.forEach(v => {
  if (!v.isIntersecting) return;
  guetteur.unobserve(v.target);
  fond(v.target, v.target.dataset.nom);
}), { rootMargin: "200px" });
function suivre(element, nom) { element.classList.add("photo-fond"); element.dataset.nom = nom; guetteur.observe(element); }

// Extraits de 30 secondes : service de recherche Apple (iTunes)
let numero = 0;
function itunes(nom) {
  return new Promise(ok => {
    const retour = "itunes" + (++numero);
    const script = document.createElement("script");
    const finir = liste => { ok(liste); script.remove(); };
    window[retour] = data => finir(data.results);
    script.onerror = () => finir([]);
    script.src = `https://itunes.apple.com/search?country=fr&media=music&entity=song&attribute=artistTerm&limit=50&term=${encodeURIComponent(nom)}&callback=${retour}`;
    document.body.appendChild(script);
  });
}

async function afficher(a) {
  const fiche = document.getElementById("fiche");
  fiche.dataset.nom = a.nom;
  fiche.innerHTML = "<p>Chargement…</p>";
  const [info, resultats] = await Promise.all([wiki(a.nom), itunes(a.nom)]);
  if (fiche.dataset.nom !== a.nom) return;
  const morceaux = resultats.filter(m => m.previewUrl && simple(m.artistName).includes(simple(a.nom)));
  const albums = [...new Set(morceaux.map(m => m.collectionName).filter(c => c && !c.endsWith("- Single")))].slice(0, 4);
  const perso = artistes.find(x => x[0] === a.nom);
  const q = encodeURIComponent(a.nom);
  fiche.innerHTML = `<h3>${a.nom}</h3>
    <p>${perso ? `<em>${perso[1]}</em><br>${perso[2]}` : info.extract || a.genre}</p>
    ${solos[a.nom] ? `<p><strong>${solos[a.nom]}</strong></p>` : ""}
    ${albums.length ? `<p>Albums à découvrir : ${albums.join(", ")}</p>` : ""}
    ${morceaux.slice(0, 3).map(m => `<p>${m.trackName}<br><audio controls preload="none" src="${m.previewUrl}"></audio><br><a href="${m.trackViewUrl}" target="_blank">Extrait fourni par Apple Music</a></p>`).join("") || "<p>Pas d'extrait trouvé.</p>"}
    <p><a href="https://open.spotify.com/search/${q}" target="_blank">Spotify</a>
    <a href="https://www.youtube.com/results?search_query=${q}" target="_blank">YouTube</a>
    ${info.content_urls ? `<a href="${info.content_urls.desktop.page}" target="_blank">Source : Wikipédia</a>` : ""}</p>`;
  fond(fiche, a.nom);
}
function choisir(a) { afficher(a); document.getElementById("fiche").scrollIntoView(); }

// Une seule musique à la fois
document.addEventListener("play", e => document.querySelectorAll("audio").forEach(x => x !== e.target && x.pause()), true);

document.getElementById("listeSorties").innerHTML = sorties.map(([nom, titre, date]) =>
  `<div class="case"><h3>${nom}</h3><p>${titre}<br>${date}</p>
   <a href="https://open.spotify.com/search/${encodeURIComponent(nom + " " + titre)}" target="_blank">Spotify</a>
   <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(nom + " " + titre)}" target="_blank">YouTube</a></div>`).join("");
document.querySelectorAll("#listeSorties .case").forEach((c, i) => suivre(c, sorties[i][0]));
document.querySelectorAll("#phares .case").forEach(c => suivre(c, c.querySelector("em").textContent.split(" et ")[0].replace("disiz", "Disiz")));

const groupes = {};
Object.keys(catalogue).forEach(genre => {
  const bloc = document.createElement("div");
  const nombre = artistesTous.filter(a => a.genre === genre).length;
  bloc.innerHTML = `<h3 class="titre-genre">${genre} (${nombre} artistes)</h3><div class="grille"></div>`;
  document.getElementById("catalogue").appendChild(bloc);
  groupes[genre] = bloc;
});
// Cache le titre d'une catégorie quand elle n'a aucun résultat
const rangerTitres = () => Object.values(groupes).forEach(bloc =>
  bloc.hidden = !bloc.querySelector("button:not([hidden])"));

const cartes = artistesTous.map(a => {
  const b = document.createElement("button");
  b.className = "case grande";
  b.innerHTML = `${a.nom}<br><small>${a.genre}</small>`;
  b.onclick = () => choisir(a);
  groupes[a.genre].querySelector(".grille").appendChild(b);
  suivre(b, a.nom);
  return [a, b];
});

document.getElementById("recherche").oninput = e => {
  const mot = simple(e.target.value);
  cartes.forEach(([a, b]) => b.hidden = !simple(a.nom + " " + a.genre).includes(mot));
  rangerTitres();
  document.getElementById("vide").hidden = cartes.some(([a, b]) => !b.hidden);
};

artistes.forEach(([nom], i) => {
  const angle = (i / artistes.length) * 2 * Math.PI;
  const bouton = document.createElement("button");
  bouton.textContent = nom;
  bouton.style.left = `calc(${50 + 50 * Math.cos(angle)}% - 42px)`;
  bouton.style.top = `calc(${50 + 50 * Math.sin(angle)}% - 42px)`;
  bouton.onclick = () => choisir(artistesTous.find(a => a.nom === nom));
  document.getElementById("roue").appendChild(bouton);
});

afficher(artistesTous.find(a => a.nom === "The Weeknd"));
console.log(artistesTous.length + " artistes");

// La barre des catégories, tout en haut
["Tous", ...Object.keys(catalogue)].forEach(genre => {
  const b = document.createElement("button");
  b.textContent = genre;
  b.onclick = () => {
    document.getElementById("recherche").value = "";
    cartes.forEach(([a, carte]) => carte.hidden = genre !== "Tous" && a.genre !== genre);
    rangerTitres();
    document.getElementById("vide").hidden = true;
    document.querySelectorAll("#barre button").forEach(x => x.classList.toggle("actif", x === b));
    document.getElementById("tous").scrollIntoView();
  };
  document.getElementById("barre").appendChild(b);
});
