let words = JSON.parse(localStorage.getItem("words")) || [
  {
    english: "responsibility",
    vietnamese: "trách nhiệm",
    pronounce: "/rɪˌspɒnsəˈbɪləti/",
    example: "He has a strong sense of responsibility.",
    topic: "Interview",
    learned: false
  },
  {
    english: "opportunity",
    vietnamese: "cơ hội",
    pronounce: "/ˌɑːpərˈtuːnəti/",
    example: "This job is a great opportunity for me.",
    topic: "Work",
    learned: false
  },
  {
    english: "experience",
    vietnamese: "kinh nghiệm",
    pronounce: "/ɪkˈspɪriəns/",
    example: "I have experience with embedded systems.",
    topic: "Interview",
    learned: false
  },
  {
    english: "improve",
    vietnamese: "cải thiện",
    pronounce: "/ɪmˈpruːv/",
    example: "I want to improve my English.",
    topic: "Daily",
    learned: false
  }
];

let currentIndex = 0;
let currentAnswer = "";

const wordForm = document.getElementById("wordForm");
const wordList = document.getElementById("wordList");
const searchInput = document.getElementById("searchInput");

const totalWords = document.getElementById("totalWords");
const learnedWords = document.getElementById("learnedWords");
const reviewWords = document.getElementById("reviewWords");

const flashcard = document.getElementById("flashcard");
const flashEnglish = document.getElementById("flashEnglish");
const flashVietnamese = document.getElementById("flashVietnamese");
const flashExample = document.getElementById("flashExample");

function saveData() {
  localStorage.setItem("words", JSON.stringify(words));
  updateUI();
}

function updateUI() {
  renderStats();
  renderList();
  renderFlashcard();
}

function renderStats() {
  const learnedCount = words.filter(word => word.learned).length;

  totalWords.textContent = words.length;
  learnedWords.textContent = learnedCount;
  reviewWords.textContent = words.length - learnedCount;
}

wordForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const newWord = {
    english: document.getElementById("englishInput").value.trim(),
    vietnamese: document.getElementById("vietnameseInput").value.trim(),
    pronounce: document.getElementById("pronounceInput").value.trim(),
    example: document.getElementById("exampleInput").value.trim(),
    topic: document.getElementById("topicInput").value,
    learned: false
  };

  words.push(newWord);
  wordForm.reset();
  saveData();

  alert("Đã lưu từ mới!");
});

function renderList() {
  const keyword = searchInput.value.toLowerCase();

  const filteredWords = words.filter(word => {
    return (
      word.english.toLowerCase().includes(keyword) ||
      word.vietnamese.toLowerCase().includes(keyword) ||
      word.topic.toLowerCase().includes(keyword)
    );
  });

  if (filteredWords.length === 0) {
    wordList.innerHTML = "<p>Không tìm thấy từ nào.</p>";
    return;
  }

  wordList.innerHTML = filteredWords.map(word => {
    const index = words.indexOf(word);

    return `
      <div class="word-item">
        <h3>${word.english}</h3>
        <p><b>Nghĩa:</b> ${word.vietnamese}</p>
        <p><b>Phiên âm:</b> ${word.pronounce || "Chưa có"}</p>
        <p><b>Ví dụ:</b> ${word.example || "Chưa có"}</p>
        <p><b>Chủ đề:</b> ${word.topic}</p>
        <p><b>Trạng thái:</b> ${word.learned ? "Đã thuộc" : "Cần ôn"}</p>

        <div class="word-actions">
          <button onclick="speakWord('${word.english}')">🔊 Nghe</button>
          <button onclick="toggleLearned(${index})">
            ${word.learned ? "Chuyển thành cần ôn" : "Đánh dấu đã thuộc"}
          </button>
          <button class="delete-btn" onclick="deleteWord(${index})">Xóa</button>
        </div>
      </div>
    `;
  }).join("");
}

searchInput.addEventListener("input", renderList);

function toggleLearned(index) {
  words[index].learned = !words[index].learned;
  saveData();
}

function deleteWord(index) {
  const confirmDelete = confirm("Bạn có chắc muốn xóa từ này không?");

  if (confirmDelete) {
    words.splice(index, 1);

    if (currentIndex >= words.length) {
      currentIndex = 0;
    }

    saveData();
  }
}

flashcard.addEventListener("click", function() {
  flashVietnamese.classList.toggle("hidden");
});

function renderFlashcard() {
  if (words.length === 0) {
    flashEnglish.textContent = "Chưa có từ";
    flashVietnamese.textContent = "";
    flashExample.textContent = "";
    return;
  }

  const word = words[currentIndex];

  flashEnglish.textContent = word.english;
  flashVietnamese.textContent = word.vietnamese;
  flashVietnamese.classList.add("hidden");
  flashExample.textContent = word.example || "";
}

function nextCard() {
  if (words.length === 0) return;

  currentIndex++;

  if (currentIndex >= words.length) {
    currentIndex = 0;
  }

  renderFlashcard();
}

function prevCard() {
  if (words.length === 0) return;

  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = words.length - 1;
  }

  renderFlashcard();
}

function markLearned() {
  if (words.length === 0) return;

  words[currentIndex].learned = true;
  saveData();
  nextCard();
}

function speakWord(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US";
  speech.rate = 0.85;
  window.speechSynthesis.speak(speech);
}

function speakCurrentWord() {
  if (words.length === 0) return;

  speakWord(words[currentIndex].english);
}

function createQuiz() {
  const quizQuestion = document.getElementById("quizQuestion");
  const quizOptions = document.getElementById("quizOptions");
  const quizResult = document.getElementById("quizResult");

  quizResult.textContent = "";

  if (words.length < 4) {
    quizQuestion.textContent = "Cần ít nhất 4 từ để tạo quiz.";
    quizOptions.innerHTML = "";
    return;
  }

  const randomWord = words[Math.floor(Math.random() * words.length)];
  currentAnswer = randomWord.english;

  quizQuestion.textContent = `"${randomWord.vietnamese}" trong tiếng Anh là gì?`;

  let options = [randomWord.english];

  while (options.length < 4) {
    const randomOption = words[Math.floor(Math.random() * words.length)].english;

    if (!options.includes(randomOption)) {
      options.push(randomOption);
    }
  }

  options.sort(() => Math.random() - 0.5);

  quizOptions.innerHTML = options.map(option => {
    return `<button class="quiz-option" onclick="checkAnswer('${option}')">${option}</button>`;
  }).join("");
}

function checkAnswer(answer) {
  const quizResult = document.getElementById("quizResult");

  if (answer === currentAnswer) {
    quizResult.textContent = "✅ Chính xác!";
    quizResult.style.color = "green";
  } else {
    quizResult.textContent = `❌ Sai rồi. Đáp án đúng là: ${currentAnswer}`;
    quizResult.style.color = "red";
  }
}

updateUI();
createQuiz();