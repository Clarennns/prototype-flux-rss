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
var Parser = require("rss-parser");
var fs = require("fs");
/**
 * CONFIGURATION (Point : Structuration & Constantes)
 */
var OUTPUT_FILE = "donnees_news.json"; // Passage en JSON pour l'évolutivité
var MAX_ARTICLES_PER_SOURCE = 5;
var parser = new Parser();
var SOURCES = [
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
function scrapeAllEnterpriseNews() {
    return __awaiter(this, void 0, void 0, function () {
        var allCollectedData, _loop_1, _i, SOURCES_1, enterprise, jsonData;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log("🚀 Lancement de la veille technologique...");
                    allCollectedData = [];
                    _loop_1 = function (enterprise) {
                        var feed, latestArticles, error_1;
                        return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0:
                                    _b.trys.push([0, 2, , 3]);
                                    console.log("\uD83D\uDCE1 R\u00E9cup\u00E9ration : ".concat(enterprise.nom, "..."));
                                    return [4 /*yield*/, parser.parseURL(enterprise.url)];
                                case 1:
                                    feed = _b.sent();
                                    latestArticles = feed.items
                                        .slice(0, MAX_ARTICLES_PER_SOURCE)
                                        .map(function (item) {
                                        var _a;
                                        return ({
                                            sourceName: enterprise.nom,
                                            title: ((_a = item.title) === null || _a === void 0 ? void 0 : _a.trim()) || "Titre indisponible",
                                            url: item.link || "",
                                            publishedAt: item.pubDate || "Date inconnue",
                                        });
                                    });
                                    // On ajoute les articles au tableau global en mémoire
                                    allCollectedData.push.apply(allCollectedData, latestArticles);
                                    return [3 /*break*/, 3];
                                case 2:
                                    error_1 = _b.sent();
                                    // (Point : Gestion des erreurs ciblée)
                                    console.error("\u26A0\uFE0F \u00C9chec pour la source [".concat(enterprise.nom, "]:"), error_1 instanceof Error ? error_1.message : error_1);
                                    return [3 /*break*/, 3];
                                case 3: return [2 /*return*/];
                            }
                        });
                    };
                    _i = 0, SOURCES_1 = SOURCES;
                    _a.label = 1;
                case 1:
                    if (!(_i < SOURCES_1.length)) return [3 /*break*/, 4];
                    enterprise = SOURCES_1[_i];
                    return [5 /*yield**/, _loop_1(enterprise)];
                case 2:
                    _a.sent();
                    _a.label = 3;
                case 3:
                    _i++;
                    return [3 /*break*/, 1];
                case 4:
                    // 2. Écriture unique à la fin (Point : Performances & Évolutivité JSON)
                    try {
                        jsonData = JSON.stringify(allCollectedData, null, 2);
                        fs.writeFileSync(OUTPUT_FILE, jsonData);
                        console.log("\n\u2705 Succ\u00E8s : ".concat(allCollectedData.length, " articles sauvegard\u00E9s dans ").concat(OUTPUT_FILE));
                    }
                    catch (fileError) {
                        console.error("❌ Erreur critique lors de l'écriture du fichier :", fileError);
                    }
                    return [2 /*return*/];
            }
        });
    });
}
scrapeAllEnterpriseNews();
