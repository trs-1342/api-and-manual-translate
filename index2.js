function diziTranslate() {
  const tr = [
    "merhaba",
    "selam",
    "nasılsın",
    "mantık",
    "kurallar",
    "felsefe",
    "çeviri",
    "kodlama",
    "söz dizimi",
    "düşmanlık",
  ];

  const ar = [
    "مرحبا",
    "تحية",
    "كيف حالك",
    "منطق",
    "قواعد",
    "فلسفة",
    "ترجمة",
    "برمجة",
    "بنية الجملة",
    "عداوة",
  ];

  const ru = [
    "привет",
    "здравствуйте",
    "как дела",
    "логика",
    "правила",
    "философия",
    "перевод",
    "кодирование",
    "синтаксис",
    "враждебность",
  ];

  const ing = [
    "hello",
    "hi",
    "how are you",
    "logic",
    "rules",
    "philosophy",
    "translation",
    "coding",
    "syntax",
    "hostility",
  ];

  const cn = [
    "你好",
    "您好",
    "你好吗",
    "逻辑",
    "规则",
    "哲学",
    "翻译",
    "编码",
    "语法",
    "敌意",
  ];

  const isp = [
    "hola",
    "saludo",
    "¿cómo estás?",
    "lógica",
    "reglas",
    "filosofía",
    "traducción",
    "codificación",
    "sintaxis",
    "hostilidad",
  ];

  return {
    tr,
    ar,
    ru,
    ing,
    cn,
    isp,
  };
}

function translateText() {
  const inputText = document.getElementById("inputText").value;
  const translations = diziTranslate();
  const trArray = translations.tr;

  const index = trArray.indexOf(inputText);

  if (index !== -1) {
    document.getElementById("arT").textContent = translations.ar[index];

    document.getElementById("ruT").textContent = translations.ru[index];

    document.getElementById("enT").textContent = translations.ing[index];

    document.getElementById("cnT").textContent = translations.cn[index];

    document.getElementById("isT").textContent = translations.isp[index];
  } else {
    alert("Girdi kelime bulunamadı. Lütfen başka bir kelime deneyin.");
  }
}
