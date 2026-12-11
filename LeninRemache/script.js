const topicTabs = Array.from(document.querySelectorAll(".topic-card"));
const lessonPanels = Array.from(document.querySelectorAll(".lesson-panel"));
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

function openTopic(topicId, moveFocus = false) {
  topicTabs.forEach((tab) => {
    const isSelected = tab.dataset.topic === topicId;
    tab.classList.toggle("active", isSelected);
    tab.setAttribute("aria-selected", String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
  });

  lessonPanels.forEach((panel) => {
    const isSelected = panel.id === `panel-${topicId}`;
    panel.hidden = !isSelected;
    panel.classList.toggle("active", isSelected);
    if (isSelected && moveFocus) panel.focus();
  });
}

topicTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => openTopic(tab.dataset.topic));
  tab.addEventListener("keydown", (event) => {
    let nextIndex = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % topicTabs.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + topicTabs.length) % topicTabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = topicTabs.length - 1;
    if (nextIndex !== index) {
      event.preventDefault();
      topicTabs[nextIndex].focus();
      openTopic(topicTabs[nextIndex].dataset.topic);
    }
  });
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
  mainNav.classList.toggle("open", !isExpanded);
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
  });
});

const questions = [
  {
    topic: "RESPALDO Y RESTAURACIÓN",
    type: "opción múltiple",
    text: "¿Cuál es el propósito principal de un respaldo de base de datos?",
    options: ["Aumentar el tamaño de la base de datos", "Recuperar los datos si se pierden o dañan", "Evitar que se creen nuevos registros"],
    answer: 1,
    explanation: "Correcto: una copia de seguridad permite recuperar los datos ante pérdidas, errores o incidentes."
  },
  {
    topic: "RESPALDO Y RESTAURACIÓN",
    type: "verdadero o falso",
    text: "Un respaldo incremental guarda los cambios desde el respaldo más reciente.",
    options: ["Verdadero", "Falso"],
    answer: 0,
    explanation: "Verdadero. El incremental captura cambios desde el último respaldo, sea completo o incremental."
  },
  {
    topic: "RESPALDO Y RESTAURACIÓN",
    type: "opción múltiple",
    text: "¿Qué práctica ayuda a confirmar que un respaldo realmente sirve?",
    options: ["Cambiarle el nombre cada semana", "Probar periódicamente la restauración", "Guardar la única copia junto a la base original"],
    answer: 1,
    explanation: "Probar la restauración verifica que la copia es válida y que el equipo sabe recuperarla."
  },
  {
    topic: "SEGURIDAD CMS",
    type: "opción múltiple",
    text: "¿Qué describe mejor a un CMS?",
    options: ["Un sistema para gestionar y publicar contenido web", "Un tipo de cable de red", "Una copia automática de archivos"],
    answer: 0,
    explanation: "Un CMS permite crear, organizar y publicar contenidos de un sitio web."
  },
  {
    topic: "SEGURIDAD CMS",
    type: "verdadero o falso",
    text: "Mantener el CMS y sus extensiones actualizados reduce riesgos conocidos.",
    options: ["Verdadero", "Falso"],
    answer: 0,
    explanation: "Verdadero. Las actualizaciones suelen corregir fallas de seguridad y otros errores."
  },
  {
    topic: "SEGURIDAD CMS",
    type: "opción múltiple",
    text: "¿Cuál es una buena práctica para proteger el acceso al CMS?",
    options: ["Compartir una cuenta entre todo el equipo", "Usar contraseñas únicas y activar MFA", "Dejar extensiones sin uso instaladas"],
    answer: 1,
    explanation: "Las cuentas individuales, contraseñas únicas y la autenticación multifactor refuerzan el acceso."
  },
  {
    topic: "TABLAS Y LLAVES",
    type: "opción múltiple",
    text: "¿Qué función cumple una clave primaria (Primary Key)?",
    options: ["Identificar de forma única cada fila", "Guardar el diseño visual de la tabla", "Conectar una página web con el navegador"],
    answer: 0,
    explanation: "La clave primaria distingue de forma única cada registro de una tabla."
  },
  {
    topic: "TABLAS Y LLAVES",
    type: "verdadero o falso",
    text: "Una clave foránea puede relacionar un registro con una fila de otra tabla.",
    options: ["Verdadero", "Falso"],
    answer: 0,
    explanation: "Verdadero. La clave foránea referencia una clave de otra tabla y ayuda a mantener la integridad."
  },
  {
    topic: "TABLAS Y LLAVES",
    type: "opción múltiple",
    text: "En el ejemplo Clientes–Pedidos, ¿qué significa una relación 1 a muchos?",
    options: ["Un pedido pertenece a muchos clientes", "Un cliente puede tener varios pedidos", "Las tablas no comparten información"],
    answer: 1,
    explanation: "Un cliente puede aparecer en varios pedidos; cada pedido referencia al cliente correspondiente."
  }
];

const quizContent = document.querySelector("#quiz-content");
const quizCounter = document.querySelector("#quiz-counter");
const progressFill = document.querySelector("#progress-fill");
const nextButton = document.querySelector("#quiz-next");
const quizHint = document.querySelector("#quiz-hint");
const quizResult = document.querySelector("#quiz-result");
let currentQuestion = 0;
let score = 0;
let answered = false;

function renderQuestion() {
  const question = questions[currentQuestion];
  answered = false;
  quizResult.hidden = true;
  quizContent.hidden = false;
  quizCounter.textContent = `Pregunta ${currentQuestion + 1} de ${questions.length}`;
  progressFill.style.width = `${(currentQuestion / questions.length) * 100}%`;
  quizHint.textContent = `${question.type.charAt(0).toUpperCase()}${question.type.slice(1)} · Elige una respuesta.`;
  nextButton.disabled = true;
  nextButton.innerHTML = currentQuestion === questions.length - 1
    ? 'Ver resultado <span aria-hidden="true">→</span>'
    : 'Siguiente <span aria-hidden="true">→</span>';

  const options = question.options.map((option, index) => `
    <button class="answer-option" type="button" data-answer="${index}">
      <span class="answer-marker">${String.fromCharCode(65 + index)}</span><span>${option}</span>
    </button>
  `).join("");

  quizContent.innerHTML = `
    <span class="question-topic">${question.topic} · ${question.type.toUpperCase()}</span>
    <h4 class="question-text">${question.text}</h4>
    <div class="answer-options">${options}</div>
    <p class="answer-feedback" id="answer-feedback" aria-live="polite"></p>
  `;

  quizContent.querySelectorAll(".answer-option").forEach((option) => {
    option.addEventListener("click", () => selectAnswer(Number(option.dataset.answer)));
  });
}

function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;
  const question = questions[currentQuestion];
  const options = Array.from(quizContent.querySelectorAll(".answer-option"));
  const isCorrect = selectedIndex === question.answer;
  if (isCorrect) score += 1;

  options.forEach((option, index) => {
    option.disabled = true;
    if (index === question.answer) {
      option.classList.add("correct-answer");
      option.querySelector(".answer-marker").textContent = "✓";
    } else if (index === selectedIndex) {
      option.classList.add("wrong-answer");
      option.querySelector(".answer-marker").textContent = "×";
    }
  });

  const feedback = quizContent.querySelector("#answer-feedback");
  feedback.textContent = `${isCorrect ? "¡Correcto!" : "No es correcto."} ${question.explanation}`;
  feedback.classList.add(isCorrect ? "good" : "bad");
  quizHint.textContent = isCorrect ? "¡Bien hecho!" : "Revisa la explicación y sigue aprendiendo.";
  nextButton.disabled = false;
}

function showResult() {
  quizContent.hidden = true;
  quizHint.textContent = "Evaluación completada.";
  quizCounter.textContent = "Resultado final";
  progressFill.style.width = "100%";
  nextButton.hidden = true;
  const percentage = Math.round((score / questions.length) * 100);
  let title = "¡Buen trabajo!";
  let message = "Repasa las lecciones y vuelve a intentarlo para seguir avanzando.";
  if (score === questions.length) {
    title = "¡Excelente dominio!";
    message = "Has respondido correctamente todas las preguntas. ¡Sigue así!";
  } else if (score >= 6) {
    title = "¡Vas por buen camino!";
    message = "Tienes una buena base. Repasa los puntos que te resultaron difíciles.";
  }
  quizResult.innerHTML = `
    <div class="result-score">${score}<span class="result-total"> / ${questions.length}</span></div>
    <h4 class="result-title">${title}</h4>
    <p class="result-copy">${message} Tu resultado: ${percentage}%.</p>
    <div class="result-review">
      <span class="review-correct">✓ ${score} respuestas correctas</span>
      <span class="review-wrong">↻ ${questions.length - score} por repasar</span>
    </div>
    <button class="button button-primary retry-button" id="retry-quiz" type="button">Intentar de nuevo <span aria-hidden="true">↻</span></button>
  `;
  quizResult.hidden = false;
  quizResult.querySelector("#retry-quiz").addEventListener("click", resetQuiz);
}

function resetQuiz() {
  currentQuestion = 0;
  score = 0;
  nextButton.hidden = false;
  renderQuestion();
}

nextButton.addEventListener("click", () => {
  if (!answered) return;
  if (currentQuestion === questions.length - 1) {
    showResult();
    return;
  }
  currentQuestion += 1;
  renderQuestion();
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
renderQuestion();
