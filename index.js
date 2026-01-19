var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
console.log("TEST : Le script se lance bien !");
var Parser = require("rss-parser");
var fs = require("fs"); // Module pour écrire dans des fichiers
var parser = new Parser();
// 1. Liste des 10 entreprises
var sources = [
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
function fetchAllNews() {
    return __awaiter(this, void 0, void 0, function () {
        var _loop_1, _i, sources_1, source;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log("Démarrage de la récupération...");
                    // On vide le fichier au début pour repartir de zéro (optionnel)
                    fs.writeFileSync("donnees_news.txt", "--- DERNIÈRES NEWS ENTREPRISES ---\n\n");
                    _loop_1 = function (source) {
                        var feed, texteEntreprise_1, newsItems, error_1;
                        return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0:
                                    _b.trys.push([0, 2, , 3]);
                                    console.log("Traitement de : ".concat(source.nom, "..."));
                                    return [4 /*yield*/, parser.parseURL(source.url)];
                                case 1:
                                    feed = _b.sent();
                                    texteEntreprise_1 = "\n--- Flux : ".concat(source.nom, " ---\n");
                                    newsItems = feed.items.slice(0, 5);
                                    newsItems.forEach(function (item, index) {
                                        var _a;
                                        texteEntreprise_1 += "[".concat(index + 1, "] ").concat((_a = item.title) === null || _a === void 0 ? void 0 : _a.trim(), "\n");
                                        texteEntreprise_1 += "    Lien: ".concat(item.link, "\n");
                                        texteEntreprise_1 += "    Date: ".concat(item.pubDate, "\n");
                                    });
                                    // 2. CHAQUE FIN DE BOUCLE : On écrit dans le fichier
                                    // 'appendFileSync' ajoute le texte à la suite du fichier sans l'effacer
                                    fs.appendFileSync("donnees_news.txt", texteEntreprise_1);
                                    console.log("\u2705 Donn\u00E9es de ".concat(source.nom, " \u00E9crites dans le fichier."));
                                    return [3 /*break*/, 3];
                                case 2:
                                    error_1 = _b.sent();
                                    console.error("\u274C Erreur pour ".concat(source.nom, " :"), error_1);
                                    return [3 /*break*/, 3];
                                case 3: return [2 /*return*/];
                            }
                        });
                    };
                    _i = 0, sources_1 = sources;
                    _a.label = 1;
                case 1:
                    if (!(_i < sources_1.length)) return [3 /*break*/, 4];
                    source = sources_1[_i];
                    return [5 /*yield**/, _loop_1(source)];
                case 2:
                    _a.sent();
                    _a.label = 3;
                case 3:
                    _i++;
                    return [3 /*break*/, 1];
                case 4:
                    console.log("\nTerminé ! Tu peux consulter le fichier 'donnees_news.txt'.");
                    return [2 /*return*/];
            }
        });
    });
}
fetchAllNews();
