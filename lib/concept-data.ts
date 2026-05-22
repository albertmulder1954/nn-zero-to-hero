export interface Concept {
  term: string;
  definitie: string;
  categorie: "Fundamentals" | "Architectures" | "Training" | "Transformers";
  lectureRef: number | null;
}

export const concepten: Concept[] = [
  // Fundamentals
  {
    term: "Backpropagation",
    definitie:
      "Algoritme dat gradiënten berekent door de chain rule toe te passen op een computational graph. Essentieel voor het trainen van neurale netwerken.",
    categorie: "Fundamentals",
    lectureRef: 1,
  },
  {
    term: "Gradient Descent",
    definitie:
      "Optimalisatiemethode die parameters stapsgewijs aanpast in de richting van de negatieve gradient om de loss te minimaliseren.",
    categorie: "Fundamentals",
    lectureRef: 1,
  },
  {
    term: "Chain Rule",
    definitie:
      "Rekenregel uit de calculus: df/dx = df/dy · dy/dx. Vormt de wiskundige basis van backpropagation.",
    categorie: "Fundamentals",
    lectureRef: 1,
  },
  {
    term: "Loss Function",
    definitie:
      "Maatstaf die aangeeft hoe slecht het model presteert. Voorbeelden: Mean Squared Error, Cross-Entropy, Negative Log-Likelihood.",
    categorie: "Fundamentals",
    lectureRef: 2,
  },
  {
    term: "Computational Graph",
    definitie:
      "Gerichte acyclische graaf waarbij knopen bewerkingen zijn en kanten de datavloei. Maakt automatische differentiatie mogelijk.",
    categorie: "Fundamentals",
    lectureRef: 1,
  },
  {
    term: "Autograd",
    definitie:
      "Systeem voor automatische differentiatie dat gradiënten berekent door een computational graph terug te doorlopen (reverse-mode AD).",
    categorie: "Fundamentals",
    lectureRef: 1,
  },
  {
    term: "Softmax",
    definitie:
      "Functie die een vector van reële getallen omzet naar een kansenverdeling (positief, som = 1). Gebruikt als laatste laag bij classificatie.",
    categorie: "Fundamentals",
    lectureRef: 2,
  },
  {
    term: "One-hot Encoding",
    definitie:
      "Manier om een categorische waarde te representeren als binaire vector met één '1' op de positie van de categorie.",
    categorie: "Fundamentals",
    lectureRef: 2,
  },
  {
    term: "Negative Log-Likelihood",
    definitie:
      "Loss-functie voor taalmodellen. Straft lage kansen op de correcte token. Minimliseren ervan maximaliseert de kansenverdeling over de data.",
    categorie: "Fundamentals",
    lectureRef: 2,
  },
  {
    term: "Embedding",
    definitie:
      "Dichte vectorrepresentatie van een token (karakter, woord of subwoord). Geleerd tijdens training. Lijkt op een opzoektabel (lookup table).",
    categorie: "Fundamentals",
    lectureRef: 3,
  },
  // Training
  {
    term: "Mini-batch",
    definitie:
      "Klein subset van de trainingsdata dat tegelijk verwerkt wordt. Balanceert tussen nauwkeurige gradient (full batch) en snelheid (single sample).",
    categorie: "Training",
    lectureRef: 3,
  },
  {
    term: "Learning Rate",
    definitie:
      "Hyperparameter die bepaalt hoe groot de stap is in gradient descent. Te hoog → divergentie; te laag → trage convergentie.",
    categorie: "Training",
    lectureRef: 3,
  },
  {
    term: "Batch Normalization",
    definitie:
      "Techniek die activaties normaliseert over een mini-batch (gemiddelde 0, std 1). Stabialiseert training en versnelt convergentie.",
    categorie: "Training",
    lectureRef: 4,
  },
  {
    term: "Kaiming Initialization",
    definitie:
      "Initialisatiemethode voor gewichten die rekening houdt met de grootte van de laag. Voorkomt exploderende of verdwijnende gradiënten bij opstart.",
    categorie: "Training",
    lectureRef: 4,
  },
  {
    term: "Dead Neuron",
    definitie:
      "Neuron dat door een verzadigde activatiefunctie altijd dezelfde output geeft (bijv. tanh ≈ ±1). De gradient is dan bijna nul en het neuron leert niet meer.",
    categorie: "Training",
    lectureRef: 4,
  },
  {
    term: "Gradient Clipping",
    definitie:
      "Techniek waarbij de gradient wordt afgekapt als die een drempelwaarde overschrijdt. Voorkomt exploderende gradiënten, vooral bij recurrente netwerken.",
    categorie: "Training",
    lectureRef: 5,
  },
  {
    term: "Overfitting",
    definitie:
      "Het model leert de trainingsdata te goed (inclusief ruis) en generaliseert slecht naar nieuwe data. Tegenmaatregel: regularisatie, dropout.",
    categorie: "Training",
    lectureRef: 3,
  },
  {
    term: "Weight Decay",
    definitie:
      "Regularisatietechniek waarbij een straf op grote gewichten wordt toegevoegd aan de loss. Ontmoedigt het model om te complexe oplossingen te leren.",
    categorie: "Training",
    lectureRef: 3,
  },
  // Architectures
  {
    term: "MLP (Multi-Layer Perceptron)",
    definitie:
      "Volledig verbonden neuraal netwerk met één of meer verborgen lagen. Basis-bouwsteen voor deep learning.",
    categorie: "Architectures",
    lectureRef: 3,
  },
  {
    term: "Dilated Convolution",
    definitie:
      "Convolutie waarbij de kernel-elementen met een gat (dilation) geplaatst worden. Vergroot het receptive field zonder extra parameters.",
    categorie: "Architectures",
    lectureRef: 6,
  },
  {
    term: "Receptive Field",
    definitie:
      "Het deel van de input dat een neuron direct of indirect 'ziet'. Diepere netwerken en dilated convoluties vergroten het receptive field.",
    categorie: "Architectures",
    lectureRef: 6,
  },
  {
    term: "Parameter Sharing",
    definitie:
      "Techniek waarbij dezelfde gewichten op meerdere plaatsen worden toegepast (bijv. in convoluties). Reduceert het aantal parameters drastisch.",
    categorie: "Architectures",
    lectureRef: 6,
  },
  {
    term: "WaveNet",
    definitie:
      "Audiomodelarchitectuur van DeepMind die dilated causal convoluties gebruikt. Geïnspireerd Karpathy's Makemore Part 5.",
    categorie: "Architectures",
    lectureRef: 6,
  },
  // Transformers
  {
    term: "Self-Attention",
    definitie:
      "Mechanisme waarbij elk token relaties berekent met alle andere tokens in de reeks via Query, Key en Value matrices.",
    categorie: "Transformers",
    lectureRef: 7,
  },
  {
    term: "Multi-Head Attention",
    definitie:
      "Meerdere parallelle attention-mechanismen die elk andere aspecten van de input kunnen leren. Uitkomsten worden samengevoegd.",
    categorie: "Transformers",
    lectureRef: 7,
  },
  {
    term: "Causal Masking",
    definitie:
      "Masking in de attention-matrix die voorkomt dat een token de tokens ná hem 'ziet'. Essentieel voor auto-regressieve taalmodellen.",
    categorie: "Transformers",
    lectureRef: 7,
  },
  {
    term: "Positional Encoding",
    definitie:
      "Vector die de positie van een token in de reeks codeert. Geeft de transformer informatie over de volgorde (attention zelf heeft geen positiebesef).",
    categorie: "Transformers",
    lectureRef: 7,
  },
  {
    term: "Transformer Block",
    definitie:
      "Basis-bouwsteen van een transformer: multi-head attention + feed-forward netwerk + layer normalization + residual connections.",
    categorie: "Transformers",
    lectureRef: 7,
  },
  {
    term: "Byte-Pair Encoding (BPE)",
    definitie:
      "Tokenisatie-algoritme dat iteratief de meest voorkomende tekenparen samenvoegt tot subwoorden. Gebruikt in GPT-2, GPT-3, GPT-4.",
    categorie: "Transformers",
    lectureRef: 8,
  },
  {
    term: "Vocabulary",
    definitie:
      "De volledige set tokens die een taalmodel kent. Grootte varieert: GPT-2 heeft 50.257 tokens, GPT-4 heeft ~100.000 tokens.",
    categorie: "Transformers",
    lectureRef: 8,
  },
  {
    term: "Residual Connection",
    definitie:
      "Sluiproute die de input van een laag direct optelt bij de output (x + F(x)). Vergemakkelijkt het leren van diepere netwerken.",
    categorie: "Transformers",
    lectureRef: 7,
  },
];
