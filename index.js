async function translateText() {
  const inputText = document.getElementById("inputText").value;

  if (!inputText) {
    alert("Lütfen bir metin girin.");
    return;
  }

  const arabicTranslation = await translate("tr", "ar", inputText);
  document.getElementById("arabicText").textContent = arabicTranslation;

  const russianTranslation = await translate("tr", "ru", inputText);
  document.getElementById("russianText").textContent = russianTranslation;

  const englishTranslation = await translate("tr", "en", inputText);
  document.getElementById("englishText").textContent = englishTranslation;

  const cinTrans = await translate("tr", "zh", inputText);
  document.getElementById("cinTrans").textContent = cinTrans;

  const korTrans = await translate("tr", "ko", inputText);
  document.getElementById("korTrans").textContent = korTrans;
}

async function translate(sourceLang, targetLang, text) {
  try {
    const response = await fetch(
      `https://api.mymemory.translated.net/get?q=${text}&langpair=${sourceLang}|${targetLang}`
    );
    const data = await response.json();
    return data.responseData.translatedText;
  } catch (error) {
    console.error("Çeviri hatası:", error);
    return "Çeviri başarısız.";
  }
}

function diziTranslate() {
  const ar = [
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
  const ru = [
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
  const ing = [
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
  const cn = [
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
  const isp = [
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
}
