export interface Exercise {
  lectureId: number;
  titel: string;
  beschrijving: string;
  notebookUrl: string;
  colabUrl: string;
  moeilijkheid: "Beginner" | "Gemiddeld" | "Gevorderd";
  geschattetijd: string;
}

const REPO_BASE =
  "https://github.com/karpathy/nn-zero-to-hero/blob/master/lectures";
const COLAB_BASE =
  "https://colab.research.google.com/github/karpathy/nn-zero-to-hero/blob/master/lectures";

export const oefeningen: Exercise[] = [
  {
    lectureId: 1,
    titel: "Micrograd implementeren",
    beschrijving:
      "Bouw je eigen autograd-engine van scratch. Implementeer de Value-klasse met forward- en backward-passes voor +, *, tanh en exp.",
    notebookUrl: `${REPO_BASE}/micrograd/micrograd_lecture1_manual_backprop.ipynb`,
    colabUrl: `${COLAB_BASE}/micrograd/micrograd_lecture1_manual_backprop.ipynb`,
    moeilijkheid: "Beginner",
    geschattetijd: "2-3 uur",
  },
  {
    lectureId: 2,
    titel: "Bigram taalmodel bouwen",
    beschrijving:
      "Bouw een karakter-niveau bigram-model. Gebruik telmatrices en later een kleine neuraal netwerk om namen te genereren.",
    notebookUrl: `${REPO_BASE}/makemore/makemore_part1_bigrams.ipynb`,
    colabUrl: `${COLAB_BASE}/makemore/makemore_part1_bigrams.ipynb`,
    moeilijkheid: "Beginner",
    geschattetijd: "2-3 uur",
  },
  {
    lectureId: 3,
    titel: "MLP taalmodel (Bengio et al.)",
    beschrijving:
      "Implementeer een multi-layer perceptron met embeddings dat meerdere voorgaande karakters als context gebruikt om het volgende te voorspellen.",
    notebookUrl: `${REPO_BASE}/makemore/makemore_part2_mlp.ipynb`,
    colabUrl: `${COLAB_BASE}/makemore/makemore_part2_mlp.ipynb`,
    moeilijkheid: "Gemiddeld",
    geschattetijd: "3-4 uur",
  },
  {
    lectureId: 4,
    titel: "Activaties, gradiënten & BatchNorm",
    beschrijving:
      "Analyseer activatie- en gradient-distributies. Implementeer batch normalization en onderzoek het effect op trainingstabiliteit.",
    notebookUrl: `${REPO_BASE}/makemore/makemore_part3_bn.ipynb`,
    colabUrl: `${COLAB_BASE}/makemore/makemore_part3_bn.ipynb`,
    moeilijkheid: "Gemiddeld",
    geschattetijd: "3-4 uur",
  },
  {
    lectureId: 5,
    titel: "Handmatige backpropagation",
    beschrijving:
      "Implementeer backpropagation volledig met de hand voor een 2-laags MLP — zonder PyTorch autograd. Verifieer met numerieke differentiatie.",
    notebookUrl: `${REPO_BASE}/makemore/makemore_part4_backprop.ipynb`,
    colabUrl: `${COLAB_BASE}/makemore/makemore_part4_backprop.ipynb`,
    moeilijkheid: "Gevorderd",
    geschattetijd: "4-6 uur",
  },
  {
    lectureId: 6,
    titel: "WaveNet-stijl taalmodel",
    beschrijving:
      "Bouw een hiërarchisch taalmodel geïnspireerd op WaveNet met dilated convoluties. Vergelijk met het MLP-model uit eerdere lectures.",
    notebookUrl: `${REPO_BASE}/makemore/makemore_part5_cnn1.ipynb`,
    colabUrl: `${COLAB_BASE}/makemore/makemore_part5_cnn1.ipynb`,
    moeilijkheid: "Gevorderd",
    geschattetijd: "3-5 uur",
  },
  {
    lectureId: 7,
    titel: "GPT van scratch bouwen",
    beschrijving:
      "Implementeer een volledige GPT-transformer met multi-head self-attention, positional encodings en feed-forward lagen. Train op kleine tekstdata.",
    notebookUrl: `${REPO_BASE}/gpt/gpt_dev.ipynb`,
    colabUrl: `${COLAB_BASE}/gpt/gpt_dev.ipynb`,
    moeilijkheid: "Gevorderd",
    geschattetijd: "4-6 uur",
  },
  {
    lectureId: 8,
    titel: "GPT Tokenizer (BPE)",
    beschrijving:
      "Implementeer een Byte-Pair Encoding tokenizer van scratch. Begrijp hoe tekst naar tokens wordt omgezet zoals in GPT-2 en GPT-4.",
    notebookUrl: `${REPO_BASE}/gpt/minbpe/`,
    colabUrl: `https://colab.research.google.com/github/karpathy/minbpe/blob/master/minbpe.ipynb`,
    moeilijkheid: "Gevorderd",
    geschattetijd: "3-5 uur",
  },
] as Exercise[];
