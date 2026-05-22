export interface QuizVraag {
  vraag: string;
  opties: string[];
  correct: number;
  uitleg: string;
}

export interface CodeVoorbeeld {
  titel: string;
  taal: string;
  code: string;
  uitleg: string;
}

export interface Lecture {
  id: number;
  slug: string;
  titel: string;
  ondertitel: string;
  youtubeId: string;
  duur: string;
  niveau: "Beginner" | "Gemiddeld" | "Gevorderd";
  concepten: string[];
  leerdoelen: string[];
  codeVoorbeelden: CodeVoorbeeld[];
  quiz: QuizVraag[];
  notebookUrl: string;
  prereqs: number[];
  kleur: string;
}

export const lectures: Lecture[] = [
  {
    id: 1,
    slug: "micrograd",
    titel: "Micrograd — Backpropagation van scratch",
    ondertitel: "Bouw je eigen autograd-engine en begrijp neural networks van de grond af",
    youtubeId: "VMj-3S1tku0",
    duur: "2u 25m",
    niveau: "Beginner",
    concepten: [
      "Backpropagation",
      "Computational Graph",
      "Chain Rule",
      "Autograd",
      "Gradient Descent",
      "Forward Pass",
      "Backward Pass",
    ],
    leerdoelen: [
      "Begrijp hoe backpropagation werkt aan de hand van de chain rule",
      "Implementeer een minimale autograd-engine (micrograd) met Python",
      "Visualiseer computational graphs en gradient flow",
      "Train een eenvoudig neuraal netwerk met je eigen engine",
    ],
    codeVoorbeelden: [
      {
        titel: "De Value-klasse — kern van micrograd",
        taal: "python",
        code: `class Value:
    def __init__(self, data, _children=(), _op=''):
        self.data = data
        self.grad = 0.0
        self._backward = lambda: None
        self._prev = set(_children)
        self._op = _op

    def __add__(self, other):
        out = Value(self.data + other.data, (self, other), '+')
        def _backward():
            self.grad += out.grad
            other.grad += out.grad
        out._backward = _backward
        return out

    def __mul__(self, other):
        out = Value(self.data * other.data, (self, other), '*')
        def _backward():
            self.grad += other.data * out.grad
            other.grad += self.data * out.grad
        out._backward = _backward
        return out

    def backward(self):
        topo = []
        visited = set()
        def build_topo(v):
            if v not in visited:
                visited.add(v)
                for child in v._prev:
                    build_topo(child)
                topo.append(v)
        build_topo(self)
        self.grad = 1.0
        for node in reversed(topo):
            node._backward()`,
        uitleg:
          "De Value-klasse slaat zowel de waarde als de gradient op. Elke bewerking definieert zijn eigen _backward-functie via closures. backward() doorloopt de graph topologisch van rechts naar links.",
      },
      {
        titel: "Gradient berekenen en controleren",
        taal: "python",
        code: `# Bereken verlies
a = Value(2.0)
b = Value(-3.0)
c = Value(10.0)
d = a * b + c
e = Value(0.5)
L = d * e

# Backpropagation
L.backward()

print(f"a.grad = {a.grad}")  # dL/da
print(f"b.grad = {b.grad}")  # dL/db
print(f"c.grad = {c.grad}")  # dL/dc

# Numerieke check: dL/da ≈ (L(a+h) - L(a)) / h
h = 0.001
a2 = Value(2.0 + h)
d2 = a2 * b + c
L2 = d2 * e
print(f"Numeriek: {(L2.data - L.data) / h:.4f}")`,
        uitleg:
          "Je kunt altijd de juistheid van gradiënten controleren met numerieke differentiatie. Als de waarden overeenkomen, werkt je backprop correct.",
      },
    ],
    quiz: [
      {
        vraag: "Wat berekent de backward()-methode in micrograd?",
        opties: [
          "De voorspelling van het model",
          "De gradiënten van de loss t.o.v. alle parameters",
          "De topologische volgorde van de graph",
          "De optimale gewichten via least squares",
        ],
        correct: 1,
        uitleg:
          "backward() past de chain rule toe in omgekeerde topologische volgorde om dL/dw te berekenen voor elk parameter w in de computational graph.",
      },
      {
        vraag: "Wat is de chain rule in de context van backpropagation?",
        opties: [
          "Een methode om parameters te initialiseren",
          "dL/dx = dL/dy · dy/dx — gebruikt om gradiënten door de graph te sturen",
          "Een regularisatietechniek om overfitting te voorkomen",
          "De volgorde waarin operaties worden uitgevoerd",
        ],
        correct: 1,
        uitleg:
          "De chain rule staat centraal in backpropagation: de gradient van de loss t.o.v. een node is het product van de upstream gradient en de lokale afgeleide.",
      },
      {
        vraag: "Wat betekent het als self.grad = 0.0 aan het begin van training?",
        opties: [
          "Het model heeft al geconvergeerd",
          "De gradiënten zijn nog niet berekend (na forward pass, vóór backward)",
          "De leersnelheid is ingesteld op nul",
          "Er zijn geen trainbare parameters",
        ],
        correct: 1,
        uitleg:
          "Gradiënten starten op 0 en worden pas gevuld na backward(). Je moet ze ook handmatig nullen vóór elke nieuwe backward-pass (gradient accumulation anders).",
      },
      {
        vraag: "Wat is een computational graph?",
        opties: [
          "Een lijst van alle trainingssamples",
          "Een diagram van de netwerktopologie met lagen en neuronen",
          "Een gerichte acyclische graaf van bewerkingen waarmee gradiënten berekend worden",
          "Een grafiek van de loss over de trainingsiteraties",
        ],
        correct: 2,
        uitleg:
          "De computational graph registreert hoe elke waarde is berekend. Backprop doorloopt deze graph terug om gradiënten te propageren via de chain rule.",
      },
      {
        vraag: "Waarom wordt topologische sortering gebruikt in backward()?",
        opties: [
          "Om de snelste route door het netwerk te vinden",
          "Om parameters alfabetisch te rangschikken",
          "Om te garanderen dat elke node zijn gradient ontvangt vóórdat die wordt doorgestuurd",
          "Om cyclische grafen te detecteren",
        ],
        correct: 2,
        uitleg:
          "Topologische volgorde (van output naar input) zorgt dat de gradient van een node volledig is berekend voordat die naar de kinderen wordt doorgegeven.",
      },
    ],
    notebookUrl:
      "https://github.com/karpathy/nn-zero-to-hero/blob/master/lectures/micrograd/micrograd_lecture1_manual_backprop.ipynb",
    prereqs: [],
    kleur: "indigo",
  },
  {
    id: 2,
    slug: "makemore-bigrams",
    titel: "Makemore — Bigram Taalmodel",
    ondertitel: "Bouw een karakter-niveau taalmodel met tellmatrices en een neuraal netwerk",
    youtubeId: "PaCmpygFfXo",
    duur: "1u 55m",
    niveau: "Beginner",
    concepten: [
      "Language Modeling",
      "Bigram",
      "Softmax",
      "Negative Log-Likelihood",
      "One-hot Encoding",
      "Kansenverdeling",
      "Sampling",
    ],
    leerdoelen: [
      "Begrijp wat een taalmodel is en hoe het tekst genereert",
      "Bouw een bigram-model op basis van telmatrices",
      "Implementeer hetzelfde model als een neuraal netwerk met PyTorch",
      "Gebruik negative log-likelihood als loss-functie",
    ],
    codeVoorbeelden: [
      {
        titel: "Bigram-kansen berekenen met een telmatrix",
        taal: "python",
        code: `import torch

# Laad namen (elk karakter als bigram-paar)
words = open('names.txt').read().splitlines()
chars = sorted(list(set(''.join(words))))
stoi = {s: i+1 for i, s in enumerate(chars)}
stoi['.'] = 0  # begin/einde token
itos = {i: s for s, i in stoi.items()}

# Bouw de telmatrix N[i,j] = hoe vaak j na i komt
N = torch.zeros((27, 27), dtype=torch.int32)
for w in words:
    chs = ['.'] + list(w) + ['.']
    for ch1, ch2 in zip(chs, chs[1:]):
        ix1 = stoi[ch1]
        ix2 = stoi[ch2]
        N[ix1, ix2] += 1

# Normaliseer naar kansen
P = N.float()
P /= P.sum(1, keepdims=True)`,
        uitleg:
          "De telmatrix N telt hoe vaak karakter j na karakter i voorkomt. Na normalisatie bevat P[i] een kansenverdeling over het volgende karakter gegeven i.",
      },
      {
        titel: "Sampling: namen genereren",
        taal: "python",
        code: `import torch

g = torch.Generator().manual_seed(2147483647)

def generate_name(P, itos, stoi, g):
    out = []
    ix = 0  # start met '.'
    while True:
        # Sample het volgende karakter
        p = P[ix]
        ix = torch.multinomial(p, num_samples=1,
                               replacement=True, generator=g).item()
        if ix == 0:  # einde-token
            break
        out.append(itos[ix])
    return ''.join(out)

# Genereer 5 namen
for _ in range(5):
    print(generate_name(P, itos, stoi, g))`,
        uitleg:
          "torch.multinomial samples een index uit de kansenverdeling P[ix]. Dit is hoe auto-regressieve modellen tekst genereren: één token tegelijk.",
      },
    ],
    quiz: [
      {
        vraag: "Wat voorspelt een bigram-model?",
        opties: [
          "De betekenis van een woord op basis van de context",
          "Het volgende karakter op basis van precies één vorig karakter",
          "De meest waarschijnlijke zin in een corpus",
          "De lengte van het te genereren woord",
        ],
        correct: 1,
        uitleg:
          "Een bigram-model gebruikt alleen het vorige karakter als context (één stap terug). Het is de simpelste vorm van een karakter-niveau taalmodel.",
      },
      {
        vraag: "Wat doet de softmax-functie?",
        opties: [
          "Zet een vector om naar binaire waarden (0 of 1)",
          "Normaliseert logits naar een kansenverdeling (positief, som = 1)",
          "Berekent de afstand tussen twee vectoren",
          "Initialiseert gewichten met kleine willekeurige waarden",
        ],
        correct: 1,
        uitleg:
          "Softmax: exp(xi) / sum(exp(xj)). Alle outputs zijn positief en tellen op tot 1 — een geldige kansenverdeling.",
      },
      {
        vraag: "Wat meet negative log-likelihood (NLL)?",
        opties: [
          "De afstand tussen twee kansenverdelingen",
          "Hoe slecht het model de correcte tokens voorspelt (laag = goed)",
          "Het aantal parameters in het netwerk",
          "De snelheid waarmee het model convergeert",
        ],
        correct: 1,
        uitleg:
          "NLL = -log P(correcte token). Als het model hoge kans geeft aan het juiste token, is NLL laag. Minimaliseren van NLL maximaliseert de kans op de data.",
      },
      {
        vraag: "Wat is het doel van smoothing (regularisatie) bij de telmatrix?",
        opties: [
          "Het model sneller laten convergeren",
          "Nullen in de telmatrix vermijden zodat geen enkele kans exact 0 is",
          "De telmatrix kleiner maken voor efficiëntie",
          "Overfitting voorkomen door gewichten te verkleinen",
        ],
        correct: 1,
        uitleg:
          "Een kans van 0 geeft log(0) = -inf. Door 1 op te tellen bij alle tellers (Laplace smoothing) vermijden we nul-kansen en oneindig verlies.",
      },
      {
        vraag: "Hoe genereert een taalmodel tekst auto-regressief?",
        opties: [
          "Het model berekent de hele uitvoer in één stap",
          "Elk nieuw token wordt gesampeld op basis van vorige tokens, totdat een stoptoken verschijnt",
          "Het model zoekt de meest voorkomende reeks in de trainingsdata",
          "Tekst wordt gegenereerd van rechts naar links",
        ],
        correct: 1,
        uitleg:
          "Auto-regressief: het model genereert één token, voegt dat toe aan de input, en genereert het volgende — totdat een stoptoken (./<EOS>) wordt gegenereerd.",
      },
    ],
    notebookUrl:
      "https://github.com/karpathy/nn-zero-to-hero/blob/master/lectures/makemore/makemore_part1_bigrams.ipynb",
    prereqs: [1],
    kleur: "violet",
  },
  {
    id: 3,
    slug: "makemore-mlp",
    titel: "Makemore — Multi-Layer Perceptron",
    ondertitel: "Gebruik embeddings en meerdere lagen voor een krachtigere taalmodel",
    youtubeId: "TCH_1BHY58I",
    duur: "1u 15m",
    niveau: "Gemiddeld",
    concepten: [
      "Embedding",
      "MLP",
      "Tanh",
      "Mini-batch",
      "Learning Rate",
      "Overfitting",
      "Train/Val/Test Split",
    ],
    leerdoelen: [
      "Begrijp embeddings als leerbare opzoektabellen voor tokens",
      "Bouw een MLP-taalmodel met meerdere lagen context (Bengio et al. 2003)",
      "Gebruik mini-batch gradient descent voor efficiënte training",
      "Evalueer het model op train-, validatie- en testset",
    ],
    codeVoorbeelden: [
      {
        titel: "Embedding lookup en MLP forward pass",
        taal: "python",
        code: `import torch
import torch.nn.functional as F

# Hyperparameters
vocab_size = 27
embedding_dim = 10
context_size = 3  # hoeveel vorige karakters als context
hidden_size = 200

# Parameters
C = torch.randn((vocab_size, embedding_dim))  # embedding tabel
W1 = torch.randn((context_size * embedding_dim, hidden_size)) * 0.01
b1 = torch.zeros(hidden_size)
W2 = torch.randn((hidden_size, vocab_size)) * 0.01
b2 = torch.zeros(vocab_size)

# Forward pass
def forward(X):
    # X: (batch, context_size) met token-indices
    emb = C[X]                    # (batch, context_size, embed_dim)
    x = emb.view(-1, context_size * embedding_dim)  # flatten
    h = torch.tanh(x @ W1 + b1)  # (batch, hidden)
    logits = h @ W2 + b2          # (batch, vocab_size)
    return logits`,
        uitleg:
          "C[X] is een embedding lookup: rij i van C bevat de embedding voor token i. De MLP krijgt de aaneengesloten embeddings van de context als input.",
      },
      {
        titel: "Trainingsloop met mini-batches",
        taal: "python",
        code: `# Trainingsloop
for step in range(200_000):
    # Selecteer random mini-batch
    ix = torch.randint(0, Xtr.shape[0], (32,))
    Xb, Yb = Xtr[ix], Ytr[ix]

    # Forward
    logits = forward(Xb)
    loss = F.cross_entropy(logits, Yb)

    # Backward
    for p in parameters:
        p.grad = None
    loss.backward()

    # Update
    lr = 0.1 if step < 100_000 else 0.01
    for p in parameters:
        p.data -= lr * p.grad

if step % 10_000 == 0:
    print(f"step {step}: loss = {loss.item():.4f}")`,
        uitleg:
          "Mini-batch SGD: sample 32 voorbeelden, doe forward/backward, update. De leersnelheid wordt halverwege verlaagd (learning rate decay).",
      },
    ],
    quiz: [
      {
        vraag: "Wat is een embedding in de context van taalmodellen?",
        opties: [
          "Een compressiemethode voor afbeeldingen",
          "Een leerbare vectorrepresentatie van een token",
          "Een techniek om hyperparameters automatisch te kiezen",
          "Een manier om de validation loss te berekenen",
        ],
        correct: 1,
        uitleg:
          "Een embedding is een rij in de embedding-matrix C. Token i wordt weergegeven als C[i] — een dichte vector met reële getallen die geleerd worden tijdens training.",
      },
      {
        vraag: "Waarom gebruikt een MLP-taalmodel meerdere vorige tokens als context?",
        opties: [
          "Om de trainingsdata te verminderen",
          "Om een grotere context te benutten dan een bigram-model (dat slechts één token ziet)",
          "Om de embedding-dimensie te vergroten",
          "Om numerieke instabiliteit te voorkomen",
        ],
        correct: 1,
        uitleg:
          "Een bigram ziet slechts één vorig karakter. Een MLP met context_size=3 ziet 3 vorige karakters, wat veel rijkere patronen mogelijk maakt.",
      },
      {
        vraag: "Wat doet tanh als activatiefunctie?",
        opties: [
          "Maakt alle waarden positief (zoals ReLU)",
          "Comprimeert uitvoer naar het bereik (-1, 1) en introduceert niet-lineariteit",
          "Normaliseert de activaties per batch",
          "Zet de grootse activatie op 1 en de rest op 0",
        ],
        correct: 1,
        uitleg:
          "tanh(x) = (exp(x)-exp(-x))/(exp(x)+exp(-x)), uitvoer ∈ (-1,1). Niet-lineariteit is essentieel: zonder activatiefuncties is een diep netwerk gelijk aan één lineaire laag.",
      },
      {
        vraag: "Wat is het doel van een validatieset?",
        opties: [
          "Extra trainingsdata om het model sneller te laten leren",
          "Data om hyperparameters te tunen zonder de testset aan te raken",
          "Data waarop de eindprestaties worden gerapporteerd",
          "Een kopie van de trainingsdata voor dubbele controle",
        ],
        correct: 1,
        uitleg:
          "Trainingsset: leer gewichten. Validatieset: tune hyperparameters en detecteer overfitting. Testset: eenmalige eindmeting — nooit tijdens ontwikkeling gebruiken.",
      },
      {
        vraag: "Wat is een typisch teken van overfitting?",
        opties: [
          "Train loss en val loss dalen beiden sterk",
          "Train loss is veel lager dan val loss",
          "Val loss is lager dan train loss",
          "Het model genereert willekeurige tekst",
        ],
        correct: 1,
        uitleg:
          "Overfitting: het model memoriseert de trainingsdata. Train loss daalt, maar val loss stijgt of stagneert. Oplossing: minder parameters, meer data, of regularisatie.",
      },
    ],
    notebookUrl:
      "https://github.com/karpathy/nn-zero-to-hero/blob/master/lectures/makemore/makemore_part2_mlp.ipynb",
    prereqs: [1, 2],
    kleur: "blue",
  },
  {
    id: 4,
    slug: "makemore-batchnorm",
    titel: "Makemore — Activaties, Gradiënten & BatchNorm",
    ondertitel: "Begrijp wat er binnenin het netwerk gebeurt en maak training stabiel",
    youtubeId: "P6sfmUTpUmc",
    duur: "1u 55m",
    niveau: "Gemiddeld",
    concepten: [
      "Batch Normalization",
      "Kaiming Initialization",
      "Dead Neuron",
      "Gradient Flow",
      "Saturatie",
      "Activatie Statistieken",
    ],
    leerdoelen: [
      "Visualiseer activatie- en gradientdistributies per laag",
      "Herken en voorkom saturatie (dead neurons) bij tanh",
      "Implementeer batch normalization en begrijp waarom het werkt",
      "Gebruik correcte gewichtsinitialisatie (Kaiming) voor stabiele training",
    ],
    codeVoorbeelden: [
      {
        titel: "Batch Normalization implementeren",
        taal: "python",
        code: `class BatchNorm1d:
    def __init__(self, dim, eps=1e-5, momentum=0.1):
        self.eps = eps
        self.momentum = momentum
        self.training = True
        # Leerbare parameters
        self.gamma = torch.ones(dim)
        self.beta = torch.zeros(dim)
        # Running statistieken (voor inference)
        self.running_mean = torch.zeros(dim)
        self.running_var = torch.ones(dim)

    def __call__(self, x):
        if self.training:
            xmean = x.mean(0, keepdim=True)
            xvar = x.var(0, keepdim=True, unbiased=True)
        else:
            xmean = self.running_mean
            xvar = self.running_var
        # Normaliseer
        xhat = (x - xmean) / torch.sqrt(xvar + self.eps)
        self.out = self.gamma * xhat + self.beta
        # Update running statistieken
        if self.training:
            with torch.no_grad():
                self.running_mean = (1-self.momentum)*self.running_mean \
                                    + self.momentum*xmean
                self.running_var  = (1-self.momentum)*self.running_var  \
                                    + self.momentum*xvar
        return self.out`,
        uitleg:
          "BatchNorm normaliseert activaties naar gemiddelde≈0 en std≈1 over de mini-batch. Gamma en beta zijn leerbare schaal/verschuiving. Running stats worden gebruikt bij inference.",
      },
      {
        titel: "Kaiming initialisatie",
        taal: "python",
        code: `import math

# Zonder Kaiming: te grote activaties → saturatie van tanh
W1_bad = torch.randn((input_dim, hidden_dim))
# std ≈ 1 → pre-activaties zijn groot → tanh verzadigt

# Met Kaiming initialisatie voor tanh
W1_good = torch.randn((input_dim, hidden_dim)) * (5/3) / math.sqrt(input_dim)
# factor 5/3 is gain voor tanh, math.sqrt compenseert voor fan-in

# Controleer std van pre-activaties
x = torch.randn(32, input_dim)  # mini-batch
print((x @ W1_bad).std())   # veel te groot → tanh verzadigt
print((x @ W1_good).std())  # ≈ 1 → gezonde activaties`,
        uitleg:
          "Zonder Kaiming initialisatie zijn pre-activaties te groot, tanh verzadigt (output ≈ ±1) en de gradient verdwijnt. Kaiming compenseert voor fan-in.",
      },
    ],
    quiz: [
      {
        vraag: "Wat doet batch normalization?",
        opties: [
          "Verwijdert neuronen met lage activatie uit het netwerk",
          "Normaliseert activaties per mini-batch naar gemiddelde≈0, std≈1",
          "Schaalt de leersnelheid automatisch aan",
          "Vermindert het aantal parameters in de laag",
        ],
        correct: 1,
        uitleg:
          "BatchNorm berekent per feature de gemiddelde en std over de mini-batch en normaliseert. Dit maakt de training stabiler en minder gevoelig voor initialisatie.",
      },
      {
        vraag: "Wat is een 'dead neuron'?",
        opties: [
          "Een neuron dat te snel leert en daarna stopt",
          "Een neuron dat door saturatie altijd bijna dezelfde output geeft en niet meer leert",
          "Een neuron dat niet verbonden is met de uitvoerlaag",
          "Een neuron waarvan de gewichten zijn geknipt door gradient clipping",
        ],
        correct: 1,
        uitleg:
          "Saturatie: als tanh(x)≈±1, is de gradient ≈0 en het neuron leert niets meer. Dit is het 'vanishing gradient' probleem bij saturerende activaties.",
      },
      {
        vraag: "Waarom is gewichtsinitialisatie zo belangrijk?",
        opties: [
          "Omdat grotere gewichten altijd beter werken",
          "Slechte initialisatie veroorzaakt saturatie of exploderende gradiënten al vóór de eerste update",
          "Omdat PyTorch geen standaard initialisatie heeft",
          "Om de training sneller te laten lopen op GPU",
        ],
        correct: 1,
        uitleg:
          "Met willekeurige initialisatie van std=1 zijn pre-activaties bij diepe netwerken veel te groot of te klein. Kaiming/He-initialisatie houdt de variantie stabiel door de lagen heen.",
      },
      {
        vraag: "Wat zijn de leerbare parameters in BatchNorm?",
        opties: [
          "De running mean en running variance",
          "Gamma (schaal) en beta (verschuiving), één per feature",
          "De batchgrootte en de epsilon",
          "De leersnelheid en het momentum",
        ],
        correct: 1,
        uitleg:
          "Na normalisatie past BatchNorm γ·x̂+β toe. Gamma en beta zijn leerbaar: het model kan de normalisatie gedeeltelijk ongedaan maken als dat beter is.",
      },
      {
        vraag: "Waarom zijn running statistics nodig in BatchNorm?",
        opties: [
          "Voor snellere berekeningen tijdens training",
          "Voor inference: bij één sample is er geen batch om over te normaliseren",
          "Om gradiënten door de normaliseringstap te berekenen",
          "Om de grootte van de mini-batch te bepalen",
        ],
        correct: 1,
        uitleg:
          "Tijdens training gebruik je batch-statistieken. Bij inference (bijv. één sample) heb je geen batch. Running stats (exponentieel gemiddelde) geven stabiele schattingen.",
      },
    ],
    notebookUrl:
      "https://github.com/karpathy/nn-zero-to-hero/blob/master/lectures/makemore/makemore_part3_bn.ipynb",
    prereqs: [1, 2, 3],
    kleur: "cyan",
  },
  {
    id: 5,
    slug: "makemore-backprop",
    titel: "Makemore — Backprop Ninja",
    ondertitel: "Implementeer backpropagation volledig met de hand — zonder autograd",
    youtubeId: "q8SA3rM6ckI",
    duur: "1u 56m",
    niveau: "Gevorderd",
    concepten: [
      "Handmatige Backprop",
      "Gradient Clipping",
      "Numerieke Instabiliteit",
      "Log-Sum-Exp",
      "Cross-Entropy Gradient",
      "Debugging Gradiënten",
    ],
    leerdoelen: [
      "Implementeer backpropagation stap voor stap voor elke bewerking",
      "Bereken gradiënten voor BatchNorm, cross-entropy en softmax met de hand",
      "Verifieer correctheid met numerieke differentiatie",
      "Begrijp de wiskunde achter elke backward-pass",
    ],
    codeVoorbeelden: [
      {
        titel: "Handmatige gradient van cross-entropy + softmax",
        taal: "python",
        code: `# Forward pass
logits = h @ W2 + b2              # (N, C)
logit_maxes = logits.max(1, keepdim=True).values
norm_logits = logits - logit_maxes  # stabiel (log-sum-exp truc)
counts = norm_logits.exp()
counts_sum = counts.sum(1, keepdim=True)
counts_sum_inv = counts_sum**-1
probs = counts * counts_sum_inv   # softmax
logprobs = probs.log()
loss = -logprobs[range(N), Yb].mean()

# Backward pass (handmatig, gelijkwaardig aan loss.backward())
dlogprobs = torch.zeros_like(logprobs)
dlogprobs[range(N), Yb] = -1.0/N

dprobs = (1.0 / probs) * dlogprobs
dcounts_sum_inv = (counts * dprobs).sum(1, keepdim=True)
dcounts = counts_sum_inv * dprobs
dcounts_sum = -(counts_sum**-2) * dcounts_sum_inv
dcounts += counts_sum.expand_as(counts) * 0 + dcounts_sum
dnorm_logits = counts * dcounts
dlogits = dnorm_logits.clone()
dlogits -= (dnorm_logits.sum(1, keepdim=True) * norm_logits).sum()`,
        uitleg:
          "Elke regel in de forward pass heeft een corresponderende backward-berekening. Dit is wat PyTorch's autograd automatisch doet — hier doe je het expliciet.",
      },
      {
        titel: "Numerieke differentiatie als verificatie",
        taal: "python",
        code: `def cmp(s, dt, t):
    """Vergelijk analytische gradient met numerieke schatting."""
    ex = torch.all(dt == t.grad).item()
    app = torch.allclose(dt, t.grad)
    maxdiff = (dt - t.grad).abs().max().item()
    print(f'{s:15s} | exact: {str(ex):5s} | approx: {str(app):5s} | maxdiff: {maxdiff:.2e}')

# Bereken gradients handmatig en via autograd
# ...backward passes...

# Controleer
cmp('dlogits',  dlogits,  logits)
cmp('dW2',      dW2,      W2)
cmp('db2',      db2,      b2)
cmp('dh',       dh,       h)`,
        uitleg:
          "cmp vergelijkt je handmatige gradient met PyTorch's autograd. Als maxdiff < 1e-6 zijn ze praktisch gelijk. Zo debug je backpropagation.",
      },
    ],
    quiz: [
      {
        vraag: "Waarom is de log-sum-exp truc nuttig bij softmax?",
        opties: [
          "Om de berekening te versnellen op GPU",
          "Om numerieke overflow te voorkomen bij grote logits",
          "Om de gradient te verminderen",
          "Om de uitvoer te normaliseren naar [0, 1]",
        ],
        correct: 1,
        uitleg:
          "exp(large_number) overfloat naar inf in float32. Door het maximum af te trekken vóór exp (log-sum-exp truc) blijven de waarden beheersbaar. Wiskundig identiek resultaat.",
      },
      {
        vraag: "Wat is de gradient van loss = -log(p_correct) t.o.v. de logits?",
        opties: [
          "Softmax(logits) — 1 op de positie van de correcte klasse",
          "Gewoon softmax(logits) zonder correctie",
          "De negatieve identiteitsmatrix",
          "1 / softmax(logits) voor alle posities",
        ],
        correct: 0,
        uitleg:
          "d(cross_entropy)/d(logit_i) = softmax_i - 1{i==correct}. Dit is de meest elegante gradient in deep learning en de reden waarom softmax+cross-entropy zo populair is.",
      },
      {
        vraag: "Hoe verifieer je of een handmatige gradient correct is?",
        opties: [
          "Kijk of de trainingssnelheid verbetert",
          "Vergelijk met numerieke differentiatie: (f(x+h)-f(x))/h voor kleine h",
          "Controleer of de loss daalt na één stap",
          "Check of de gradient-vector genormaliseerd is",
        ],
        correct: 1,
        uitleg:
          "Numerieke differentiatie is de gouden standaard. Als analytische en numerieke gradient overeenstemmen (maxdiff < 1e-6), is de backprop correct geïmplementeerd.",
      },
      {
        vraag: "Wat is gradient accumulation?",
        opties: [
          "Het ophogen van de leersnelheid gedurende training",
          "Gradiënten optellen over meerdere backward-passes vóór een update",
          "Het bewaren van gradiënten voor latere visualisatie",
          "Gradiënten vermenigvuldigen met een schaalfactor",
        ],
        correct: 1,
        uitleg:
          "Soms is de batch te groot voor geheugen. Door p.grad niet te nullen en meerdere kleine batches te accumuleren, simuleer je een grotere effectieve batch.",
      },
      {
        vraag: "Wat is het voordeel van handmatig backprop implementeren?",
        opties: [
          "Het is sneller dan PyTorch autograd",
          "Het levert diep begrip op van hoe gradiënten door het netwerk stromen",
          "Het vermindert geheugengebruik",
          "Het maakt het model nauwkeuriger",
        ],
        correct: 1,
        uitleg:
          "Karpathy noemt dit de 'backprop ninja'. Wie dit kan, begrijpt wat er echt gebeurt — en kan trainingsproblemen veel beter diagnosticeren dan iemand die alleen autograd gebruikt.",
      },
    ],
    notebookUrl:
      "https://github.com/karpathy/nn-zero-to-hero/blob/master/lectures/makemore/makemore_part4_backprop.ipynb",
    prereqs: [1, 2, 3, 4],
    kleur: "orange",
  },
  {
    id: 6,
    slug: "makemore-wavenet",
    titel: "Makemore — WaveNet Architectuur",
    ondertitel: "Schaal naar een hiërarchisch taalmodel met dilated convoluties",
    youtubeId: "t3YJ5hKiMQ0",
    duur: "56m",
    niveau: "Gevorderd",
    concepten: [
      "WaveNet",
      "Dilated Convolution",
      "Receptive Field",
      "Parameter Sharing",
      "Hiërarchisch Model",
      "Causal Convolution",
    ],
    leerdoelen: [
      "Begrijp de WaveNet-architectuur en dilated causal convoluties",
      "Vergroot het receptive field zonder het aantal parameters te verveelvoudigen",
      "Refactor de MLP naar een modulaire hiërarchische opzet",
      "Analyseer de afweging tussen modelcapaciteit en berekeningstijd",
    ],
    codeVoorbeelden: [
      {
        titel: "Hiërarchische verwerking met FlattenConsecutive",
        taal: "python",
        code: `class FlattenConsecutive(torch.nn.Module):
    """Vouwt n opeenvolgende tijdstappen samen."""
    def __init__(self, n):
        super().__init__()
        self.n = n

    def forward(self, x):
        B, T, C = x.shape
        x = x.view(B, T // self.n, C * self.n)
        if x.shape[1] == 1:
            x = x.squeeze(1)
        return x

# Modelopbouw: WaveNet-stijl hiërarchie
model = torch.nn.Sequential(
    Embedding(vocab_size, n_embd),
    FlattenConsecutive(2),   # paren samenvoegen
    Linear(n_embd*2, n_hidden, bias=False), BatchNorm1d(n_hidden), Tanh(),
    FlattenConsecutive(2),   # paren van paren
    Linear(n_hidden*2, n_hidden, bias=False), BatchNorm1d(n_hidden), Tanh(),
    FlattenConsecutive(2),   # paren van paren van paren
    Linear(n_hidden*2, n_hidden, bias=False), BatchNorm1d(n_hidden), Tanh(),
    Linear(n_hidden, vocab_size),
)`,
        uitleg:
          "FlattenConsecutive combineert paren van tokens op elk niveau — net zoals WaveNet dat doet met dilated convoluties. Het receptive field verdubbelt per laag.",
      },
      {
        titel: "Receptive field vergelijking",
        taal: "python",
        code: `# MLP (context_size = 8, alles tegelijk):
# Receptive field: 8 tokens
# Parameters in eerste laag: 8 * n_embd * n_hidden

# WaveNet-stijl (3 lagen van FlattenConsecutive(2)):
# Receptive field: 2^3 = 8 tokens (zelfde!)
# Parameters in eerste laag: 2 * n_embd * n_hidden (4x minder!)

# Voordeel: minder parameters, maar zelfde effectief receptive field
# Parameter sharing doordat elk niveau dezelfde gewichten toepast

context_lengths = [2**i for i in range(1, 4)]
print("Receptive fields per laag:", context_lengths)  # [2, 4, 8]`,
        uitleg:
          "WaveNet heeft hetzelfde receptive field als een grote MLP maar gebruikt exponentieel minder parameters dankzij hiërarchische verwerking.",
      },
    ],
    quiz: [
      {
        vraag: "Wat is een dilated convolution?",
        opties: [
          "Een convolutie met kernelgrootte 1",
          "Een convolutie waarbij de kernel-elementen met gaten ('dilation') zijn verspreid, voor een groter receptive field",
          "Een convolutie die alleen op positieve waarden werkt",
          "Een convolutie zonder gewichten (identiteitsoperatie)",
        ],
        correct: 1,
        uitleg:
          "Dilated convoluties spreiden de kernel met tussenruimte. Dilation=2 betekent dat elk kernel-element 2 stappen uit elkaar zit. Zo groeit het receptive field exponentieel per laag.",
      },
      {
        vraag: "Wat is het receptive field van een model?",
        opties: [
          "Het aantal parameters dat het model heeft",
          "Hoeveel input-tokens een neuron direct of indirect kan zien",
          "De breedte van de verborgen laag",
          "De grootte van de mini-batch",
        ],
        correct: 1,
        uitleg:
          "Het receptive field is de regio in de input die invloed heeft op een bepaalde output-neuron. Groter receptive field = meer context = betere taalmodellering.",
      },
      {
        vraag: "Wat is het voordeel van hiërarchische verwerking t.o.v. een vlakke MLP?",
        opties: [
          "Hogere nauwkeurigheid op de testset",
          "Groter receptive field met minder parameters dankzij parameter sharing",
          "Snellere inference door minder lagen",
          "Geen batch normalization nodig",
        ],
        correct: 1,
        uitleg:
          "WaveNet-stijl: elk niveau verwerkt paren, dus het receptive field verdubbelt per laag (2^n) maar het aantal parameters groeit lineair — veel efficiënter dan een grote vlakke MLP.",
      },
      {
        vraag: "Waarom is causaliteit essentieel voor een taalmodel?",
        opties: [
          "Om het model sneller te maken",
          "Een model mag alleen vorige tokens zien, niet toekomstige — anders vals spelen",
          "Om de gradiënten stabieler te maken",
          "Causaliteit is niet nodig voor taalmodellen",
        ],
        correct: 1,
        uitleg:
          "Auto-regressief genereren vereist dat het model alleen de vorige tokens gebruikt om het volgende te voorspellen. Toekomstige tokens zien zou 'data leakage' zijn.",
      },
      {
        vraag: "Welk origineel model inspireerde Makemore Part 5?",
        opties: [
          "BERT — bidirectionele transformer van Google",
          "WaveNet — een audio-generatief model van DeepMind",
          "ResNet — residueel netwerk voor beeldherkenning",
          "LSTM — long short-term memory van Hochreiter & Schmidhuber",
        ],
        correct: 1,
        uitleg:
          "WaveNet (van den Oord et al., DeepMind, 2016) gebruikt dilated causal convoluties voor audio-generatie. Karpathy past dezelfde architectuurprincipes toe op karakter-niveau taalmodellering.",
      },
    ],
    notebookUrl:
      "https://github.com/karpathy/nn-zero-to-hero/blob/master/lectures/makemore/makemore_part5_cnn1.ipynb",
    prereqs: [1, 2, 3, 4],
    kleur: "green",
  },
  {
    id: 7,
    slug: "gpt",
    titel: "Let's Build GPT — Transformer van scratch",
    ondertitel: "Implementeer de volledige transformer-architectuur die GPT aandrijft",
    youtubeId: "kCc8FmEb1nY",
    duur: "1u 56m",
    niveau: "Gevorderd",
    concepten: [
      "Self-Attention",
      "Multi-Head Attention",
      "Causal Masking",
      "Positional Encoding",
      "Transformer Block",
      "Residual Connection",
      "Layer Normalization",
    ],
    leerdoelen: [
      "Begrijp het self-attention mechanisme met Query, Key en Value matrices",
      "Implementeer multi-head causal self-attention",
      "Bouw een complete transformer-architectuur (GPT-stijl)",
      "Train een mini-GPT op tekstdata en genereer nieuwe tekst",
    ],
    codeVoorbeelden: [
      {
        titel: "Self-attention hoofd",
        taal: "python",
        code: `class Head(torch.nn.Module):
    """Één self-attention hoofd."""
    def __init__(self, head_size):
        super().__init__()
        self.key   = torch.nn.Linear(n_embd, head_size, bias=False)
        self.query = torch.nn.Linear(n_embd, head_size, bias=False)
        self.value = torch.nn.Linear(n_embd, head_size, bias=False)
        self.register_buffer('tril',
            torch.tril(torch.ones(block_size, block_size)))

    def forward(self, x):
        B, T, C = x.shape
        k = self.key(x)    # (B, T, head_size)
        q = self.query(x)  # (B, T, head_size)

        # Attention scores met schaling
        wei = q @ k.transpose(-2, -1) * C**-0.5  # (B, T, T)
        wei = wei.masked_fill(self.tril[:T,:T] == 0, float('-inf'))
        wei = F.softmax(wei, dim=-1)  # kansen over vorige tokens

        # Gewogen som van values
        v = self.value(x)  # (B, T, head_size)
        return wei @ v      # (B, T, head_size)`,
        uitleg:
          "Query·Key^T geeft de 'relevantie' van elk token voor elk ander token. Na masking en softmax wegen we de Values. De wortel van C schaalt voor stabiele gradiënten.",
      },
      {
        titel: "Transformer Block",
        taal: "python",
        code: `class Block(torch.nn.Module):
    """Transformer block: self-attention + feed-forward."""
    def __init__(self, n_embd, n_head):
        super().__init__()
        head_size = n_embd // n_head
        self.sa = MultiHeadAttention(n_head, head_size)
        self.ffwd = FeedForward(n_embd)
        self.ln1 = torch.nn.LayerNorm(n_embd)
        self.ln2 = torch.nn.LayerNorm(n_embd)

    def forward(self, x):
        # Residual connections + layer norm (pre-norm variant)
        x = x + self.sa(self.ln1(x))    # communicatie
        x = x + self.ffwd(self.ln2(x))  # verwerking
        return x

class GPTLanguageModel(torch.nn.Module):
    def __init__(self):
        super().__init__()
        self.token_embedding = torch.nn.Embedding(vocab_size, n_embd)
        self.pos_embedding = torch.nn.Embedding(block_size, n_embd)
        self.blocks = torch.nn.Sequential(
            *[Block(n_embd, n_head=4) for _ in range(n_layer)]
        )
        self.ln_f = torch.nn.LayerNorm(n_embd)
        self.lm_head = torch.nn.Linear(n_embd, vocab_size)`,
        uitleg:
          "De transformer bestaat uit gestapelde Blocks. Elke block heeft twee sublayers: attention (communicatie) en feed-forward (verwerking), beide met residual connections.",
      },
    ],
    quiz: [
      {
        vraag: "Wat berekent self-attention?",
        opties: [
          "De afstand tussen het huidige token en alle vorige tokens",
          "Een gewogen som van Values, waarbij de gewichten de relevantie van elk token voor elk ander token meten",
          "De positie van elk token in de reeks",
          "Een lineaire transformatie van de input",
        ],
        correct: 1,
        uitleg:
          "Self-attention: Q·K^T geeft scores, softmax maakt er gewichten van, dan wei·V. Elk token kan informatie ophalen van alle relevante vorige tokens tegelijk.",
      },
      {
        vraag: "Waarom wordt de attention score geschaald met 1/√(head_size)?",
        opties: [
          "Om de learning rate te compenseren",
          "Om te voorkomen dat Q·K^T te groot wordt en softmax naar een one-hot verdeling convergeert",
          "Om de output te normaliseren naar [0, 1]",
          "Om het geheugengebruik te verminderen",
        ],
        correct: 1,
        uitleg:
          "Bij grote head_size worden de Q·K^T dot products erg groot. Softmax van grote waarden → bijna one-hot → verdwijnende gradiënten. Schalen met √head_size stabiliseert dit.",
      },
      {
        vraag: "Wat doet causal masking (het tril-masker)?",
        opties: [
          "Verwijdert tokens met lage aandachtscore",
          "Zorgt dat token i alleen tokens j≤i kan 'zien', niet de toekomstige tokens",
          "Normaliseert de attention scores per rij",
          "Verbergt de padding-tokens aan het einde",
        ],
        correct: 1,
        uitleg:
          "tril zet de bovenste driehoek van de attention-matrix op -inf (→ softmax ≈ 0). Token i kan zo alleen tokens 0..i-1 raadplegen — essentieel voor auto-regressief genereren.",
      },
      {
        vraag: "Wat is het doel van residual connections in een transformer?",
        opties: [
          "Om de activaties te normaliseren",
          "Om een 'snelweg' voor de gradient te bieden, zodat diepe netwerken beter leren",
          "Om het netwerk compacter te maken",
          "Om zijdelingse verbindingen tussen attention-hoofden mogelijk te maken",
        ],
        correct: 1,
        uitleg:
          "x = x + sublayer(x) geeft de gradient een directe route terug. Zonder residuals verdwijnt de gradient in diepe netwerken. Residuals zijn essentieel voor transformers met 12+ lagen.",
      },
      {
        vraag: "Wat is het verschil tussen GPT (decoder) en BERT (encoder)?",
        opties: [
          "GPT gebruikt RNN-lagen, BERT gebruikt convoluties",
          "GPT heeft causal masking (ziet alleen vorige tokens), BERT ziet alle tokens tegelijk",
          "BERT genereert tekst, GPT doet alleen classificatie",
          "GPT is kleiner dan BERT",
        ],
        correct: 1,
        uitleg:
          "GPT (decoder-only): causal masking → alleen vorige tokens → geschikt voor generatie. BERT (encoder): bidirectioneel → alle tokens → geschikt voor begrip/classificatie.",
      },
    ],
    notebookUrl:
      "https://github.com/karpathy/nn-zero-to-hero/blob/master/lectures/gpt/gpt_dev.ipynb",
    prereqs: [1, 2, 3, 4, 5, 6],
    kleur: "rose",
  },
  {
    id: 8,
    slug: "tokenizer",
    titel: "GPT Tokenizer — Byte-Pair Encoding",
    ondertitel: "Bouw de tokenizer die GPT-4 aandrijft, van scratch in Python",
    youtubeId: "zduSFxRajkE",
    duur: "2u 13m",
    niveau: "Gevorderd",
    concepten: [
      "Byte-Pair Encoding (BPE)",
      "Vocabulary",
      "Compressieverhouding",
      "Speciale Tokens",
      "Unicode & UTF-8",
      "Tokenisatie Artifacts",
    ],
    leerdoelen: [
      "Begrijp waarom tokenisatie nodig is en welke keuzes er worden gemaakt",
      "Implementeer het BPE-algoritme van scratch",
      "Analyseer tokenisatie-artefacten die GPT-gedrag beïnvloeden",
      "Bouw een encode()- en decode()-functie voor je eigen vocabulary",
    ],
    codeVoorbeelden: [
      {
        titel: "BPE-training: meest voorkomende paren samenvoegen",
        taal: "python",
        code: `def get_stats(ids):
    """Tel alle opeenvolgende paren in de token-reeks."""
    counts = {}
    for pair in zip(ids, ids[1:]):
        counts[pair] = counts.get(pair, 0) + 1
    return counts

def merge(ids, pair, idx):
    """Vervang alle voorkomens van 'pair' door 'idx'."""
    newids = []
    i = 0
    while i < len(ids):
        if i < len(ids)-1 and ids[i] == pair[0] and ids[i+1] == pair[1]:
            newids.append(idx)
            i += 2
        else:
            newids.append(ids[i])
            i += 1
    return newids

# Stap 1: begin met bytes (256 basistokens)
tokens = list(text.encode("utf-8"))

# Stap 2: voer 'num_merges' samenvoegingen uit
merges = {}
vocab_size = 276  # 256 bytes + 20 nieuwe tokens
for i in range(vocab_size - 256):
    stats = get_stats(tokens)
    top_pair = max(stats, key=stats.get)
    new_token_id = 256 + i
    tokens = merge(tokens, top_pair, new_token_id)
    merges[top_pair] = new_token_id`,
        uitleg:
          "BPE start met alle 256 bytes als tokens. Elke ronde wordt het meest voorkomende aangrenzende paar samengevoegd tot één nieuw token. Na n rondes is de vocabulary 256+n groot.",
      },
      {
        titel: "Encode en decode",
        taal: "python",
        code: `def encode(text):
    """Zet tekst om naar een lijst van token-IDs."""
    tokens = list(text.encode("utf-8"))
    while len(tokens) >= 2:
        stats = get_stats(tokens)
        # Zoek het paar met de laagste merge-prioriteit
        pair = min(stats, key=lambda p: merges.get(p, float("inf")))
        if pair not in merges:
            break
        idx = merges[pair]
        tokens = merge(tokens, pair, idx)
    return tokens

def decode(ids):
    """Zet token-IDs terug naar tekst."""
    vocab = {idx: bytes([idx]) for idx in range(256)}
    for (p0, p1), idx in merges.items():
        vocab[idx] = vocab[p0] + vocab[p1]
    tokens = b"".join(vocab[idx] for idx in ids)
    return tokens.decode("utf-8", errors="replace")

# Test
text = "hello world"
ids = encode(text)
print(ids)
print(decode(ids) == text)  # True`,
        uitleg:
          "encode() past de merges greedily toe in de volgorde van training. decode() reconstrueert de bytes hiërarchisch op basis van de merge-tabel.",
      },
    ],
    quiz: [
      {
        vraag: "Waarom start BPE met de 256 UTF-8 bytes als basistokens?",
        opties: [
          "Omdat er precies 256 letters in het alfabet zijn",
          "Bytes zijn de kleinste eenheid — elke tekst is decodeerbaar, ook onbekende talen",
          "Om de vocabulary zo klein mogelijk te houden",
          "Omdat GPT-2 precies 256 verborgen lagen heeft",
        ],
        correct: 1,
        uitleg:
          "Bytes (0-255) kunnen elke tekst representeren in UTF-8. Dit garandeert dat de tokenizer nooit een onbekend karakter tegenkomt — een fundamenteel voordeel over woordgebaseerde tokenisatie.",
      },
      {
        vraag: "Wat meet de compressieverhouding van een tokenizer?",
        opties: [
          "Hoe snel de tokenizer werkt op grote teksten",
          "Hoeveel bytes worden samengevoegd per token gemiddeld (bytes/token)",
          "Hoe groot de vocabulary is t.o.v. de trainingsdata",
          "Hoe accuraat de tokenizer is op zeldzame woorden",
        ],
        correct: 1,
        uitleg:
          "Compressieverhouding = len(bytes) / len(tokens). GPT-4's tokenizer comprimeerd gemiddeld ~3-4 bytes per token voor Engelse tekst. Hogere ratio = efficiëntere representatie.",
      },
      {
        vraag: "Wat is een tokenisatie-artefact dat GPT-gedrag beïnvloedt?",
        opties: [
          "Spaties worden altijd weggelaten",
          "Woorden zoals ' SolidGoldMagikarp' krijgen een eigen token en veroorzaken onverwacht gedrag",
          "Alle hoofdletters worden omgezet naar kleine letters",
          "Leestekens worden nooit als aparte tokens opgeslagen",
        ],
        correct: 1,
        uitleg:
          "Sommige tokens zoals ' SolidGoldMagikarp' zijn zeldzaam in de pretraining-data, maar zitten wel in de vocabulary. Het model heeft ze amper gezien en reageert onvoorspelbaar op ze.",
      },
      {
        vraag: "Hoe verschilt subwoord-tokenisatie (BPE) van karakter-tokenisatie?",
        opties: [
          "BPE is langzamer maar nauwkeuriger",
          "BPE groepeert veelvoorkomende tekenvolgorden tot tokens, zodat het model kortere reeksen verwerkt",
          "Karakter-tokenisatie vereist meer GPU-geheugen",
          "Er is geen verschil in praktijk",
        ],
        correct: 1,
        uitleg:
          "Karakter-tokenisatie: elke letter is een token → erg lange reeksen. BPE: 'ing', 'the', ' world' worden één token → kortere reeksen → snellere en betere modellen.",
      },
      {
        vraag: "Waarom zijn speciale tokens (zoals <|endoftext|>) nodig?",
        opties: [
          "Om lege regels te representeren",
          "Om het begin/einde van documenten te markeren zodat het model kan leren wanneer tekst ophoudt",
          "Om de tokenizer te versnellen",
          "Omdat UTF-8 niet alle leestekens kan representeren",
        ],
        correct: 1,
        uitleg:
          "<|endoftext|> vertelt het model dat een document eindigt. Zonder dit zou het model niet weten wanneer het moet stoppen met genereren of wanneer twee documenten beginnen.",
      },
    ],
    notebookUrl:
      "https://github.com/karpathy/minbpe/blob/master/minbpe.ipynb",
    prereqs: [7],
    kleur: "amber",
  },
];

export const getLectureById = (id: number) =>
  lectures.find((l) => l.id === id);

export const getLectureBySlug = (slug: string) =>
  lectures.find((l) => l.slug === slug);

export const niveauKleur: Record<string, string> = {
  Beginner: "bg-green-100 text-green-800",
  Gemiddeld: "bg-amber-100 text-amber-800",
  Gevorderd: "bg-red-100 text-red-800",
};

export const lectureKleur: Record<string, { bg: string; text: string; border: string; badge: string }> = {
  indigo: { bg: "bg-indigo-50", text: "text-indigo-700", border: "border-indigo-200", badge: "bg-indigo-600" },
  violet: { bg: "bg-violet-50", text: "text-violet-700", border: "border-violet-200", badge: "bg-violet-600" },
  blue:   { bg: "bg-blue-50",   text: "text-blue-700",   border: "border-blue-200",   badge: "bg-blue-600" },
  cyan:   { bg: "bg-cyan-50",   text: "text-cyan-700",   border: "border-cyan-200",   badge: "bg-cyan-600" },
  orange: { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-200", badge: "bg-orange-600" },
  green:  { bg: "bg-green-50",  text: "text-green-700",  border: "border-green-200",  badge: "bg-green-600" },
  rose:   { bg: "bg-rose-50",   text: "text-rose-700",   border: "border-rose-200",   badge: "bg-rose-600" },
  amber:  { bg: "bg-amber-50",  text: "text-amber-700",  border: "border-amber-200",  badge: "bg-amber-600" },
};
