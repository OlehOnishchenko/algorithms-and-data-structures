class HuffmanNode {
  constructor(char, freq, left = null, right = null) {
    this.char = char;
    this.freq = freq;
    this.left = left;
    this.right = right;
  }
}

function getFrequencies(text) {
  let freqMap = {};
  for (let i = 0; i < text.length; i++) {
    let ch = text[i];
    if (freqMap[ch] === undefined) {
      freqMap[ch] = 1;
    } else {
      freqMap[ch]++;
    }
  }
  return freqMap;
}

function buildHuffmanTree(text) {
  let freqMap = getFrequencies(text);
  let nodes = [];

  for (let ch in freqMap) {
    nodes.push(new HuffmanNode(ch, freqMap[ch]));
  }

  while (nodes.length > 1) {
    for (let i = 0; i < nodes.length - 1; i++) {
      for (let j = 0; j < nodes.length - 1 - i; j++) {
        if (nodes[j].freq > nodes[j + 1].freq) {
          let temp = nodes[j];
          nodes[j] = nodes[j + 1];
          nodes[j + 1] = temp;
        }
      }
    }

    let left = nodes.shift();
    let right = nodes.shift();

    let parent = new HuffmanNode(null, left.freq + right.freq, left, right);
    nodes.push(parent);
  }

  return nodes[0];
}

function generateCodes(node, currentCode = "", codes = {}) {
  if (node === null) {
    return codes;
  }

  if (node.char !== null) {
    codes[node.char] = currentCode === "" ? "0" : currentCode;
    return codes;
  }

  generateCodes(node.left, currentCode + "0", codes);
  generateCodes(node.right, currentCode + "1", codes);

  return codes;
}

function encodeText(text, codes) {
  let encoded = "";
  for (let i = 0; i < text.length; i++) {
    encoded += codes[text[i]];
  }
  return encoded;
}

function decodeText(encodedText, root) {
  let decoded = "";
  let current = root;

  for (let i = 0; i < encodedText.length; i++) {
    if (encodedText[i] === "0") {
      current = current.left;
    } else {
      current = current.right;
    }

    if (current.char !== null) {
      decoded += current.char;
      current = root;
    }
  }

  return decoded;
}

let phrase = "абабагаламага";

let treeRoot = buildHuffmanTree(phrase);
let huffmanCodes = generateCodes(treeRoot);
let encodedPhrase = encodeText(phrase, huffmanCodes);
let decodedPhrase = decodeText(encodedPhrase, treeRoot);

console.log("Вихідна фраза:", phrase);
console.log("Довжина фрази (символів):", phrase.length);

console.log("\nТаблиця кодів Хаффмана:");
for (let ch in huffmanCodes) {
  console.log(`'${ch}' -> ${huffmanCodes[ch]}`);
}

console.log("\nЗакодований рядок:", encodedPhrase);
console.log("Декодований рядок:", decodedPhrase);

let uniqueSymbolsCount = Object.keys(huffmanCodes).length;
let bitsPerCharUniform = Math.ceil(Math.log2(uniqueSymbolsCount));
if (bitsPerCharUniform === 0) bitsPerCharUniform = 1;

let uniformTotalBits = phrase.length * bitsPerCharUniform;
let huffmanTotalBits = encodedPhrase.length;

console.log("\n=== ПОРІВНЯННЯ ОБСЯГУ ===");
console.log(`Унікальних символів у словнику: ${uniqueSymbolsCount}`);
console.log(`Рівномірний код (${bitsPerCharUniform} біт на символ): ${uniformTotalBits} біт`);
console.log(`Код Хаффмана: ${huffmanTotalBits} біт`);
console.log(`Економія: ${uniformTotalBits - huffmanTotalBits} біт`);
