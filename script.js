const accessCodes = ["19012004", "28122003", "606759", "123456", "0983115267"];
const authStorageKey = "webEnglishAuth";
const deviceStorageKey = "webEnglishDeviceId";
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
let editingIndex = null;
let quizCorrect = 0;
let quizWrong = 0;
let smartLookupTimer = null;
let smartLookupRequestId = 0;
const onlineSmartCache = JSON.parse(localStorage.getItem("onlineSmartCache") || "{}");

const smartSynonyms = {
  responsibility: ["duty", "obligation", "accountability"],
  opportunity: ["chance", "possibility", "opening"],
  experience: ["knowledge", "skill", "practice"],
  improve: ["develop", "upgrade", "enhance"],
  communicate: ["talk", "express", "connect"],
  requirement: ["need", "condition", "specification"],
  interview: ["meeting", "discussion", "screening"],
  firmware: ["embedded software", "device software"],
  sensor: ["detector", "probe", "transducer"],
  vehicle: ["car", "automobile", "transport"],
  engine: ["motor", "machine"],
  debug: ["troubleshoot", "fix", "diagnose"],
  abuse: ["misuse", "mistreatment", "harm"],
  happy: ["glad", "pleased", "cheerful"],
  beautiful: ["pretty", "lovely", "gorgeous"]
};

const smartDictionary = {
  responsibility: {
    vietnamese: "trách nhiệm",
    pronounce: "/rɪˌspɒnsəˈbɪləti/",
    example: "Responsibility is important when working in a team.",
    topic: "Interview"
  },
  opportunity: {
    vietnamese: "cơ hội",
    pronounce: "/ˌɑːpərˈtuːnəti/",
    example: "This opportunity can help me improve my English.",
    topic: "Work"
  },
  experience: {
    vietnamese: "kinh nghiệm",
    pronounce: "/ɪkˈspɪriəns/",
    example: "Experience helps me solve problems faster.",
    topic: "Interview"
  },
  improve: {
    vietnamese: "cải thiện",
    pronounce: "/ɪmˈpruːv/",
    example: "I practice every day to improve my English.",
    topic: "Daily"
  },
  communicate: {
    vietnamese: "giao tiếp",
    pronounce: "/kəˈmjuːnɪkeɪt/",
    example: "I communicate with my team in English.",
    topic: "Work"
  },
  requirement: {
    vietnamese: "yêu cầu",
    pronounce: "/rɪˈkwaɪərmənt/",
    example: "The requirement is clear and easy to understand.",
    topic: "Work"
  },
  interview: {
    vietnamese: "phỏng vấn",
    pronounce: "/ˈɪntərvjuː/",
    example: "I prepare carefully before every interview.",
    topic: "Interview"
  },
  firmware: {
    vietnamese: "phần mềm nhúng",
    pronounce: "/ˈfɜːrmwer/",
    example: "Firmware controls the hardware in an embedded system.",
    topic: "Embedded"
  },
  sensor: {
    vietnamese: "cảm biến",
    pronounce: "/ˈsensər/",
    example: "The sensor measures temperature every second.",
    topic: "Embedded"
  },
  vehicle: {
    vietnamese: "phương tiện, xe",
    pronounce: "/ˈviːəkl/",
    example: "The vehicle uses many electronic control units.",
    topic: "Automotive"
  },
  engine: {
    vietnamese: "động cơ",
    pronounce: "/ˈendʒɪn/",
    example: "The engine needs regular maintenance.",
    topic: "Automotive"
  },
  debug: {
    vietnamese: "gỡ lỗi",
    pronounce: "/ˌdiːˈbʌɡ/",
    example: "I debug the program to find the root cause.",
    topic: "Embedded"
  }
};

const tabButtons = document.querySelectorAll(".tab-button");
const panels = document.querySelectorAll(".panel");
const wordForm = document.getElementById("wordForm");
const formTitle = document.getElementById("formTitle");
const saveButton = document.getElementById("saveButton");
const cancelEditButton = document.getElementById("cancelEditButton");
const wordList = document.getElementById("wordList");
const searchInput = document.getElementById("searchInput");
const topicFilter = document.getElementById("topicFilter");

const totalWords = document.getElementById("totalWords");
const learnedWords = document.getElementById("learnedWords");
const reviewWords = document.getElementById("reviewWords");
const progressPercent = document.getElementById("progressPercent");
const progressBar = document.getElementById("progressBar");

const flashcard = document.getElementById("flashcard");
const flashEnglish = document.getElementById("flashEnglish");
const flashPronounce = document.getElementById("flashPronounce");
const flashVietnamese = document.getElementById("flashVietnamese");
const flashExample = document.getElementById("flashExample");
const cardCounter = document.getElementById("cardCounter");
const quizScore = document.getElementById("quizScore");
const smartHint = document.getElementById("smartHint");
const smartSuggestions = document.getElementById("smartSuggestions");
const loginForm = document.getElementById("loginForm");
const accessCodeInput = document.getElementById("accessCodeInput");
const loginMessage = document.getElementById("loginMessage");

function getDeviceId() {
  let deviceId = localStorage.getItem(deviceStorageKey);

  if (!deviceId) {
    const platformText = [navigator.userAgent, navigator.platform, navigator.language, screen.width, screen.height].join("|");
    deviceId = btoa(unescape(encodeURIComponent(platformText))).slice(0, 32) + "-" + Math.random().toString(36).slice(2, 10);
    localStorage.setItem(deviceStorageKey, deviceId);
  }

  return deviceId;
}

function getAuthState() {
  return JSON.parse(localStorage.getItem(authStorageKey) || "{}");
}

function saveAuthState(state) {
  localStorage.setItem(authStorageKey, JSON.stringify(state));
}

function showApp() {
  document.body.classList.remove("auth-locked");
  document.body.classList.add("auth-ready");
}

function showLoginMessage(message, type = "error") {
  loginMessage.textContent = message;
  loginMessage.className = "login-message " + type;
}

function acceptAccessCode(rawCode) {
  const code = rawCode.trim().toUpperCase();
  const deviceId = getDeviceId();
  const authState = getAuthState();

  if (!accessCodes.includes(code)) {
    showLoginMessage("M\u00e3 truy c\u1eadp kh\u00f4ng \u0111\u00fang.");
    return false;
  }

  if (authState.codeBindings?.[code] && authState.codeBindings[code] !== deviceId) {
    showLoginMessage("M\u00e3 n\u00e0y \u0111\u00e3 \u0111\u01b0\u1ee3c d\u00f9ng tr\u00ean m\u1ed9t n\u1ec1n t\u1ea3ng kh\u00e1c.");
    return false;
  }

  authState.codeBindings = authState.codeBindings || {};
  authState.codeBindings[code] = deviceId;
  authState.activeCode = code;
  authState.activeDevice = deviceId;
  authState.acceptedAt = new Date().toISOString();
  saveAuthState(authState);
  showLoginMessage("\u0110\u0103ng nh\u1eadp th\u00e0nh c\u00f4ng.", "success");
  showApp();
  return true;
}

function initAuthGate() {
  const authState = getAuthState();
  const deviceId = getDeviceId();

  if (authState.activeCode && accessCodes.includes(authState.activeCode) && authState.activeDevice === deviceId) {
    showApp();
    return;
  }

  document.body.classList.add("auth-locked");

  loginForm.addEventListener("submit", function(event) {
    event.preventDefault();
    acceptAccessCode(accessCodeInput.value);
  });
}

function normalizeOldData() {
  const brokenTextMap = {
    "trÃ¡ch nhiá»‡m": "trách nhiệm",
    "cÆ¡ há»™i": "cơ hội",
    "kinh nghiá»‡m": "kinh nghiệm",
    "cáº£i thiá»‡n": "cải thiện"
  };

  words = words.map(word => ({
    english: word.english || "",
    vietnamese: brokenTextMap[word.vietnamese] || word.vietnamese || "",
    pronounce: word.pronounce || "",
    example: word.example || "",
    topic: word.topic || "Daily",
    synonyms: splitSynonyms(word.synonyms),
    learned: Boolean(word.learned)
  }));
}

function switchTab(tabName) {
  tabButtons.forEach(button => {
    button.classList.toggle("active", button.dataset.tab === tabName);
  });

  panels.forEach(panel => {
    panel.classList.toggle("active", panel.id === tabName);
  });
}

tabButtons.forEach(button => {
  button.addEventListener("click", () => switchTab(button.dataset.tab));
});

document.getElementById("englishInput").addEventListener("input", () => {
  const english = getEnglishInputValue().toLowerCase();

  if (!english) {
    clearSmartSuggestions();
    setSmartHint("Nhập từ tiếng Anh, web sẽ gợi ý và tự điền nghĩa.");
    return;
  }

  renderSmartSuggestions(english);

  if (smartDictionary[english]) {
    applySmartSuggestion(english, true);
    clearSmartSuggestions();
    setSmartHint("Đã tự điền nghĩa, phiên âm, chủ đề, câu ví dụ và từ đồng nghĩa.", "success");
  } else {
    scheduleOnlineSmartLookup(english);
  }
});

function getEnglishInputValue() {
  return document.getElementById("englishInput").value.trim();
}

function setSmartHint(message, type = "info") {
  smartHint.textContent = message;
  smartHint.className = type;
}

function saveOnlineSmartCache() {
  localStorage.setItem("onlineSmartCache", JSON.stringify(onlineSmartCache));
}

function splitSynonyms(value) {
  if (value == null) return [];
  if (Array.isArray(value)) return value;
  return String(value)
    .split(",")
    .map(item => item.trim())
    .filter(Boolean);
}

function formatSynonyms(synonyms) {
  return splitSynonyms(synonyms).join(", ");
}

function clearSmartSuggestions() {
  smartSuggestions.innerHTML = "";
  smartSuggestions.classList.add("hidden");
}

function getSmartMatches(keyword) {
  return Object.entries(smartDictionary)
    .filter(([english, data]) => {
      return english.includes(keyword) || data.vietnamese.toLowerCase().includes(keyword);
    })
    .slice(0, 6);
}

function renderSmartSuggestions(keyword) {
  const matches = getSmartMatches(keyword);

  if (matches.length === 0) {
    clearSmartSuggestions();
    return;
  }

  smartSuggestions.innerHTML = matches.map(([english, data]) => `
    <button type="button" onclick="selectSmartSuggestion('${escapeAttribute(english)}')">
      <strong>${escapeHTML(english)}</strong>
      <span>${escapeHTML(data.vietnamese)}</span>
    </button>
  `).join("");
  smartSuggestions.classList.remove("hidden");
}

function selectSmartSuggestion(english) {
  document.getElementById("englishInput").value = english;
  applySmartSuggestion(english, false);
  clearSmartSuggestions();
  setSmartHint("Đã chọn gợi ý và tự điền thông tin cho từ này.", "success");
}

function applySmartSuggestion(english, silent = false) {
  const suggestion = smartDictionary[english];
  if (!suggestion) return false;

  document.getElementById("vietnameseInput").value = suggestion.vietnamese;
  document.getElementById("pronounceInput").value = suggestion.pronounce;
  document.getElementById("exampleInput").value = suggestion.example;
  document.getElementById("topicInput").value = suggestion.topic;
  document.getElementById("synonymsInput").value = formatSynonyms(suggestion.synonyms || smartSynonyms[english] || []);

  if (!silent) setSmartHint("Đã tự điền nghĩa, phiên âm, chủ đề, câu ví dụ và từ đồng nghĩa.", "success");
  return true;
}

async function scheduleOnlineSmartLookup(english) {
  clearTimeout(smartLookupTimer);

  if (english.length < 2) {
    setSmartHint("Nhập thêm vài ký tự để web tra nghĩa thông minh.", "info");
    return;
  }

  const requestId = ++smartLookupRequestId;
  setSmartHint("Đang tra nghĩa tự động...", "info");

  smartLookupTimer = setTimeout(async () => {
    const latestEnglish = getEnglishInputValue().toLowerCase();
    if (latestEnglish !== english || requestId !== smartLookupRequestId) return;

    const result = await lookupOnlineWord(english);
    if (latestEnglish !== english || requestId !== smartLookupRequestId) return;

    if (result) {
      applyLookupResult(english, result);
      clearSmartSuggestions();
      setSmartHint("Đã tự tra online và điền nghĩa tiếng Việt cho từ này.", "success");
    } else {
      setSmartHint("Chưa tra được từ này. Bạn có thể nhập nghĩa thủ công.", "warning");
    }
  }, 700);
}

async function lookupOnlineWord(english) {
  if (onlineSmartCache[english]) {
    return { ...onlineSmartCache[english], synonyms: smartSynonyms[english] || onlineSmartCache[english].synonyms || [] };
  }

  try {
    const [dictionaryData, vietnameseMeaning, onlineSynonyms] = await Promise.all([
      fetchDictionaryData(english),
      fetchVietnameseMeaning(english),
      fetchSynonymsData(english)
    ]);

    const result = {
      vietnamese: vietnameseMeaning || "",
      pronounce: dictionaryData.pronounce || "",
      example: dictionaryData.example || createFallbackExample(english),
      synonyms: smartSynonyms[english] || (onlineSynonyms.length > 0 ? onlineSynonyms : dictionaryData.synonyms),
      topic: guessTopic(english)
    };

    if (!result.vietnamese && !result.pronounce && result.synonyms.length === 0) return null;

    onlineSmartCache[english] = result;
    saveOnlineSmartCache();
    return result;
  } catch (error) {
    return null;
  }
}

async function fetchDictionaryData(english) {
  const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(english)}`);
  if (!response.ok) return { pronounce: "", example: "", synonyms: [] };

  const entries = await response.json();
  const entry = entries[0] || {};
  const meanings = entry.meanings || [];
  const phonetic = entry.phonetic || (entry.phonetics || []).find(item => item.text)?.text || "";
  const definitions = meanings.flatMap(meaning => meaning.definitions || []);
  const example = definitions.find(definition => definition.example)?.example || "";
  const synonyms = meanings
    .flatMap(meaning => [...(meaning.synonyms || []), ...(meaning.definitions || []).flatMap(definition => definition.synonyms || [])])
    .filter((item, index, array) => item && array.indexOf(item) === index)
    .slice(0, 5);

  return { pronounce: phonetic, example, synonyms };
}

async function fetchSynonymsData(english) {
  const response = await fetch(`https://api.datamuse.com/words?rel_syn=${encodeURIComponent(english)}&max=5`);
  if (!response.ok) return [];

  const data = await response.json();
  return data.map(item => item.word).filter(Boolean).slice(0, 5);
}
async function fetchVietnameseMeaning(english) {
  const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(english)}&langpair=en|vi`);
  if (!response.ok) return "";

  const data = await response.json();
  return data.responseData?.translatedText || "";
}

function applyLookupResult(english, result) {
  document.getElementById("vietnameseInput").value = result.vietnamese || "";
  document.getElementById("pronounceInput").value = result.pronounce || "";
  document.getElementById("exampleInput").value = result.example || createFallbackExample(english);
  document.getElementById("topicInput").value = result.topic || guessTopic(english);
  document.getElementById("synonymsInput").value = formatSynonyms(result.synonyms || []);
}

function guessTopic(english) {
  const embeddedWords = ["firmware", "sensor", "debug", "microcontroller", "hardware", "software", "memory"];
  const automotiveWords = ["vehicle", "engine", "brake", "battery", "motor", "ecu", "wheel"];
  const interviewWords = ["interview", "experience", "responsibility", "strength", "weakness", "salary"];

  if (embeddedWords.some(word => english.includes(word))) return "Embedded";
  if (automotiveWords.some(word => english.includes(word))) return "Automotive";
  if (interviewWords.some(word => english.includes(word))) return "Interview";
  return "Daily";
}

function createFallbackExample(english) {
  return `I want to learn how to use ${english} correctly in a real sentence.`;
}

async function fillSmartWord() {
  const english = getEnglishInputValue().toLowerCase();

  if (!english) {
    setSmartHint("Hãy nhập một từ tiếng Anh trước.", "warning");
    document.getElementById("englishInput").focus();
    return;
  }

  const duplicatedWord = words.find(word => word.english.toLowerCase() === english);
  if (duplicatedWord && editingIndex === null) {
    setSmartHint("Từ này đã có trong danh sách. Mình đã mở thông tin để bạn sửa nếu cần.", "warning");
    startEdit(words.indexOf(duplicatedWord));
    return;
  }

  if (applySmartSuggestion(english)) {
    clearSmartSuggestions();
    return;
  }

  const matches = getSmartMatches(english);
  if (matches.length > 0) {
    renderSmartSuggestions(english);
    setSmartHint("Mình tìm thấy vài từ gần giống. Hãy bấm vào một gợi ý.", "warning");
    return;
  }

  setSmartHint("Đang tra nghĩa tự động...", "info");
  const result = await lookupOnlineWord(english);

  if (result) {
    applyLookupResult(english, result);
    clearSmartSuggestions();
    setSmartHint("Đã tự tra online và điền nghĩa tiếng Việt cho từ này.", "success");
    return;
  }

  const exampleInput = document.getElementById("exampleInput");
  if (!exampleInput.value.trim()) {
    exampleInput.value = createFallbackExample(english);
  }

  document.getElementById("topicInput").value = guessTopic(english);
  document.getElementById("synonymsInput").value = "";
  setSmartHint("Từ này chưa tra được online. Web đã tạo câu ví dụ mẫu, bạn có thể bổ sung nghĩa thủ công.", "warning");
}
function saveData() {
  localStorage.setItem("words", JSON.stringify(words));
  updateUI();
}

function updateUI() {
  renderStats();
  renderList();
  renderFlashcard();
  updateQuizScore();
}

function renderStats() {
  const learnedCount = words.filter(word => word.learned).length;
  const reviewCount = words.length - learnedCount;
  const percent = words.length === 0 ? 0 : Math.round((learnedCount / words.length) * 100);

  totalWords.textContent = words.length;
  learnedWords.textContent = learnedCount;
  reviewWords.textContent = reviewCount;
  progressPercent.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;
}

wordForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const english = document.getElementById("englishInput").value.trim();
  const vietnamese = document.getElementById("vietnameseInput").value.trim();
  const pronounce = document.getElementById("pronounceInput").value.trim();
  const example = document.getElementById("exampleInput").value.trim();
  const synonyms = splitSynonyms(document.getElementById("synonymsInput").value);

  const duplicatedIndex = words.findIndex((word, index) => {
    return index !== editingIndex && word.english.toLowerCase() === english.toLowerCase();
  });

  if (duplicatedIndex !== -1) {
    alert("Từ này đã có trong danh sách. Bạn có thể sửa từ cũ thay vì thêm lại.");
    switchTab("list");
    return;
  }

  if (!example.toLowerCase().includes(english.toLowerCase())) {
    alert("Câu ví dụ cần có sử dụng chính từ tiếng Anh bạn đang thêm.");
    document.getElementById("exampleInput").focus();
    return;
  }

  const wordData = {
    english,
    vietnamese,
    pronounce,
    example,
    synonyms,
    topic: document.getElementById("topicInput").value,
    learned: editingIndex === null ? false : words[editingIndex].learned
  };

  if (editingIndex === null) {
    words.push(wordData);
    alert("Đã lưu từ mới!");
  } else {
    words[editingIndex] = wordData;
    alert("Đã cập nhật từ!");
  }

  cancelEdit();
  saveData();
  switchTab("list");
});

function renderList() {
  const keyword = searchInput.value.trim().toLowerCase();
  const selectedTopic = topicFilter.value;

  const filteredWords = words.filter(word => {
    const matchKeyword =
      word.english.toLowerCase().includes(keyword) ||
      word.vietnamese.toLowerCase().includes(keyword) ||
      word.topic.toLowerCase().includes(keyword);
    const matchTopic = selectedTopic === "All" || word.topic === selectedTopic;

    return matchKeyword && matchTopic;
  });

  if (filteredWords.length === 0) {
    wordList.innerHTML = "<p class='empty-text'>Chưa tìm thấy từ nào.</p>";
    return;
  }

  wordList.innerHTML = filteredWords.map(word => {
    const index = words.indexOf(word);
    const statusClass = word.learned ? "status learned" : "status review";
    const statusText = word.learned ? "Đã thuộc" : "Cần ôn";

    return `
      <article class="word-item">
        <div class="word-title-row">
          <div>
            <h3>${escapeHTML(word.english)}</h3>
            <span class="topic-tag">${escapeHTML(word.topic)}</span>
          </div>
          <span class="${statusClass}">${statusText}</span>
        </div>
        <p><b>Nghĩa:</b> ${escapeHTML(word.vietnamese)}</p>
        <p><b>Phiên âm:</b> ${escapeHTML(word.pronounce || "Chưa có")}</p>
        <p><b>Từ đồng nghĩa:</b> ${escapeHTML(formatSynonyms(word.synonyms) || "Chưa có")}</p>
        <div class="example-box"><b>Câu ví dụ:</b><br>${highlightWord(word.example || "Chưa có câu ví dụ", word.english)}</div>

        <div class="word-actions">
          <button type="button" onclick="speakWordFromIndex(${index})">Nghe</button>
          <button type="button" onclick="startEdit(${index})">Sửa</button>
          <button type="button" onclick="toggleLearned(${index})">
            ${word.learned ? "Chuyển cần ôn" : "Đánh dấu đã thuộc"}
          </button>
          <button type="button" class="delete-btn" onclick="deleteWord(${index})">Xóa</button>
        </div>
      </article>
    `;
  }).join("");
}

function escapeHTML(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttribute(text) {
  return escapeHTML(text).replaceAll("`", "&#096;");
}

function highlightWord(sentence, english) {
  const safeSentence = escapeHTML(sentence);
  const safeWord = escapeHTML(english);

  if (!safeWord) return safeSentence;

  const pattern = new RegExp(`(${safeWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  return safeSentence.replace(pattern, "<mark>$1</mark>");
}

searchInput.addEventListener("input", renderList);
topicFilter.addEventListener("change", renderList);

function startEdit(index) {
  const word = words[index];

  editingIndex = index;
  document.getElementById("englishInput").value = word.english;
  document.getElementById("vietnameseInput").value = word.vietnamese;
  document.getElementById("pronounceInput").value = word.pronounce;
  document.getElementById("exampleInput").value = word.example;
  document.getElementById("synonymsInput").value = formatSynonyms(word.synonyms);
  document.getElementById("topicInput").value = word.topic;

  formTitle.textContent = "Sửa từ vựng";
  saveButton.textContent = "Cập nhật từ";
  cancelEditButton.classList.remove("hidden");
  switchTab("add");
}

function cancelEdit() {
  editingIndex = null;
  wordForm.reset();
  formTitle.textContent = "Ô thêm từ mới";
  saveButton.textContent = "Lưu từ";
  cancelEditButton.classList.add("hidden");
  clearSmartSuggestions();
  setSmartHint("Nhập từ tiếng Anh, web sẽ gợi ý và tự điền nghĩa.");
}

function speakWordFromIndex(index) {
  speakWord(words[index].english);
}

function toggleLearned(index) {
  words[index].learned = !words[index].learned;
  saveData();
}

function deleteWord(index) {
  const confirmDelete = confirm("Bạn có chắc muốn xóa từ này không?");

  if (confirmDelete) {
    words.splice(index, 1);

    if (currentIndex >= words.length) {
      currentIndex = Math.max(words.length - 1, 0);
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
    flashPronounce.textContent = "";
    flashVietnamese.textContent = "";
    flashExample.textContent = "";
    cardCounter.textContent = "0/0";
    return;
  }

  if (currentIndex >= words.length) currentIndex = 0;

  const word = words[currentIndex];

  flashEnglish.textContent = word.english;
  flashPronounce.textContent = word.pronounce || "";
  flashVietnamese.textContent = word.vietnamese;
  flashVietnamese.classList.add("hidden");
  const synonymText = formatSynonyms(word.synonyms);
  flashExample.innerHTML = word.example
    ? `<span>Câu ví dụ:</span> ${highlightWord(word.example, word.english)}${synonymText ? `<br><span>Từ đồng nghĩa:</span> ${escapeHTML(synonymText)}` : ""}`
    : "";
  cardCounter.textContent = `${currentIndex + 1}/${words.length}`;
}

function nextCard() {
  if (words.length === 0) return;
  currentIndex = (currentIndex + 1) % words.length;
  renderFlashcard();
}

function prevCard() {
  if (words.length === 0) return;
  currentIndex = currentIndex === 0 ? words.length - 1 : currentIndex - 1;
  renderFlashcard();
}

function markLearned() {
  if (words.length === 0) return;
  words[currentIndex].learned = true;
  saveData();
  nextCard();
}

function markReview() {
  if (words.length === 0) return;
  words[currentIndex].learned = false;
  saveData();
}

function speakWord(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US";
  speech.rate = 0.85;
  window.speechSynthesis.cancel();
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

  const exampleQuestion = createExampleQuestion(randomWord);
  quizQuestion.innerHTML = exampleQuestion
    ? `Điền từ còn thiếu vào câu:<br><span>${exampleQuestion}</span>`
    : `"${escapeHTML(randomWord.vietnamese)}" trong tiếng Anh là gì?`;

  const options = [randomWord.english];

  while (options.length < 4) {
    const randomOption = words[Math.floor(Math.random() * words.length)].english;

    if (!options.includes(randomOption)) {
      options.push(randomOption);
    }
  }

  options.sort(() => Math.random() - 0.5);

  quizOptions.innerHTML = options.map(option => {
    return `<button type="button" class="quiz-option" data-answer="${escapeHTML(option)}" onclick="checkAnswer(this.dataset.answer)">${escapeHTML(option)}</button>`;
  }).join("");
}

function createExampleQuestion(word) {
  if (!word.example) return "";

  const escapedExample = escapeHTML(word.example);
  const escapedWord = escapeHTML(word.english);
  const pattern = new RegExp(escapedWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");

  if (!pattern.test(escapedExample)) return "";

  return escapedExample.replace(pattern, "<strong>____</strong>");
}

function checkAnswer(answer) {
  const quizResult = document.getElementById("quizResult");

  if (answer === currentAnswer) {
    quizCorrect++;
    quizResult.textContent = "Chính xác!";
    quizResult.style.color = "#047857";
  } else {
    quizWrong++;
    quizResult.textContent = `Sai rồi. Đáp án đúng là: ${currentAnswer}`;
    quizResult.style.color = "#dc2626";
  }

  updateQuizScore();
}

function updateQuizScore() {
  quizScore.textContent = `Đúng ${quizCorrect} / Sai ${quizWrong}`;
}

normalizeOldData();
saveData();
createQuiz();
initAuthGate();

















