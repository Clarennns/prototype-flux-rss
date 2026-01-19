const Parser = require("rss-parser");
const fs = require("fs");


const OUTPUT_FILE = "donnees_news.json"; // Passage en JSON pour l'évolutivité
const MAX_ARTICLES_PER_SOURCE = 5;
const parser = new Parser();

const SOURCES = [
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

/**
 * FONCTION PRINCIPALE
 */
async function scrapeAllEnterpriseNews() {
  console.log("🚀 Lancement de la veille technologique...");

  // 1. Stockage en mémoire (Point : Performances)
  const allCollectedData: any[] = [];

  for (const enterprise of SOURCES) {
    try {
      console.log(`📡 Récupération : ${enterprise.nom}...`);
      const feed = await parser.parseURL(enterprise.url);

      const latestArticles = feed.items
        .slice(0, MAX_ARTICLES_PER_SOURCE)
        .map((item: any) => ({
          sourceName: enterprise.nom,
          title: item.title?.trim() || "Titre indisponible",
          url: item.link || "",
          publishedAt: item.pubDate || "Date inconnue",
        }));

      // On ajoute les articles au tableau global en mémoire
      allCollectedData.push(...latestArticles);
    } catch (error) {
     
      console.error(
        `⚠️ Échec pour la source [${enterprise.nom}]:`,
        error instanceof Error ? error.message : error,
      );
      // Le script continue vers l'entreprise suivante grâce au bloc try/catch ici
    }
  }

  // 2. Écriture unique à la fin (Point : Performances & Évolutivité JSON)
  try {
    const jsonData = JSON.stringify(allCollectedData, null, 2); // 2 espaces pour la lisibilité
    fs.writeFileSync(OUTPUT_FILE, jsonData);
    console.log(
      `\n✅ Succès : ${allCollectedData.length} articles sauvegardés dans ${OUTPUT_FILE}`,
    );
  } catch (fileError) {
    console.error(
      "❌ Erreur critique lors de l'écriture du fichier :",
      fileError,
    );
  }
}

scrapeAllEnterpriseNews();
