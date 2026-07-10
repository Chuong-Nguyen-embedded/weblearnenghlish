const accessCodes = ["19012004", "28122003", "606759", "18052006", "0983115267"];
const authStorageKey = "webEnglishAuth";
const deviceStorageKey = "webEnglishDeviceId";
const sharedWordsStorageKey = "words";
const accountDataStorageKey = "webEnglishAccountData";
const firebaseConfig = {
  apiKey: "AIzaSyADAfV_j-1uR0CoZB--DVZH1fsN0GwcU6E",
  authDomain: "weblearnenglish-d37b5.firebaseapp.com",
  projectId: "weblearnenglish-d37b5",
  storageBucket: "weblearnenglish-d37b5.firebasestorage.app",
  messagingSenderId: "244521817510",
  appId: "1:244521817510:web:30da5dc2a31d8fe2572b67",
  measurementId: "G-B79HB3HW9S"
};
const starterWords = [
  {
    id: "starter-responsibility",
    english: "responsibility",
    vietnamese: "trách nhiệm",
    pronounce: "/rɪˌspɒnsəˈbɪləti/",
    example: "He has a strong sense of responsibility.",
    topic: "Interview"
  },
  {
    id: "starter-opportunity",
    english: "opportunity",
    vietnamese: "cơ hội",
    pronounce: "/ˌɑːpərˈtuːnəti/",
    example: "This job is a great opportunity for me.",
    topic: "Work"
  },
  {
    id: "starter-experience",
    english: "experience",
    vietnamese: "kinh nghiệm",
    pronounce: "/ɪkˈspɪriəns/",
    example: "I have experience with embedded systems.",
    topic: "Interview"
  },
  {
    id: "starter-improve",
    english: "improve",
    vietnamese: "cải thiện",
    pronounce: "/ɪmˈpruːv/",
    example: "I want to improve my English.",
    topic: "Daily"
  }
];
const curatedLearningWords = [
  { id: "toeic-embedded-firmware", english: "firmware", vietnamese: "phần mềm nhúng, chương trình điều khiển phần cứng", pronounce: "/ˈfɜːrmwer/", example: "The engineer updated the firmware before testing the device.", exampleVietnamese: "Kỹ sư đã cập nhật firmware trước khi kiểm thử thiết bị.", partOfSpeech: "noun", wordFamily: { noun: "firmware" }, synonyms: ["embedded software", "device software"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-microcontroller", english: "microcontroller", vietnamese: "vi điều khiển", pronounce: "/ˌmaɪkroʊkənˈtroʊlər/", example: "The microcontroller reads data from several sensors.", exampleVietnamese: "Vi điều khiển đọc dữ liệu từ nhiều cảm biến.", partOfSpeech: "noun", wordFamily: { noun: "microcontroller" }, synonyms: ["MCU", "controller"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-sensor", english: "sensor", vietnamese: "cảm biến", pronounce: "/ˈsensər/", example: "The sensor detects changes in temperature.", exampleVietnamese: "Cảm biến phát hiện sự thay đổi về nhiệt độ.", partOfSpeech: "noun", wordFamily: { noun: "sensor" }, synonyms: ["detector", "probe"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-actuator", english: "actuator", vietnamese: "bộ chấp hành, cơ cấu chấp hành", pronounce: "/ˈæktʃueɪtər/", example: "The actuator moves the valve when it receives a signal.", exampleVietnamese: "Bộ chấp hành di chuyển van khi nhận được tín hiệu.", partOfSpeech: "noun", wordFamily: { noun: "actuator", verb: "actuate" }, synonyms: ["mechanism", "driver"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-interface", english: "interface", vietnamese: "giao diện, chuẩn giao tiếp, kết nối giữa hai hệ thống", pronounce: "/ˈɪntərfeɪs/", example: "This interface allows the board to communicate with the display.", exampleVietnamese: "Giao diện này cho phép bo mạch giao tiếp với màn hình.", partOfSpeech: "noun", wordFamily: { noun: "interface" }, synonyms: ["connection", "link"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-protocol", english: "protocol", vietnamese: "giao thức, quy tắc truyền thông", pronounce: "/ˈproʊtəkɔːl/", example: "The device uses a simple protocol to send data.", exampleVietnamese: "Thiết bị sử dụng một giao thức đơn giản để gửi dữ liệu.", partOfSpeech: "noun", wordFamily: { noun: "protocol" }, synonyms: ["standard", "procedure"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-transmit", english: "transmit", vietnamese: "truyền, gửi tín hiệu hoặc dữ liệu", pronounce: "/trænzˈmɪt/", example: "The module can transmit data over a wireless network.", exampleVietnamese: "Mô-đun có thể truyền dữ liệu qua mạng không dây.", partOfSpeech: "verb", wordFamily: { noun: "transmission", verb: "transmit" }, synonyms: ["send", "transfer"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-receive", english: "receive", vietnamese: "nhận, tiếp nhận", pronounce: "/rɪˈsiːv/", example: "The controller receives commands from the main system.", exampleVietnamese: "Bộ điều khiển nhận lệnh từ hệ thống chính.", partOfSpeech: "verb", wordFamily: { noun: "receiver", verb: "receive" }, synonyms: ["accept", "obtain"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-signal", english: "signal", vietnamese: "tín hiệu", pronounce: "/ˈsɪɡnəl/", example: "A weak signal can cause incorrect measurements.", exampleVietnamese: "Tín hiệu yếu có thể gây ra phép đo không chính xác.", partOfSpeech: "noun", wordFamily: { noun: "signal" }, synonyms: ["indication", "message"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-circuit", english: "circuit", vietnamese: "mạch điện", pronounce: "/ˈsɜːrkɪt/", example: "The circuit must be protected from excessive current.", exampleVietnamese: "Mạch điện phải được bảo vệ khỏi dòng điện quá mức.", partOfSpeech: "noun", wordFamily: { noun: "circuit" }, synonyms: ["electrical path", "loop"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-component", english: "component", vietnamese: "linh kiện, thành phần", pronounce: "/kəmˈpoʊnənt/", example: "Each component on the board has a specific function.", exampleVietnamese: "Mỗi linh kiện trên bo mạch có một chức năng cụ thể.", partOfSpeech: "noun", wordFamily: { noun: "component" }, synonyms: ["part", "element"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-power-supply", english: "power supply", vietnamese: "nguồn điện, bộ cấp nguồn", pronounce: "/ˈpaʊər səˌplaɪ/", example: "The power supply must provide stable voltage to the board.", exampleVietnamese: "Bộ cấp nguồn phải cung cấp điện áp ổn định cho bo mạch.", partOfSpeech: "noun", wordFamily: { noun: "power supply" }, synonyms: ["power source", "supply unit"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-voltage", english: "voltage", vietnamese: "điện áp", pronounce: "/ˈvoʊltɪdʒ/", example: "The voltage should remain within the safe operating range.", exampleVietnamese: "Điện áp nên duy trì trong dải hoạt động an toàn.", partOfSpeech: "noun", wordFamily: { noun: "voltage" }, synonyms: ["electric potential"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-current", english: "current", vietnamese: "dòng điện; hiện tại", pronounce: "/ˈkɜːrənt/", example: "The motor draws more current when it starts.", exampleVietnamese: "Động cơ tiêu thụ dòng điện lớn hơn khi khởi động.", partOfSpeech: "noun", wordFamily: { noun: "current", adjective: "current" }, synonyms: ["electric current"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-calibrate", english: "calibrate", vietnamese: "hiệu chuẩn, căn chỉnh để đo chính xác", pronounce: "/ˈkælɪbreɪt/", example: "We need to calibrate the sensor before production.", exampleVietnamese: "Chúng ta cần hiệu chuẩn cảm biến trước khi sản xuất.", partOfSpeech: "verb", wordFamily: { noun: "calibration", verb: "calibrate" }, synonyms: ["adjust", "tune"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-configure", english: "configure", vietnamese: "cấu hình, thiết lập thông số", pronounce: "/kənˈfɪɡjər/", example: "The technician will configure the device for the customer.", exampleVietnamese: "Kỹ thuật viên sẽ cấu hình thiết bị cho khách hàng.", partOfSpeech: "verb", wordFamily: { noun: "configuration", verb: "configure" }, synonyms: ["set up", "arrange"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-diagnose", english: "diagnose", vietnamese: "chẩn đoán, xác định nguyên nhân lỗi", pronounce: "/ˌdaɪəɡˈnoʊz/", example: "The team used the log file to diagnose the communication issue.", exampleVietnamese: "Nhóm đã dùng file log để chẩn đoán vấn đề giao tiếp.", partOfSpeech: "verb", wordFamily: { noun: "diagnosis", verb: "diagnose" }, synonyms: ["identify", "analyze"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-debug", english: "debug", vietnamese: "gỡ lỗi, tìm và sửa lỗi chương trình", pronounce: "/ˌdiːˈbʌɡ/", example: "I debug the firmware by checking each module step by step.", exampleVietnamese: "Tôi gỡ lỗi firmware bằng cách kiểm tra từng mô-đun theo từng bước.", partOfSpeech: "verb", wordFamily: { noun: "debugging", verb: "debug" }, synonyms: ["troubleshoot", "fix"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-troubleshoot", english: "troubleshoot", vietnamese: "xử lý sự cố, tìm nguyên nhân và sửa lỗi", pronounce: "/ˈtrʌbəlʃuːt/", example: "The engineer will troubleshoot the device after the test fails.", exampleVietnamese: "Kỹ sư sẽ xử lý sự cố thiết bị sau khi bài kiểm thử thất bại.", partOfSpeech: "verb", wordFamily: { noun: "troubleshooting", verb: "troubleshoot" }, synonyms: ["diagnose", "repair"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-implement", english: "implement", vietnamese: "triển khai, thực hiện, cài đặt một giải pháp", pronounce: "/ˈɪmplɪment/", example: "We will implement the new control algorithm next week.", exampleVietnamese: "Chúng tôi sẽ triển khai thuật toán điều khiển mới vào tuần sau.", partOfSpeech: "verb", wordFamily: { noun: "implementation", verb: "implement" }, synonyms: ["carry out", "apply"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-verify", english: "verify", vietnamese: "xác minh, kiểm chứng", pronounce: "/ˈverɪfaɪ/", example: "Please verify the result before sending the report.", exampleVietnamese: "Vui lòng xác minh kết quả trước khi gửi báo cáo.", partOfSpeech: "verb", wordFamily: { noun: "verification", verb: "verify" }, synonyms: ["confirm", "check"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-validate", english: "validate", vietnamese: "xác nhận tính hợp lệ, kiểm tra xem có đáp ứng yêu cầu không", pronounce: "/ˈvælɪdeɪt/", example: "The team must validate the design under real operating conditions.", exampleVietnamese: "Nhóm phải xác nhận thiết kế trong điều kiện vận hành thực tế.", partOfSpeech: "verb", wordFamily: { noun: "validation", verb: "validate" }, synonyms: ["confirm", "approve"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-reliable", english: "reliable", vietnamese: "đáng tin cậy, hoạt động ổn định", pronounce: "/rɪˈlaɪəbəl/", example: "A reliable system can operate for a long time without failure.", exampleVietnamese: "Một hệ thống đáng tin cậy có thể hoạt động lâu dài mà không gặp lỗi.", partOfSpeech: "adjective", wordFamily: { noun: "reliability", adjective: "reliable", adverb: "reliably" }, synonyms: ["dependable", "stable"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-efficient", english: "efficient", vietnamese: "hiệu quả, tiết kiệm tài nguyên", pronounce: "/ɪˈfɪʃənt/", example: "The new code is more efficient and uses less memory.", exampleVietnamese: "Đoạn mã mới hiệu quả hơn và dùng ít bộ nhớ hơn.", partOfSpeech: "adjective", wordFamily: { noun: "efficiency", adjective: "efficient", adverb: "efficiently" }, synonyms: ["effective", "optimized"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-constraint", english: "constraint", vietnamese: "ràng buộc, giới hạn", pronounce: "/kənˈstreɪnt/", example: "Memory size is an important constraint in embedded systems.", exampleVietnamese: "Dung lượng bộ nhớ là một ràng buộc quan trọng trong hệ thống nhúng.", partOfSpeech: "noun", wordFamily: { noun: "constraint", verb: "constrain" }, synonyms: ["limit", "restriction"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-requirement", english: "requirement", vietnamese: "yêu cầu, điều kiện cần đáp ứng", pronounce: "/rɪˈkwaɪərmənt/", example: "The software must meet every safety requirement.", exampleVietnamese: "Phần mềm phải đáp ứng mọi yêu cầu an toàn.", partOfSpeech: "noun", wordFamily: { noun: "requirement", verb: "require" }, synonyms: ["need", "condition"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-compliance", english: "compliance", vietnamese: "sự tuân thủ, việc đáp ứng quy định hoặc tiêu chuẩn", pronounce: "/kəmˈplaɪəns/", example: "The product must be tested for compliance with safety standards.", exampleVietnamese: "Sản phẩm phải được kiểm tra để đảm bảo tuân thủ các tiêu chuẩn an toàn.", partOfSpeech: "noun", wordFamily: { noun: "compliance", verb: "comply", adjective: "compliant" }, synonyms: ["conformity", "obedience"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-maintain", english: "maintain", vietnamese: "duy trì, bảo trì", pronounce: "/meɪnˈteɪn/", example: "The company maintains the system after installation.", exampleVietnamese: "Công ty bảo trì hệ thống sau khi lắp đặt.", partOfSpeech: "verb", wordFamily: { noun: "maintenance", verb: "maintain" }, synonyms: ["preserve", "service"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-upgrade", english: "upgrade", vietnamese: "nâng cấp", pronounce: "/ˌʌpˈɡreɪd/", example: "We need to upgrade the controller to support the new feature.", exampleVietnamese: "Chúng ta cần nâng cấp bộ điều khiển để hỗ trợ tính năng mới.", partOfSpeech: "verb", wordFamily: { noun: "upgrade", verb: "upgrade" }, synonyms: ["improve", "update"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-documentation", english: "documentation", vietnamese: "tài liệu kỹ thuật, bộ tài liệu mô tả hệ thống", pronounce: "/ˌdɑːkjumenˈteɪʃən/", example: "Clear documentation helps new engineers understand the system.", exampleVietnamese: "Tài liệu rõ ràng giúp kỹ sư mới hiểu hệ thống.", partOfSpeech: "noun", wordFamily: { noun: "documentation", verb: "document" }, synonyms: ["manual", "records"], topic: "TOEIC - Embedded" },
  { id: "toeic-embedded-specification", english: "specification", vietnamese: "thông số kỹ thuật, bản mô tả yêu cầu chi tiết", pronounce: "/ˌspesɪfɪˈkeɪʃən/", example: "The specification describes how the device should operate.", exampleVietnamese: "Bản thông số kỹ thuật mô tả thiết bị nên hoạt động như thế nào.", partOfSpeech: "noun", wordFamily: { noun: "specification", verb: "specify", adjective: "specific" }, synonyms: ["requirement", "description"], topic: "TOEIC - Embedded" }
];
let words = JSON.parse(localStorage.getItem(sharedWordsStorageKey)) || starterWords;
let activeAccessCode = "";
let accountProgress = createEmptyProgress();
let currentIndex = 0;
let currentAnswer = "";
let currentQuizMode = "english";
let editingIndex = null;
let quizCorrect = 0;
let quizWrong = 0;
let smartLookupTimer = null;
let smartLookupRequestId = 0;
const onlineSmartCache = JSON.parse(localStorage.getItem("onlineSmartCache") || "{}");
const smartLookupVersion = "free-lookup-v19-ipa";
const vietnameseMeaningOverrides = {
  ability: "khả năng, năng lực",
  achieve: "đạt được, hoàn thành",
  adapt: "thích nghi, điều chỉnh cho phù hợp",
  allocate: "phân bổ, cấp phát, dành ra",
  advantage: "lợi thế, ưu điểm",
  analyze: "phân tích",
  approach: "cách tiếp cận, phương pháp",
  available: "có sẵn, sẵn dùng",
  challenge: "thử thách, khó khăn",
  collaborate: "hợp tác, cộng tác",
  comfortable: "thoải mái, tự tin",
  communicate: "giao tiếp, truyền đạt",
  confident: "tự tin",
  consider: "cân nhắc, xem xét",
  consistent: "nhất quán, đều đặn",
  contribute: "đóng góp",
  creative: "sáng tạo",
  deadline: "hạn chót",
  decision: "quyết định",
  develop: "phát triển",
  dynamic: "mối tương tác, thế tương tác; năng động, linh hoạt",
  efficient: "hiệu quả, tiết kiệm thời gian/công sức",
  effort: "nỗ lực",
  essential: "thiết yếu, rất cần thiết",
  explain: "giải thích",
  familiar: "quen thuộc",
  flexible: "linh hoạt",
  goal: "mục tiêu",
  improve: "cải thiện",
  important: "quan trọng",
  issue: "vấn đề",
  maintain: "duy trì, bảo trì",
  manage: "quản lý, xử lý",
  opportunity: "cơ hội",
  perform: "thực hiện, trình diễn",
  prepare: "chuẩn bị",
  priority: "mức ưu tiên, điều quan trọng nhất",
  problem: "vấn đề",
  process: "quy trình, quá trình",
  reliable: "đáng tin cậy",
  requirement: "yêu cầu",
  responsibility: "trách nhiệm",
  solution: "giải pháp",
  support: "hỗ trợ",
  teamwork: "làm việc nhóm",
  understand: "hiểu",
  vehicle: "phương tiện, xe",
  firmware: "phần mềm nhúng",
  sensor: "cảm biến",
  debug: "gỡ lỗi, tìm và sửa lỗi"
};
const communityMeaningOverrides = {
  accurate: "chính xác",
  activity: "hoạt động",
  actually: "thật ra, thực sự",
  additional: "bổ sung, thêm vào",
  adjust: "điều chỉnh",
  affect: "ảnh hưởng đến",
  allow: "cho phép",
  apply: "áp dụng, ứng tuyển",
  arrange: "sắp xếp",
  assume: "giả định, cho rằng",
  attempt: "nỗ lực, cố gắng",
  avoid: "tránh",
  balance: "sự cân bằng; cân bằng",
  behavior: "hành vi, cách cư xử",
  benefit: "lợi ích; có lợi cho",
  capability: "khả năng, năng lực",
  cause: "nguyên nhân; gây ra",
  clarify: "làm rõ, giải thích rõ",
  compare: "so sánh",
  complete: "hoàn thành; đầy đủ",
  complex: "phức tạp",
  concept: "khái niệm",
  confirm: "xác nhận",
  connect: "kết nối",
  context: "ngữ cảnh, bối cảnh",
  create: "tạo ra, sáng tạo",
  data: "dữ liệu",
  define: "định nghĩa, xác định rõ",
  deliver: "giao, cung cấp, hoàn thành",
  depend: "phụ thuộc",
  describe: "mô tả",
  design: "thiết kế",
  detect: "phát hiện",
  device: "thiết bị",
  difference: "sự khác biệt",
  difficult: "khó khăn",
  discuss: "thảo luận",
  effect: "tác động, ảnh hưởng, kết quả",
  enable: "cho phép, kích hoạt",
  environment: "môi trường",
  error: "lỗi",
  evaluate: "đánh giá",
  event: "sự kiện",
  evidence: "bằng chứng",
  expect: "mong đợi, kỳ vọng",
  feature: "tính năng, đặc điểm",
  focus: "tập trung; trọng tâm",
  function: "chức năng, hàm",
  generate: "tạo ra, sinh ra",
  identify: "xác định, nhận diện",
  impact: "tác động, ảnh hưởng",
  include: "bao gồm",
  increase: "tăng lên, làm tăng",
  indicate: "chỉ ra, cho thấy",
  input: "đầu vào, dữ liệu nhập",
  interact: "tương tác",
  knowledge: "kiến thức",
  limit: "giới hạn; hạn chế",
  method: "phương pháp",
  occur: "xảy ra",
  option: "lựa chọn",
  output: "đầu ra, kết quả xuất",
  participate: "tham gia",
  particular: "cụ thể, riêng biệt",
  pattern: "mẫu, quy luật",
  prevent: "ngăn chặn, phòng tránh",
  provide: "cung cấp",
  purpose: "mục đích",
  quality: "chất lượng",
  reduce: "giảm, làm giảm",
  relate: "liên quan đến",
  request: "yêu cầu, đề nghị",
  require: "yêu cầu, cần",
  resource: "tài nguyên, nguồn lực",
  result: "kết quả",
  review: "ôn lại, xem xét, đánh giá",
  select: "chọn, lựa chọn",
  similar: "tương tự, giống nhau",
  specific: "cụ thể, rõ ràng",
  structure: "cấu trúc",
  suggest: "gợi ý, đề xuất",
  task: "nhiệm vụ, công việc",
  technique: "kỹ thuật, phương pháp",
  tend: "có xu hướng",
  translate: "dịch",
  value: "giá trị",
  verify: "xác minh, kiểm chứng",
  version: "phiên bản"
};
Object.assign(vietnameseMeaningOverrides, communityMeaningOverrides);

const meaningPatterns = [
  { pattern: /to give .* officially|for a particular purpose|to set apart/i, meaning: "phân bổ, cấp phát, dành ra cho một mục đích cụ thể" },
  { pattern: /to make .* better|become better|to improve/i, meaning: "cải thiện, làm cho tốt hơn" },
  { pattern: /to make .* clear|to explain/i, meaning: "giải thích, làm rõ" },
  { pattern: /to find or discover|to notice/i, meaning: "phát hiện, nhận ra" },
  { pattern: /to decide|to make a decision/i, meaning: "quyết định, xác định" },
  { pattern: /to keep .* in good condition|continue to have|continue to do/i, meaning: "duy trì, giữ cho tiếp tục hoặc ở trạng thái tốt" },
  { pattern: /to give .* support|to help/i, meaning: "hỗ trợ, giúp đỡ" },
  { pattern: /to control or organize|to be responsible for/i, meaning: "quản lý, tổ chức, xử lý" },
  { pattern: /to make or produce|to create/i, meaning: "tạo ra, sản xuất, hình thành" },
  { pattern: /to use .* for a particular purpose|to put .* into action/i, meaning: "áp dụng, sử dụng cho mục đích cụ thể" },
  { pattern: /a way of doing|method/i, meaning: "cách làm, phương pháp" },
  { pattern: /a reason for doing|the reason why/i, meaning: "mục đích, lý do làm điều gì" },
  { pattern: /an effect or influence/i, meaning: "tác động, ảnh hưởng" },
  { pattern: /something that happens|an occasion/i, meaning: "sự kiện, việc xảy ra" },
  { pattern: /the ability to do/i, meaning: "khả năng làm điều gì" },
  { pattern: /a problem or difficulty/i, meaning: "vấn đề, khó khăn" },
  { pattern: /a person or thing that/i, meaning: "người hoặc vật dùng để thực hiện/chỉ điều gì đó" }
];
let db = null;
let firebaseTools = {};
const firebaseReady = initFirebase();

const smartSynonyms = {
  responsibility: ["duty", "obligation", "accountability"],
  opportunity: ["chance", "possibility", "opening"],
  experience: ["knowledge", "skill", "practice"],
  improve: ["develop", "upgrade", "enhance"],
  allocate: ["assign", "distribute", "reserve", "apportion"],
  communicate: ["talk", "express", "connect"],
  requirement: ["need", "condition", "specification"],
  interview: ["meeting", "discussion", "screening"],
  firmware: ["embedded software", "device software"],
  sensor: ["detector", "probe", "transducer"],
  vehicle: ["car", "automobile", "transport"],
  engine: ["motor", "machine"],
  debug: ["troubleshoot", "fix", "diagnose"],
  develop: ["improve", "grow", "expand", "build", "evolve", "advance"],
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
const userNameInput = document.getElementById("userNameInput");
const loginTitle = document.getElementById("loginTitle");
const loginCopy = document.getElementById("loginCopy");
const loginSubmitButton = document.getElementById("loginSubmitButton");
const loginMessage = document.getElementById("loginMessage");
const userGreeting = document.getElementById("userGreeting");
let loginStep = "access-code";
const ipaGroups = [
  {
    title: "Nguyên âm ngắn",
    sounds: [
      { symbol: "/ɪ/", label: "i ngắn", word: "ship", meaning: "con tàu" },
      { symbol: "/e/", label: "e ngắn", word: "bed", meaning: "cái giường" },
      { symbol: "/æ/", label: "a bẹt", word: "cat", meaning: "con mèo" },
      { symbol: "/ʌ/", label: "â ngắn", word: "cup", meaning: "cái cốc" },
      { symbol: "/ɒ/", label: "o ngắn", word: "hot", meaning: "nóng" },
      { symbol: "/ʊ/", label: "u ngắn", word: "book", meaning: "quyển sách" },
      { symbol: "/ə/", label: "âm schwa", word: "about", meaning: "về, khoảng" }
    ]
  },
  {
    title: "Nguyên âm dài và âm đôi",
    sounds: [
      { symbol: "/iː/", label: "i dài", word: "sheep", meaning: "con cừu" },
      { symbol: "/ɑː/", label: "a dài", word: "car", meaning: "xe hơi" },
      { symbol: "/ɔː/", label: "o dài", word: "door", meaning: "cửa" },
      { symbol: "/uː/", label: "u dài", word: "blue", meaning: "màu xanh" },
      { symbol: "/ɜː/", label: "ơ dài", word: "work", meaning: "công việc" },
      { symbol: "/eɪ/", label: "ây", word: "day", meaning: "ngày" },
      { symbol: "/aɪ/", label: "ai", word: "time", meaning: "thời gian" },
      { symbol: "/əʊ/", label: "âu", word: "go", meaning: "đi" },
      { symbol: "/aʊ/", label: "ao", word: "now", meaning: "bây giờ" },
      { symbol: "/ɔɪ/", label: "oi", word: "voice", meaning: "giọng nói" },
      { symbol: "/ɪə/", label: "ia", word: "near", meaning: "gần" },
      { symbol: "/eə/", label: "eə", word: "hair", meaning: "tóc" },
      { symbol: "/ʊə/", label: "ua", word: "tour", meaning: "chuyến tham quan" }
    ]
  },
  {
    title: "Phụ âm hay gặp",
    sounds: [
      { symbol: "/θ/", label: "th vô thanh", word: "think", meaning: "suy nghĩ" },
      { symbol: "/ð/", label: "th hữu thanh", word: "this", meaning: "này" },
      { symbol: "/ʃ/", label: "sh", word: "ship", meaning: "con tàu" },
      { symbol: "/ʒ/", label: "zh", word: "vision", meaning: "tầm nhìn" },
      { symbol: "/tʃ/", label: "ch", word: "check", meaning: "kiểm tra" },
      { symbol: "/dʒ/", label: "j", word: "job", meaning: "công việc" },
      { symbol: "/ŋ/", label: "ng", word: "sing", meaning: "hát" },
      { symbol: "/r/", label: "r", word: "right", meaning: "đúng, bên phải" },
      { symbol: "/l/", label: "l", word: "light", meaning: "ánh sáng" },
      { symbol: "/w/", label: "w", word: "work", meaning: "làm việc" },
      { symbol: "/p/", label: "p", word: "pen", meaning: "cây bút" },
      { symbol: "/b/", label: "b", word: "bus", meaning: "xe buýt" },
      { symbol: "/t/", label: "t", word: "tea", meaning: "trà" },
      { symbol: "/d/", label: "d", word: "day", meaning: "ngày" },
      { symbol: "/k/", label: "k", word: "key", meaning: "chìa khóa" },
      { symbol: "/g/", label: "g", word: "go", meaning: "đi" },
      { symbol: "/f/", label: "f", word: "fish", meaning: "cá" },
      { symbol: "/v/", label: "v", word: "very", meaning: "rất" },
      { symbol: "/s/", label: "s", word: "see", meaning: "nhìn thấy" },
      { symbol: "/z/", label: "z", word: "zero", meaning: "số không" },
      { symbol: "/h/", label: "h", word: "home", meaning: "nhà" },
      { symbol: "/m/", label: "m", word: "man", meaning: "người đàn ông" },
      { symbol: "/n/", label: "n", word: "name", meaning: "tên" },
      { symbol: "/j/", label: "y", word: "yes", meaning: "vâng" }
    ]
  }
];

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

function createEmptyProgress() {
  return {
    userName: "",
    learnedWordIds: {},
    currentIndex: 0,
    quizCorrect: 0,
    quizWrong: 0
  };
}

async function initFirebase() {
  try {
    const [appModule, firestoreModule] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js")
    ]);

    const app = appModule.initializeApp(firebaseConfig);
    db = firestoreModule.getFirestore(app);
    firebaseTools = firestoreModule;
    return true;
  } catch (error) {
    console.warn("Không kết nối được Firebase, web sẽ dùng dữ liệu local.", error);
    return false;
  }
}

function getAllAccountData() {
  return JSON.parse(localStorage.getItem(accountDataStorageKey) || "{}");
}

function saveAllAccountData(data) {
  localStorage.setItem(accountDataStorageKey, JSON.stringify(data));
}

async function loadAccountProgress() {
  const allAccountData = getAllAccountData();
  const savedProgress = allAccountData[activeAccessCode] || {};

  accountProgress = {
    ...createEmptyProgress(),
    ...savedProgress,
    learnedWordIds: savedProgress.learnedWordIds || {}
  };

  if (await firebaseReady) {
    try {
      const progressRef = firebaseTools.doc(db, "accountProgress", activeAccessCode);
      const progressSnap = await firebaseTools.getDoc(progressRef);

      if (progressSnap.exists()) {
        const cloudProgress = progressSnap.data();
        accountProgress = {
          ...createEmptyProgress(),
          ...cloudProgress,
          learnedWordIds: cloudProgress.learnedWordIds || {}
        };
        allAccountData[activeAccessCode] = accountProgress;
        saveAllAccountData(allAccountData);
      }
    } catch (error) {
      console.warn("Chưa đọc được tiến độ từ Firebase, dùng tiến độ local.", error);
    }
  }

  currentIndex = Number(accountProgress.currentIndex) || 0;
  quizCorrect = Number(accountProgress.quizCorrect) || 0;
  quizWrong = Number(accountProgress.quizWrong) || 0;
}

function saveAccountProgress() {
  if (!activeAccessCode) return;

  const allAccountData = getAllAccountData();
  accountProgress.currentIndex = currentIndex;
  accountProgress.quizCorrect = quizCorrect;
  accountProgress.quizWrong = quizWrong;
  allAccountData[activeAccessCode] = accountProgress;
  saveAllAccountData(allAccountData);
  saveAccountProgressToCloud();
}

async function saveAccountProgressToCloud() {
  if (!activeAccessCode || !(await firebaseReady)) return;

  try {
    await firebaseTools.setDoc(firebaseTools.doc(db, "accountProgress", activeAccessCode), accountProgress, { merge: true });
  } catch (error) {
    console.warn("Chưa lưu được tiến độ lên Firebase.", error);
  }
}

function createWordId(english, index = Date.now()) {
  const slug = String(english || "word")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "word";
  return `${slug}-${index}-${Math.random().toString(36).slice(2, 8)}`;
}

function isWordLearned(word) {
  return Boolean(accountProgress.learnedWordIds?.[word.id]);
}

function setWordLearned(index, learned) {
  const word = words[index];
  if (!word) return;

  if (learned) {
    accountProgress.learnedWordIds[word.id] = true;
  } else {
    delete accountProgress.learnedWordIds[word.id];
  }

  saveAccountProgress();
  updateUI();
}

function cleanPartOfSpeech(value) {
  const allowed = ["noun", "verb", "adjective", "adverb", "phrase", "other"];
  return allowed.includes(value) ? value : "other";
}

function getPartOfSpeechLabel(value) {
  const labels = {
    noun: "Danh từ",
    verb: "Động từ",
    adjective: "Tính từ",
    adverb: "Trạng từ",
    phrase: "Cụm từ",
    other: "Khác"
  };
  return labels[value] || labels.other;
}

function cleanWordFamily(value = {}) {
  return {
    noun: String(value.noun || "").trim(),
    verb: String(value.verb || "").trim(),
    adjective: String(value.adjective || "").trim(),
    adverb: String(value.adverb || "").trim()
  };
}

function getInitialWordFamily(english, partOfSpeech) {
  const family = cleanWordFamily();
  if (partOfSpeech === "noun") family.noun = english;
  if (partOfSpeech === "verb") family.verb = english;
  if (partOfSpeech === "adjective") family.adjective = english;
  if (partOfSpeech === "adverb") family.adverb = english;
  return family;
}

function formatWordFamily(wordFamily) {
  const family = cleanWordFamily(wordFamily);
  return [
    family.noun ? `Danh từ: ${family.noun}` : "",
    family.verb ? `Động từ: ${family.verb}` : "",
    family.adjective ? `Tính từ: ${family.adjective}` : "",
    family.adverb ? `Trạng từ: ${family.adverb}` : ""
  ].filter(Boolean).join(" | ");
}
function normalizeImageUrl(value) {
  const imageUrl = String(value || "").trim();
  if (!imageUrl) return "";
  return /^https?:\/\//i.test(imageUrl) ? imageUrl : "";
}

function cleanWord(word, index = Date.now()) {
  return {
    id: word.id || createWordId(word.english, index),
    english: word.english || "",
    vietnamese: word.vietnamese || "",
    pronounce: word.pronounce || "",
    example: word.example || "",
    exampleVietnamese: word.exampleVietnamese || "",
    imageUrl: normalizeImageUrl(word.imageUrl),
    partOfSpeech: cleanPartOfSpeech(word.partOfSpeech),
    wordFamily: cleanWordFamily(word.wordFamily),
    topic: word.topic || "Daily",
    synonyms: splitSynonyms(word.synonyms),
    createdAtMillis: Number(word.createdAtMillis) || Date.now()
  };
}

function getWordPayload(word) {
  return {
    english: word.english,
    vietnamese: word.vietnamese,
    pronounce: word.pronounce || "",
    example: word.example || "",
    exampleVietnamese: word.exampleVietnamese || "",
    imageUrl: normalizeImageUrl(word.imageUrl),
    partOfSpeech: cleanPartOfSpeech(word.partOfSpeech),
    wordFamily: cleanWordFamily(word.wordFamily),
    topic: word.topic || "Daily",
    synonyms: splitSynonyms(word.synonyms),
    createdAtMillis: Number(word.createdAtMillis) || Date.now(),
    updatedAtMillis: Date.now()
  };
}

async function mergeCuratedLearningWords() {
  const existingEnglish = new Set(words.map(word => String(word.english || "").trim().toLowerCase()));
  const newWords = curatedLearningWords
    .filter(word => !existingEnglish.has(String(word.english || "").trim().toLowerCase()))
    .map((word, index) => cleanWord({
      ...word,
      createdAtMillis: Date.now() + index
    }));

  if (newWords.length === 0) return 0;

  words = [...words, ...newWords];
  await Promise.all(newWords.map(word => saveWordToCloud(word)));
  return newWords.length;
}
async function loadSharedWordsFromCloud() {
  if (!(await firebaseReady)) return false;

  try {
    const wordsRef = firebaseTools.collection(db, "words");
    const snapshot = await firebaseTools.getDocs(wordsRef);

    if (snapshot.empty) {
      const localWords = words.length > 0 ? words : starterWords;
      words = localWords.map((word, index) => cleanWord(word, index));
      await Promise.all(words.map(word => saveWordToCloud(word)));
      return true;
    }

    words = snapshot.docs
      .map(docSnap => cleanWord({ id: docSnap.id, ...docSnap.data() }))
      .sort((a, b) => (a.createdAtMillis || 0) - (b.createdAtMillis || 0));
    localStorage.setItem(sharedWordsStorageKey, JSON.stringify(words));
    return true;
  } catch (error) {
    console.warn("Chưa đọc được kho từ từ Firebase, dùng kho từ local.", error);
    return false;
  }
}

async function saveWordToCloud(word) {
  if (!(await firebaseReady)) return false;

  try {
    await firebaseTools.setDoc(firebaseTools.doc(db, "words", word.id), getWordPayload(word), { merge: true });
    return true;
  } catch (error) {
    console.warn("Chưa lưu được từ lên Firebase.", error);
    return false;
  }
}

async function deleteWordFromCloud(wordId) {
  if (!(await firebaseReady)) return false;

  try {
    await firebaseTools.deleteDoc(firebaseTools.doc(db, "words", wordId));
    return true;
  } catch (error) {
    console.warn("Chưa xóa được từ trên Firebase.", error);
    return false;
  }
}

async function initializeAppForAccount(options = {}) {
  if (options.loadProgress !== false) {
    await loadAccountProgress();
  }
  normalizeOldData();
  await loadSharedWordsFromCloud();
  await mergeCuratedLearningWords();
  saveData();
  saveAccountProgress();
  createQuiz();
}

function renderUserGreeting() {
  if (!userGreeting) return;
  userGreeting.textContent = accountProgress.userName ? `Xin chào, ${accountProgress.userName}` : "";
}

function showApp() {
  renderUserGreeting();
  document.body.classList.remove("auth-locked");
  document.body.classList.add("auth-ready");
}

function showLoginMessage(message, type = "error") {
  loginMessage.textContent = message;
  loginMessage.className = "login-message " + type;
}

function showUserNameStep() {
  loginStep = "user-name";
  loginTitle.textContent = "Nhập tên người dùng";
  loginCopy.textContent = "Tên này sẽ được lưu cùng tài khoản để web nhớ người đang học.";
  accessCodeInput.classList.add("hidden");
  accessCodeInput.required = false;
  userNameInput.classList.remove("hidden");
  userNameInput.required = true;
  loginSubmitButton.textContent = "Lưu tên và vào học";
  showLoginMessage("Nhập tên của bạn để tiếp tục.", "success");
  userNameInput.focus();
}

async function finishLoginWithUserName(rawName) {
  const userName = rawName.trim();

  if (userName.length < 2) {
    showLoginMessage("Tên người dùng cần ít nhất 2 ký tự.");
    userNameInput.focus();
    return false;
  }

  accountProgress.userName = userName;
  saveAccountProgress();
  showLoginMessage(`Xin chào ${userName}.`, "success");
  showApp();
  await initializeAppForAccount({ loadProgress: false });
  return true;
}

async function acceptAccessCode(rawCode) {
  const code = rawCode.trim().toUpperCase();
  const deviceId = getDeviceId();
  const authState = getAuthState();

  if (!accessCodes.includes(code)) {
    showLoginMessage("Mã truy cập không đúng.");
    return false;
  }

  if (authState.codeBindings?.[code] && authState.codeBindings[code] !== deviceId) {
    showLoginMessage("Mã này đã được dùng trên một nền tảng khác.");
    return false;
  }

  authState.codeBindings = authState.codeBindings || {};
  authState.codeBindings[code] = deviceId;
  authState.activeCode = code;
  authState.activeDevice = deviceId;
  authState.acceptedAt = new Date().toISOString();
  saveAuthState(authState);
  activeAccessCode = code;
  showLoginMessage("Đăng nhập thành công.", "success");
  await loadAccountProgress();

  if (!accountProgress.userName) {
    showUserNameStep();
    return true;
  }

  showApp();
  await initializeAppForAccount({ loadProgress: false });
  return true;
}

async function initAuthGate() {
  const authState = getAuthState();
  const deviceId = getDeviceId();

  if (authState.activeCode && accessCodes.includes(authState.activeCode) && authState.activeDevice === deviceId) {
    activeAccessCode = authState.activeCode;
    await loadAccountProgress();

    if (!accountProgress.userName) {
      document.body.classList.add("auth-locked");
      showUserNameStep();
      loginForm.addEventListener("submit", function(event) {
        event.preventDefault();
        finishLoginWithUserName(userNameInput.value);
      });
      return;
    }

    showApp();
    initializeAppForAccount({ loadProgress: false });
    return;
  }

  document.body.classList.add("auth-locked");

  loginForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (loginStep === "user-name") {
      finishLoginWithUserName(userNameInput.value);
      return;
    }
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

  words = words.map((word, index) => {
    const id = word.id || createWordId(word.english, index);
    if (word.learned) accountProgress.learnedWordIds[id] = true;

    return {
      id,
      english: word.english || "",
      vietnamese: brokenTextMap[word.vietnamese] || word.vietnamese || "",
      pronounce: word.pronounce || "",
      example: word.example || "",
      topic: word.topic || "Daily",
      synonyms: splitSynonyms(word.synonyms)
    };
  });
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

  const partOfSpeech = suggestion.partOfSpeech || "other";
  const family = cleanWordFamily(suggestion.wordFamily || getInitialWordFamily(english, partOfSpeech));
  document.getElementById("vietnameseInput").value = suggestion.vietnamese;
  document.getElementById("pronounceInput").value = suggestion.pronounce;
  document.getElementById("exampleInput").value = suggestion.example;
  document.getElementById("exampleVietnameseInput").value = suggestion.exampleVietnamese || "";
  document.getElementById("imageUrlInput").value = suggestion.imageUrl || "";
  document.getElementById("partOfSpeechInput").value = partOfSpeech;
  document.getElementById("nounFormInput").value = family.noun;
  document.getElementById("verbFormInput").value = family.verb;
  document.getElementById("adjectiveFormInput").value = family.adjective;
  document.getElementById("adverbFormInput").value = family.adverb;
  document.getElementById("topicInput").value = suggestion.topic;
  document.getElementById("synonymsInput").value = formatSynonyms(suggestion.synonyms || smartSynonyms[english] || []);

  if (!silent) setSmartHint("Đã tự điền nghĩa, phiên âm, loại từ, câu ví dụ, ảnh minh họa và từ đồng nghĩa.", "success");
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
      setSmartHint("Đã tra dữ liệu miễn phí. Hãy kiểm tra nghĩa tiếng Việt trước khi lưu.", "success");
    } else {
      setSmartHint("Chưa tra được từ này. Bạn có thể nhập nghĩa thủ công.", "warning");
    }
  }, 700);
}

function cleanLookupWord(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z\s-]/g, "")
    .trim();
}

function uniqueWords(items, limit = 6) {
  const seen = new Set();
  return items
    .map(item => cleanLookupWord(item))
    .filter(item => item && item.length > 1 && !item.includes(" "))
    .filter(item => {
      if (seen.has(item)) return false;
      seen.add(item);
      return true;
    })
    .slice(0, limit);
}

function scoreExample(example, english) {
  if (!example) return 0;
  const lowerExample = example.toLowerCase();
  const lowerEnglish = english.toLowerCase();
  let score = 0;
  if (lowerExample.includes(lowerEnglish)) score += 5;
  if (example.length >= 35 && example.length <= 120) score += 3;
  if (!/[;:]/.test(example)) score += 1;
  if (/\b(i|we|team|work|learn|project|daily|job)\b/i.test(example)) score += 1;
  return score;
}

function pickBestExample(definitions, english) {
  return definitions
    .map(definition => definition.example || "")
    .filter(Boolean)
    .sort((a, b) => scoreExample(b, english) - scoreExample(a, english))[0] || "";
}

function pickBestDefinition(definitions) {
  return definitions
    .map(definition => definition.definition || "")
    .filter(Boolean)
    .sort((a, b) => a.length - b.length)[0] || "";
}

function normalizeVietnameseMeaning(text) {
  return String(text || "")
    .replace(/\s+/g, " ")
    .replace(/^[-–—\s]+/, "")
    .trim();
}

function improveExampleTranslation(english, example, translation) {
  const lowerEnglish = english.toLowerCase();
  const lowerExample = example.toLowerCase();

  if (lowerEnglish === "dynamic" && lowerExample.includes("dynamic between")) {
    return "Hãy quan sát mối tương tác giữa người chồng và người vợ khi họ bất đồng.";
  }

  return translation;
}
function inferVietnameseMeaningFromDefinition(definitionText) {
  const definition = String(definitionText || "").trim();
  if (!definition) return "";

  const matchedRule = meaningPatterns.find(rule => rule.pattern.test(definition));
  return matchedRule ? matchedRule.meaning : "";
}

function buildVietnameseMeaning(english, translatedText, definitionText) {
  const override = vietnameseMeaningOverrides[english];
  const inferredMeaning = inferVietnameseMeaningFromDefinition(definitionText);
  const translated = normalizeVietnameseMeaning(translatedText);

  if (override) return override;
  if (inferredMeaning) return `${inferredMeaning} (suy từ định nghĩa)`;

  // Single-word machine translation is often misleading, so mark it as unverified.
  if (translated && translated.toLowerCase() !== english.toLowerCase()) {
    return `Cần kiểm tra: ${translated}`;
  }

  if (definitionText) return `Cần nhập nghĩa Việt: ${definitionText}`;
  return "";
}

async function lookupOnlineWord(english) {
  if (onlineSmartCache[english]?.lookupVersion === smartLookupVersion) {
    return { ...onlineSmartCache[english], synonyms: smartSynonyms[english] || onlineSmartCache[english].synonyms || [] };
  }

  try {
    const [dictionaryData, vietnameseMeaning, imageUrl] = await Promise.all([
      fetchDictionaryData(english),
      fetchVietnameseMeaning(english),
      fetchWordImage(english)
    ]);

    // Synonyms are learning-critical: only use the curated list to avoid misleading learners.
    const synonyms = uniqueWords(smartSynonyms[english] || [], 6).filter(item => item !== english);

    const example = dictionaryData.example || createFallbackExample(english);
    const rawExampleVietnamese = example ? await fetchFreeTranslation(example) : "";
    const exampleVietnamese = improveExampleTranslation(english, example, rawExampleVietnamese);

    const result = {
      vietnamese: buildVietnameseMeaning(english, vietnameseMeaning, dictionaryData.definition),
      pronounce: dictionaryData.pronounce || "",
      example,
      exampleVietnamese,
      imageUrl,
      partOfSpeech: dictionaryData.partOfSpeech || "other",
      synonyms,
      topic: guessTopic(english),
      lookupVersion: smartLookupVersion
    };

    if (!result.vietnamese && !result.pronounce && result.synonyms.length === 0 && !result.imageUrl) return null;

    onlineSmartCache[english] = result;
    saveOnlineSmartCache();
    return result;
  } catch (error) {
    return null;
  }
}
async function fetchDictionaryData(english) {
  const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(english)}`);
  if (!response.ok) return { pronounce: "", example: "", synonyms: [], definition: "" };

  const entries = await response.json();
  const entry = entries[0] || {};
  const meanings = entry.meanings || [];
  const phonetic = entry.phonetic || (entry.phonetics || []).find(item => item.text)?.text || "";
  const partOfSpeech = cleanPartOfSpeech(meanings.find(meaning => meaning.partOfSpeech)?.partOfSpeech || "other");
  const definitions = meanings.flatMap(meaning => meaning.definitions || []);
  const example = pickBestExample(definitions, english);
  const definition = pickBestDefinition(definitions);
  const synonyms = uniqueWords(meanings
    .flatMap(meaning => [...(meaning.synonyms || []), ...(meaning.definitions || []).flatMap(definition => definition.synonyms || [])]), 6);

  return { pronounce: phonetic, example, synonyms, definition, partOfSpeech };
}

async function fetchSynonymsData(english) {
  const response = await fetch(`https://api.datamuse.com/words?rel_syn=${encodeURIComponent(english)}&max=8`);
  if (!response.ok) return [];

  const data = await response.json();
  return uniqueWords(data.map(item => item.word), 8);
}

async function fetchRelatedWordsData(english) {
  const response = await fetch(`https://api.datamuse.com/words?ml=${encodeURIComponent(english)}&max=8`);
  if (!response.ok) return [];

  const data = await response.json();
  return uniqueWords(data.map(item => item.word), 8);
}

async function fetchWordImage(english) {
  try {
    const response = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(english)}`);
    if (!response.ok) return "";

    const data = await response.json();
    if (data.type === "disambiguation") return "";
    return normalizeImageUrl(data.thumbnail?.source || data.originalimage?.source || "");
  } catch (error) {
    return "";
  }
}
async function fetchFreeTranslation(text) {
  const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|vi`);
  if (!response.ok) return "";

  const data = await response.json();
  const translated = data.responseData?.translatedText || "";
  const matches = (data.matches || [])
    .map(match => match.translation)
    .filter(Boolean);
  return normalizeVietnameseMeaning(translated || matches[0] || "");
}

async function fetchVietnameseMeaning(english) {
  const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(english)}&langpair=en|vi`);
  if (!response.ok) return "";

  const data = await response.json();
  const translated = data.responseData?.translatedText || "";
  const matches = (data.matches || [])
    .map(match => match.translation)
    .filter(Boolean);
  return normalizeVietnameseMeaning(translated || matches[0] || "");
}
function applyLookupResult(english, result) {
  const partOfSpeech = result.partOfSpeech || "other";
  const family = cleanWordFamily(result.wordFamily || getInitialWordFamily(english, partOfSpeech));
  document.getElementById("vietnameseInput").value = result.vietnamese || "";
  document.getElementById("pronounceInput").value = result.pronounce || "";
  document.getElementById("exampleInput").value = result.example || createFallbackExample(english);
  document.getElementById("exampleVietnameseInput").value = result.exampleVietnamese || "";
  document.getElementById("imageUrlInput").value = result.imageUrl || "";
  document.getElementById("partOfSpeechInput").value = partOfSpeech;
  document.getElementById("nounFormInput").value = family.noun;
  document.getElementById("verbFormInput").value = family.verb;
  document.getElementById("adjectiveFormInput").value = family.adjective;
  document.getElementById("adverbFormInput").value = family.adverb;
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
  const topic = guessTopic(english);
  const examples = {
    Interview: `I can explain my ${english} clearly during the interview.`,
    Work: `Our team uses ${english} to finish the project more effectively.`,
    Embedded: `The engineer checks the ${english} carefully before testing the device.`,
    Automotive: `The technician inspects the ${english} before the vehicle leaves the workshop.`,
    Daily: `I try to use ${english} in a simple English sentence every day.`
  };
  return examples[topic] || examples.Daily;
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
    setSmartHint("Đã tra dữ liệu miễn phí. Hãy kiểm tra nghĩa tiếng Việt trước khi lưu.", "success");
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
  localStorage.setItem(sharedWordsStorageKey, JSON.stringify(words));
  updateUI();
}

function updateUI() {
  renderStats();
  renderList();
  renderFlashcard();
  updateQuizScore();
}

function renderStats() {
  const learnedCount = words.filter(isWordLearned).length;
  const reviewCount = words.length - learnedCount;
  const percent = words.length === 0 ? 0 : Math.round((learnedCount / words.length) * 100);

  totalWords.textContent = words.length;
  learnedWords.textContent = learnedCount;
  reviewWords.textContent = reviewCount;
  progressPercent.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;
}

wordForm.addEventListener("submit", async function(event) {
  event.preventDefault();

  const english = document.getElementById("englishInput").value.trim();
  const vietnamese = document.getElementById("vietnameseInput").value.trim();
  const pronounce = document.getElementById("pronounceInput").value.trim();
  const example = document.getElementById("exampleInput").value.trim();
  const exampleVietnamese = document.getElementById("exampleVietnameseInput").value.trim();
  const imageUrl = normalizeImageUrl(document.getElementById("imageUrlInput").value);
  const partOfSpeech = cleanPartOfSpeech(document.getElementById("partOfSpeechInput").value);
  const synonyms = splitSynonyms(document.getElementById("synonymsInput").value);
  const wordFamily = cleanWordFamily({
    noun: document.getElementById("nounFormInput").value,
    verb: document.getElementById("verbFormInput").value,
    adjective: document.getElementById("adjectiveFormInput").value,
    adverb: document.getElementById("adverbFormInput").value
  });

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
    exampleVietnamese,
    imageUrl,
    partOfSpeech,
    wordFamily,
    synonyms,
    topic: document.getElementById("topicInput").value,
    id: editingIndex === null ? createWordId(english) : words[editingIndex].id
  };

  let cloudSaved = false;

  if (editingIndex === null) {
    words.push(wordData);
    cloudSaved = await saveWordToCloud(wordData);
    alert(cloudSaved ? "Đã lưu từ mới lên Firebase!" : "Đã lưu từ mới trên máy này, nhưng chưa lưu được lên Firebase.");
  } else {
    words[editingIndex] = wordData;
    cloudSaved = await saveWordToCloud(wordData);
    alert(cloudSaved ? "Đã cập nhật từ lên Firebase!" : "Đã cập nhật từ trên máy này, nhưng chưa lưu được lên Firebase.");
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
      getPartOfSpeechLabel(word.partOfSpeech).toLowerCase().includes(keyword) ||
      formatWordFamily(word.wordFamily).toLowerCase().includes(keyword) ||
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
    const learned = isWordLearned(word);
    const statusClass = learned ? "status learned" : "status review";
    const statusText = learned ? "Đã thuộc" : "Cần ôn";
    const familyText = formatWordFamily(word.wordFamily);

    return `
      <article class="word-item">
        ${renderWordImage(word, "word-visual")}
        <div class="word-title-row">
          <div>
            <h3>${escapeHTML(word.english)}</h3>
            <div class="word-meta-line">
              <span class="topic-tag">${escapeHTML(word.topic)}</span>
              <span class="topic-tag">${escapeHTML(getPartOfSpeechLabel(word.partOfSpeech))}</span>
            </div>
          </div>
          <span class="${statusClass}">${statusText}</span>
        </div>
        <p><b>Nghĩa:</b> ${escapeHTML(word.vietnamese)}</p>
        <p><b>Phiên âm:</b> ${escapeHTML(word.pronounce || "Chưa có")}</p>
        <p><b>Từ đồng nghĩa:</b> ${escapeHTML(formatSynonyms(word.synonyms) || "Chưa có")}</p>
        ${familyText ? `<p class="word-family-text"><b>Họ từ:</b> ${escapeHTML(familyText)}</p>` : ""}
        <div class="example-box"><b>Câu ví dụ:</b><br>${highlightWord(word.example || "Chưa có câu ví dụ", word.english)}${word.exampleVietnamese ? `<div class="example-translation"><b>Dịch:</b> ${escapeHTML(word.exampleVietnamese)}</div>` : ""}</div>

        <div class="word-actions">
          <button type="button" onclick="speakWordFromIndex(${index})">Nghe</button>
          <button type="button" onclick="startEdit(${index})">Sửa</button>
          <button type="button" onclick="toggleLearned(${index})">
            ${learned ? "Chuyển cần ôn" : "Đánh dấu đã thuộc"}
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

function renderWordImage(word, className = "word-image") {
  const imageUrl = normalizeImageUrl(word.imageUrl);
  if (!imageUrl) return "";

  return `<img class="${escapeAttribute(className)}" src="${escapeAttribute(imageUrl)}" alt="Ảnh minh họa cho từ ${escapeAttribute(word.english)}" loading="lazy" onerror="this.hidden=true" />`;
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
  const family = cleanWordFamily(word.wordFamily);

  editingIndex = index;
  document.getElementById("englishInput").value = word.english;
  document.getElementById("vietnameseInput").value = word.vietnamese;
  document.getElementById("pronounceInput").value = word.pronounce;
  document.getElementById("exampleInput").value = word.example;
  document.getElementById("exampleVietnameseInput").value = word.exampleVietnamese || "";
  document.getElementById("imageUrlInput").value = word.imageUrl || "";
  document.getElementById("partOfSpeechInput").value = cleanPartOfSpeech(word.partOfSpeech);
  document.getElementById("nounFormInput").value = family.noun;
  document.getElementById("verbFormInput").value = family.verb;
  document.getElementById("adjectiveFormInput").value = family.adjective;
  document.getElementById("adverbFormInput").value = family.adverb;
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

function renderIpaBoard() {
  const ipaBoard = document.getElementById("ipaBoard");
  if (!ipaBoard) return;

  ipaBoard.innerHTML = ipaGroups.map(group => `
    <section class="ipa-group">
      <div class="ipa-group-heading">
        <h3>${escapeHTML(group.title)}</h3>
        <span>${group.sounds.length} âm</span>
      </div>
      <div class="ipa-grid">
        ${group.sounds.map(sound => `
          <article class="ipa-card">
            <div>
              <p class="ipa-symbol">${escapeHTML(sound.symbol)}</p>
              <p class="ipa-label">${escapeHTML(sound.label)}</p>
            </div>
            <div class="ipa-example">
              <strong>${escapeHTML(sound.word)}</strong>
              <span>${escapeHTML(sound.meaning)}</span>
            </div>
            <button type="button" class="ipa-sound-button" data-symbol="${escapeAttribute(sound.symbol)}" onclick="playIpaSound(this.dataset.symbol)">Nghe âm</button>
          </article>
        `).join("")}
      </div>
    </section>
  `).join("");
}

function playIpaGroupSample() {
  const sampleSymbols = ipaGroups.flatMap(group => group.sounds.slice(0, 3).map(sound => sound.symbol));
  sampleSymbols.forEach((symbol, index) => {
    window.setTimeout(() => playIpaSound(symbol), index * 900);
  });
}
function speakWordFromIndex(index) {
  speakWord(words[index].english);
}

function toggleLearned(index) {
  setWordLearned(index, !isWordLearned(words[index]));
}

async function deleteWord(index) {
  const confirmDelete = confirm("Bạn có chắc muốn xóa từ này không?");

  if (confirmDelete) {
    const deletedWord = words[index];
    words.splice(index, 1);

    if (deletedWord?.id) {
      delete accountProgress.learnedWordIds[deletedWord.id];
      await deleteWordFromCloud(deletedWord.id);
      saveAccountProgress();
    }

    if (currentIndex >= words.length) {
      currentIndex = Math.max(words.length - 1, 0);
    }

    saveData();
  }
}

function toggleFlashcardAnswer() {
  if (words.length === 0) return;
  flashVietnamese.classList.toggle("hidden");
  flashExample.classList.toggle("hidden");
}

flashcard.addEventListener("click", toggleFlashcardAnswer);
function renderFlashcard() {
  if (words.length === 0) {
    flashEnglish.textContent = "Chưa có từ";
    flashPronounce.textContent = "";
    flashVietnamese.textContent = "";
    flashExample.textContent = "";
    flashExample.classList.add("hidden");
    cardCounter.textContent = "0/0";
    return;
  }

  if (currentIndex >= words.length) currentIndex = 0;

  const word = words[currentIndex];

  flashEnglish.textContent = word.english;
  flashPronounce.textContent = word.pronounce || "";
  flashVietnamese.textContent = word.vietnamese;
  flashVietnamese.classList.add("hidden");
  flashExample.classList.add("hidden");
  const synonymText = formatSynonyms(word.synonyms);
  const familyText = formatWordFamily(word.wordFamily);
  const flashImageHTML = renderWordImage(word, "flash-image");
  const flashDetailsHTML = word.example
    ? `<span>Loại từ:</span> ${escapeHTML(getPartOfSpeechLabel(word.partOfSpeech))}<br><span>Câu ví dụ:</span> ${highlightWord(word.example, word.english)}${word.exampleVietnamese ? `<br><span>Dịch:</span> ${escapeHTML(word.exampleVietnamese)}` : ""}${synonymText ? `<br><span>Từ đồng nghĩa:</span> ${escapeHTML(synonymText)}` : ""}${familyText ? `<br><span>Họ từ:</span> ${escapeHTML(familyText)}` : ""}`
    : "";
  flashExample.innerHTML = `${flashImageHTML}${flashDetailsHTML}`;
  cardCounter.textContent = `${currentIndex + 1}/${words.length}`;
}
function nextCard() {
  if (words.length === 0) return;
  currentIndex = (currentIndex + 1) % words.length;
  saveAccountProgress();
  renderFlashcard();
}

function prevCard() {
  if (words.length === 0) return;
  currentIndex = currentIndex === 0 ? words.length - 1 : currentIndex - 1;
  saveAccountProgress();
  renderFlashcard();
}

function markLearned() {
  if (words.length === 0) return;
  setWordLearned(currentIndex, true);
  nextCard();
}

function markReview() {
  if (words.length === 0) return;
  setWordLearned(currentIndex, false);
}

const ipaOfficialAudioBase = "https://www.internationalphoneticassociation.org/IPAcharts/common_files/sounds/JE/";
let currentIpaAudio = null;

const ipaOfficialSourceSymbols = {
  "/ɪ/": ["ɪ"],
  "/e/": ["e"],
  "/æ/": ["æ"],
  "/ʌ/": ["ʌ"],
  "/ɒ/": ["ɒ"],
  "/ʊ/": ["ʊ"],
  "/ə/": ["ə"],
  "/iː/": ["i"],
  "/ɑː/": ["ɑ"],
  "/ɔː/": ["ɔ"],
  "/uː/": ["u"],
  "/ɜː/": ["ɜ"],
  "/eɪ/": ["e", "ɪ"],
  "/aɪ/": ["æ", "ɪ"],
  "/əʊ/": ["ə", "ʊ"],
  "/aʊ/": ["æ", "ʊ"],
  "/ɔɪ/": ["ɔ", "ɪ"],
  "/ɪə/": ["ɪ", "ə"],
  "/eə/": ["e", "ə"],
  "/ʊə/": ["ʊ", "ə"],
  "/p/": ["p"],
  "/b/": ["b"],
  "/t/": ["t"],
  "/d/": ["d"],
  "/k/": ["k"],
  "/g/": ["ɡ"],
  "/f/": ["f"],
  "/v/": ["v"],
  "/θ/": ["θ"],
  "/ð/": ["ð"],
  "/s/": ["s"],
  "/z/": ["z"],
  "/ʃ/": ["ʃ"],
  "/ʒ/": ["ʒ"],
  "/h/": ["h"],
  "/tʃ/": ["t", "ʃ"],
  "/dʒ/": ["d", "ʒ"],
  "/m/": ["m"],
  "/n/": ["n"],
  "/ŋ/": ["ŋ"],
  "/l/": ["l"],
  "/r/": ["ɹ"],
  "/w/": ["w"],
  "/j/": ["j"]
};

function ipaSymbolToAudioHex(symbol) {
  return [...String(symbol)].map(char => char.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")).join("_");
}

function getOfficialIpaAudioUrl(symbol) {
  return `${ipaOfficialAudioBase}${ipaSymbolToAudioHex(symbol)}.mp3`;
}

function stopCurrentIpaAudio() {
  if (!currentIpaAudio) return;
  currentIpaAudio.pause();
  currentIpaAudio.currentTime = 0;
}

function playOfficialIpaSequence(symbols, originalSymbol, index = 0) {
  if (index >= symbols.length) return;

  stopCurrentIpaAudio();
  const audio = new Audio(getOfficialIpaAudioUrl(symbols[index]));
  currentIpaAudio = audio;
  audio.volume = 1;
  audio.playbackRate = 0.92;
  audio.onended = () => window.setTimeout(() => playOfficialIpaSequence(symbols, originalSymbol, index + 1), 120);
  audio.onerror = () => playGeneratedIpaFallback(originalSymbol);
  audio.play().catch(() => playGeneratedIpaFallback(originalSymbol));
}

function playGeneratedIpaFallback(symbol) {
  const profile = ipaSoundProfiles[symbol];
  const audioContext = getIpaAudioContext();
  if (audioContext && profile) playIpaProfile(audioContext, profile, audioContext.currentTime + 0.02);
  speakIpaHint(symbol, profile ? 360 : 0);
}
let ipaAudioContext = null;

const ipaSoundProfiles = {
  "/ɪ/": { kind: "vowel", duration: 0.38, pitch: 185, formants: [360, 2100] },
  "/e/": { kind: "vowel", duration: 0.38, pitch: 180, formants: [530, 1850] },
  "/æ/": { kind: "vowel", duration: 0.42, pitch: 175, formants: [700, 1700] },
  "/ʌ/": { kind: "vowel", duration: 0.38, pitch: 175, formants: [620, 1200] },
  "/ɒ/": { kind: "vowel", duration: 0.40, pitch: 170, formants: [570, 850] },
  "/ʊ/": { kind: "vowel", duration: 0.38, pitch: 175, formants: [430, 1000] },
  "/ə/": { kind: "vowel", duration: 0.32, pitch: 170, formants: [500, 1500] },
  "/iː/": { kind: "vowel", duration: 0.62, pitch: 190, formants: [300, 2300] },
  "/ɑː/": { kind: "vowel", duration: 0.62, pitch: 170, formants: [730, 1100] },
  "/ɔː/": { kind: "vowel", duration: 0.62, pitch: 170, formants: [500, 900] },
  "/uː/": { kind: "vowel", duration: 0.62, pitch: 175, formants: [350, 900] },
  "/ɜː/": { kind: "vowel", duration: 0.62, pitch: 175, formants: [520, 1400] },
  "/eɪ/": { kind: "sequence", sounds: ["/e/", "/ɪ/"] },
  "/aɪ/": { kind: "sequence", sounds: ["/æ/", "/ɪ/"] },
  "/əʊ/": { kind: "sequence", sounds: ["/ə/", "/ʊ/"] },
  "/aʊ/": { kind: "sequence", sounds: ["/æ/", "/ʊ/"] },
  "/ɔɪ/": { kind: "sequence", sounds: ["/ɔː/", "/ɪ/"] },
  "/ɪə/": { kind: "sequence", sounds: ["/ɪ/", "/ə/"] },
  "/eə/": { kind: "sequence", sounds: ["/e/", "/ə/"] },
  "/ʊə/": { kind: "sequence", sounds: ["/ʊ/", "/ə/"] },
  "/p/": { kind: "plosive", frequency: 1500, voiced: false },
  "/b/": { kind: "plosive", frequency: 350, voiced: true },
  "/t/": { kind: "plosive", frequency: 2200, voiced: false },
  "/d/": { kind: "plosive", frequency: 450, voiced: true },
  "/k/": { kind: "plosive", frequency: 1700, voiced: false },
  "/g/": { kind: "plosive", frequency: 500, voiced: true },
  "/f/": { kind: "fricative", frequency: 1800, duration: 0.32, voiced: false },
  "/v/": { kind: "fricative", frequency: 1100, duration: 0.32, voiced: true },
  "/θ/": { kind: "fricative", frequency: 2600, duration: 0.32, voiced: false },
  "/ð/": { kind: "fricative", frequency: 1200, duration: 0.32, voiced: true },
  "/s/": { kind: "fricative", frequency: 4200, duration: 0.34, voiced: false },
  "/z/": { kind: "fricative", frequency: 3600, duration: 0.34, voiced: true },
  "/ʃ/": { kind: "fricative", frequency: 2500, duration: 0.36, voiced: false },
  "/ʒ/": { kind: "fricative", frequency: 2200, duration: 0.36, voiced: true },
  "/h/": { kind: "fricative", frequency: 900, duration: 0.28, voiced: false },
  "/tʃ/": { kind: "affricate", first: "/t/", second: "/ʃ/" },
  "/dʒ/": { kind: "affricate", first: "/d/", second: "/ʒ/" },
  "/m/": { kind: "sonorant", pitch: 130, frequency: 300, duration: 0.45 },
  "/n/": { kind: "sonorant", pitch: 145, frequency: 900, duration: 0.42 },
  "/ŋ/": { kind: "sonorant", pitch: 120, frequency: 650, duration: 0.45 },
  "/l/": { kind: "sonorant", pitch: 170, frequency: 1200, duration: 0.38 },
  "/r/": { kind: "sonorant", pitch: 150, frequency: 1300, duration: 0.38 },
  "/w/": { kind: "sequence", sounds: ["/ʊ/", "/ə/"] },
  "/j/": { kind: "sequence", sounds: ["/ɪ/", "/ə/"] }
};

function normalizeIpaSymbol(symbol) {
  return String(symbol || "").trim();
}

function getIpaAudioContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!ipaAudioContext) ipaAudioContext = new AudioContextClass();
  if (ipaAudioContext.state === "suspended") ipaAudioContext.resume();
  return ipaAudioContext;
}

function playIpaSound(symbol) {
  const normalizedSymbol = normalizeIpaSymbol(symbol);
  const sourceSymbols = ipaOfficialSourceSymbols[normalizedSymbol];

  window.speechSynthesis.cancel();

  if (sourceSymbols && sourceSymbols.length > 0) {
    playOfficialIpaSequence(sourceSymbols, normalizedSymbol);
    return;
  }

  playGeneratedIpaFallback(normalizedSymbol);
}

function playIpaProfile(audioContext, profile, startTime) {
  if (profile.kind === "sequence") {
    profile.sounds.forEach((sound, index) => {
      const nextProfile = ipaSoundProfiles[sound];
      if (nextProfile) playIpaProfile(audioContext, nextProfile, startTime + index * 0.28);
    });
    return;
  }

  if (profile.kind === "affricate") {
    playIpaProfile(audioContext, ipaSoundProfiles[profile.first], startTime);
    playIpaProfile(audioContext, ipaSoundProfiles[profile.second], startTime + 0.12);
    return;
  }

  if (profile.kind === "vowel") {
    playIpaVowel(audioContext, profile, startTime);
    return;
  }

  if (profile.kind === "fricative") {
    playIpaNoise(audioContext, profile, startTime);
    if (profile.voiced) playIpaHum(audioContext, { pitch: 130, frequency: profile.frequency, duration: profile.duration, gain: 0.05 }, startTime);
    return;
  }

  if (profile.kind === "plosive") {
    playIpaNoise(audioContext, { frequency: profile.frequency, duration: 0.08, gain: 0.16 }, startTime);
    if (profile.voiced) playIpaHum(audioContext, { pitch: 130, frequency: profile.frequency, duration: 0.16, gain: 0.04 }, startTime);
    return;
  }

  if (profile.kind === "sonorant") {
    playIpaHum(audioContext, profile, startTime);
  }
}

function playIpaVowel(audioContext, profile, startTime) {
  const duration = profile.duration || 0.42;
  const outputGain = audioContext.createGain();
  outputGain.gain.setValueAtTime(0.0001, startTime);
  outputGain.gain.exponentialRampToValueAtTime(0.28, startTime + 0.03);
  outputGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  outputGain.connect(audioContext.destination);

  profile.formants.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const filter = audioContext.createBiquadFilter();
    const gain = audioContext.createGain();

    oscillator.type = "sawtooth";
    oscillator.frequency.setValueAtTime(profile.pitch || 175, startTime);
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(frequency, startTime);
    filter.Q.setValueAtTime(index === 0 ? 7 : 10, startTime);
    gain.gain.setValueAtTime(index === 0 ? 0.55 : 0.34, startTime);

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(outputGain);
    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.03);
  });
}

function playIpaNoise(audioContext, profile, startTime) {
  const duration = profile.duration || 0.25;
  const sampleCount = Math.floor(audioContext.sampleRate * duration);
  const buffer = audioContext.createBuffer(1, sampleCount, audioContext.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < sampleCount; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const source = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const gain = audioContext.createGain();

  source.buffer = buffer;
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(profile.frequency || 1800, startTime);
  filter.Q.setValueAtTime(4, startTime);
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(profile.gain || 0.18, startTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(audioContext.destination);
  source.start(startTime);
  source.stop(startTime + duration + 0.02);
}

function playIpaHum(audioContext, profile, startTime) {
  const duration = profile.duration || 0.35;
  const oscillator = audioContext.createOscillator();
  const filter = audioContext.createBiquadFilter();
  const gain = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(profile.pitch || 140, startTime);
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(profile.frequency || 900, startTime);
  filter.Q.setValueAtTime(5, startTime);
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(profile.gain || 0.22, startTime + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  oscillator.connect(filter);
  filter.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.03);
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


function isTypingInField(event) {
  const tagName = event.target?.tagName?.toLowerCase();
  return tagName === "input" || tagName === "textarea" || tagName === "select" || event.target?.isContentEditable;
}

function isLearnPanelActive() {
  return document.getElementById("learn")?.classList.contains("active");
}

function handleStudyKeyboard(event) {
  if (!isLearnPanelActive() || isTypingInField(event) || event.altKey || event.ctrlKey || event.metaKey) return;

  const key = event.key.toLowerCase();

  if (event.code === "Space") {
    event.preventDefault();
    toggleFlashcardAnswer();
    return;
  }

  if (event.key === "ArrowRight") {
    event.preventDefault();
    nextCard();
    return;
  }

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    prevCard();
    return;
  }

  if (key === "n") {
    event.preventDefault();
    speakCurrentWord();
    return;
  }

  if (key === "1") {
    event.preventDefault();
    markLearned();
    return;
  }

  if (key === "2") {
    event.preventDefault();
    markReview();
  }
}

document.addEventListener("keydown", handleStudyKeyboard);
function buildQuizOptions(correctAnswer, answerPool) {
  const options = [correctAnswer].filter(Boolean);
  const uniquePool = [...new Set(answerPool.filter(Boolean))].filter(option => option !== correctAnswer);

  while (options.length < 4 && uniquePool.length > 0) {
    const randomIndex = Math.floor(Math.random() * uniquePool.length);
    options.push(uniquePool.splice(randomIndex, 1)[0]);
  }

  return options.sort(() => Math.random() - 0.5);
}
function setQuizMode(mode) {
  currentQuizMode = mode === "vietnamese" ? "vietnamese" : "english";
  document.getElementById("quizModeEnglish")?.classList.toggle("active", currentQuizMode === "english");
  document.getElementById("quizModeVietnamese")?.classList.toggle("active", currentQuizMode === "vietnamese");
  createQuiz();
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

  if (currentQuizMode === "vietnamese") {
    currentAnswer = randomWord.vietnamese;
    const quizPronounce = randomWord.pronounce ? `<small>${escapeHTML(randomWord.pronounce)}</small>` : "";
    quizQuestion.innerHTML = `
      <span class="quiz-prompt">Từ này có nghĩa tiếng Việt là gì?</span>
      <span class="quiz-word-row">
        <span class="quiz-word">${escapeHTML(randomWord.english)}</span>
        <button type="button" class="quiz-sound-button" data-word="${escapeAttribute(randomWord.english)}" onclick="speakWord(this.dataset.word)" aria-label="Nghe phát âm ${escapeAttribute(randomWord.english)}" title="Nghe phát âm">🔊</button>
      </span>
      ${quizPronounce}
    `;

    const options = buildQuizOptions(randomWord.vietnamese, words.map(word => word.vietnamese));
    quizOptions.innerHTML = options.map(option => {
      return `<button type="button" class="quiz-option" data-answer="${escapeAttribute(option)}" onclick="checkAnswer(this.dataset.answer)">${escapeHTML(option)}</button>`;
    }).join("");
    return;
  }

  currentAnswer = randomWord.english;

  const exampleQuestion = createExampleQuestion(randomWord);
  quizQuestion.innerHTML = exampleQuestion
    ? `Điền từ còn thiếu vào câu:<br><span>${exampleQuestion}</span>`
    : `"${escapeHTML(randomWord.vietnamese)}" trong tiếng Anh là gì?`;

  const options = buildQuizOptions(randomWord.english, words.map(word => word.english));

  quizOptions.innerHTML = options.map(option => {
    return `<button type="button" class="quiz-option" data-answer="${escapeAttribute(option)}" onclick="checkAnswer(this.dataset.answer)">${escapeHTML(option)}</button>`;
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
    accountProgress.quizCorrect = quizCorrect;
    saveAccountProgress();
    quizResult.textContent = "Chính xác!";
    quizResult.style.color = "#047857";
  } else {
    quizWrong++;
    accountProgress.quizWrong = quizWrong;
    saveAccountProgress();
    quizResult.textContent = `Sai rồi. Đáp án đúng là: ${currentAnswer}`;
    quizResult.style.color = "#dc2626";
  }

  updateQuizScore();
}

function updateQuizScore() {
  quizScore.textContent = `Đúng ${quizCorrect} / Sai ${quizWrong}`;
}

renderIpaBoard();
initAuthGate();






































