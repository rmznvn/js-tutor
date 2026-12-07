const initialQuestions = ["How did you hear about us?", "How satisfied are you?", "Would you recommend us?"];
let questions = [...initialQuestions];

function insertQuestion(items, index, question) {
  const safeIndex = Math.max(0, Math.min(index, items.length));
  return items.toSpliced(safeIndex, 0, question);
}

function replaceQuestion(items, index, question) {
  if (index < 0 || index >= items.length) return items;
  return items.with(index, question);
}

function removeQuestion(items, index) {
  if (index < 0 || index >= items.length) return items;
  return items.toSpliced(index, 1);
}

function render() {
  const list = document.querySelector("#questions");
  list.replaceChildren();
  questions.forEach((question) => {
    const item = document.createElement("li");
    item.textContent = question;
    list.append(item);
  });
}

document.querySelector("#insert").addEventListener("click", () => {
  questions = insertQuestion(questions, 1, "Which feature matters most?");
  render();
});
document.querySelector("#replace").addEventListener("click", () => {
  questions = replaceQuestion(questions, 1, "Rate the onboarding experience.");
  render();
});
document.querySelector("#remove").addEventListener("click", () => {
  questions = removeQuestion(questions, 0);
  render();
});

render();
console.log("Original remains unchanged:", initialQuestions);
