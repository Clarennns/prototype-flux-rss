console.log("TEST : Le script se lance bien !");
const Parser = require("rss-parser");
const fs = require("fs"); // Module pour écrire dans des fichiers

const parser = new Parser();

// 1. Liste des 10 entreprises
const sources = [
  {
    nom: "Alstom",
    url: "https://news.google.com/rss/search?q=Alstom&hl=fr&gl=FR&ceid=FR:fr",
  },
  {
    nom: "LVMH",
    url: "https://news.google.com/rss/search?q=LVMH&hl=fr&gl=FR&ceid=FR:fr",
  },
  {
    nom: "TotalEnergies",
    url: "https://news.google.com/rss/search?q=TotalEnergies&hl=fr&gl=FR&ceid=FR:fr",
  },
  {
    nom: "Airbus",
    url: "https://news.google.com/rss/search?q=Airbus&hl=fr&gl=FR&ceid=FR:fr",
  },
  {
    nom: "Renault",
    url: "https://news.google.com/rss/search?q=Renault&hl=fr&gl=FR&ceid=FR:fr",
  },
  {
    nom: "Michelin",
    url: "https://news.google.com/rss/search?q=Michelin&hl=fr&gl=FR&ceid=FR:fr",
  },
  {
    nom: "Danone",
    url: "https://news.google.com/rss/search?q=Danone&hl=fr&gl=FR&ceid=FR:fr",
  },
  {
    nom: "Sanofi",
    url: "https://news.google.com/rss/search?q=Sanofi&hl=fr&gl=FR&ceid=FR:fr",
  },
  {
    nom: "Carrefour",
    url: "https://news.google.com/rss/search?q=Carrefour&hl=fr&gl=FR&ceid=FR:fr",
  },
  {
    nom: "Orange",
    url: "https://news.google.com/rss/search?q=Orange&hl=fr&gl=FR&ceid=FR:fr",
  },
];

async function fetchAllNews() {
  console.log("Démarrage de la récupération...");

  // On vide le fichier au début pour repartir de zéro (optionnel)
  fs.writeFileSync(
    "donnees_news.txt",
    "--- DERNIÈRES NEWS ENTREPRISES ---\n\n"
  );

  for (const source of sources) {
    try {
      console.log(`Traitement de : ${source.nom}...`);
      const feed = await parser.parseURL(source.url);

      // On prépare le texte pour cette entreprise
      let texteEntreprise = `\n--- Flux : ${source.nom} ---\n`;

      const newsItems = feed.items.slice(0, 5); // On prend les 5 derniers articles pour chaque

      newsItems.forEach((item: any, index: number) => {
        texteEntreprise += `[${index + 1}] ${item.title?.trim()}\n`;
        texteEntreprise += `    Lien: ${item.link}\n`;
        texteEntreprise += `    Date: ${item.pubDate}\n`;
      });

      // 2. CHAQUE FIN DE BOUCLE : On écrit dans le fichier
      // 'appendFileSync' ajoute le texte à la suite du fichier sans l'effacer
      fs.appendFileSync("donnees_news.txt", texteEntreprise);

      console.log(`✅ Données de ${source.nom} écrites dans le fichier.`);
    } catch (error) {
      console.error(`❌ Erreur pour ${source.nom} :`, error);
    }
  }

  console.log("\nTerminé ! Tu peux consulter le fichier 'donnees_news.txt'.");
}

fetchAllNews();
