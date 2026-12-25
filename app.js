(() => {
  const get = id => document.getElementById(id);

  let statements = [];
  let index = 0;
  let score = 0;

  function shuffle(items) {
    const copy = [...items];

    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
  }

  function show() {
    const item = statements[index];
    get("word").textContent = item.Word;
    get("explanation").textContent = item.Explanation;
    get("progress").textContent = `Вопрос ${index + 1} из ${statements.length}`;
    get("feedback").textContent = "";
    get("feedback").className = "";
    get("next").hidden = true;
    get("yes").disabled = false;
    get("no").disabled = false;
  }

  function answer(choice) {
    const isRight = choice === statements[index].IsCorrect;

    if (isRight) {
      score++;
    }

    const truth = statements[index].IsCorrect ? "верное" : "неверное";
    get("score").textContent = score;
    get("feedback").textContent = `${isRight ? "Правильно!" : "Ошибка."} Пояснение ${truth}.`;
    get("feedback").className = isRight ? "right" : "wrong";
    get("yes").disabled = true;
    get("no").disabled = true;
    get("next").hidden = false;
  }

  function next() {
    index++;

    if (index < statements.length) {
      show();
      return;
    }

    get("quiz").hidden = true;
    get("result").hidden = false;
    get("summary").textContent = `Правильных ответов: ${score} из ${statements.length}.`;
  }

  function start(items) {
    statements = shuffle(items);
    index = 0;
    score = 0;
    get("score").textContent = score;
    get("total").textContent = statements.length;
    get("quiz").hidden = false;
    get("result").hidden = true;
    show();
  }

  async function load() {
    try {
      const response = await fetch("Statements.json");

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      get("yes").addEventListener("click", () => answer(true));
      get("no").addEventListener("click", () => answer(false));
      get("next").addEventListener("click", next);
      get("restart").addEventListener("click", () => start(data.Statements));
      start(data.Statements);
    } catch (error) {
      get("word").textContent = "Не удалось загрузить слова";
      get("explanation").textContent = error.message;
    }
  }

  load();
})();
