// optional initial test function
function hello() {
  alert("Hello, world!");
}

// Bigger! button: set font size to 24pt
function makeTextBigger() {
  const text = document.getElementById("textArea");
  text.style.fontSize = "24pt";
}

// FancyShmancy: bold, blue, underlined
function makeTextFancy() {
  const text = document.getElementById("textArea");
  text.style.fontWeight = "bold";
  text.style.color = "blue";
  text.style.textDecoration = "underline";
}

// BoringBetty: back to normal
function makeTextBoring() {
  const text = document.getElementById("textArea");
  text.style.fontWeight = "normal";
  text.style.color = "black";
  text.style.textDecoration = "none";
}

// Moo button: uppercase + add "-Moo" to last word of each sentence
function moo() {
  const textArea = document.getElementById("textArea");
  let text = textArea.value.toUpperCase();

  let sentences = text.split(".");
  for (let i = 0; i < sentences.length; i++) {
    let s = sentences[i].trim();
    if (s.length === 0) continue;

    let words = s.split(" ");
    words[words.length - 1] = words[words.length - 1] + "-Moo";
    sentences[i] = words.join(" ");
  }

  textArea.value = sentences.join(". ");
}