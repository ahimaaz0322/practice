// 【連結 C】透過 HTML 上的 id 抓取對應的元素
const apiKeyInput = document.getElementById('api-key');
const rememberCheckbox = document.getElementById('remember-key');
const articleInput = document.getElementById('article-input');
const analyzeBtn = document.getElementById('analyze-btn');
const resultBox = document.getElementById('result-box');
const copyBtn = document.getElementById('copy-btn');

// 網頁載入時，自動讀取先前儲存在瀏覽器本機的 Gemini API Key
const savedKey = localStorage.getItem('my_gemini_api_key');
if (savedKey) {
  apiKeyInput.value = savedKey;
  rememberCheckbox.checked = true;
}

// 當使用者點擊「開始分析」按鈕時觸發以下動作
analyzeBtn.addEventListener('click', async () => {
  const apiKey = apiKeyInput.value.trim();
  const article = articleInput.value.trim();

  // 檢查是否有漏填
  if (!apiKey || !article) {
    resultBox.textContent = '請先填寫你的 Gemini API Key 與要分析的文章內容！';
    return;
  }

  // 根據勾選狀態決定是否將金鑰存在本機瀏覽器
  if (rememberCheckbox.checked) {
    localStorage.setItem('my_gemini_api_key', apiKey);
  } else {
    localStorage.removeItem('my_gemini_api_key');
  }

  // 更新按鈕與畫面狀態，避免重複點擊
  analyzeBtn.disabled = true;
  analyzeBtn.textContent = 'Gemini 分析中...';
  resultBox.textContent = '正在呼叫 Gemini 閱讀並整理重點，請稍候...';

  try {
    // 呼叫 Google Gemini API (使用最新的 gemini-3.5-flash-lite 模型)
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `你是一位精準的資訊整理助手。請閱讀以下文章，並用繁體中文輸出：\n1. 【一句話總結】\n2. 【三個核心重點】（條列式）\n3. 【建議分類標籤】（3個 #標籤）\n\n文章內容：\n${article}`
              }
            ]
          }
        ]
      })
    });

    const data = await response.json();

    if (response.ok) {
      // 從 Gemini 回傳的 JSON 結構中取出文字並顯示在畫面上
      const aiReply = data.candidates?.[0]?.content?.parts?.[0]?.text;
      resultBox.textContent = aiReply || 'AI 未回傳任何文字內容。';
    } else {
      resultBox.textContent = `API 錯誤：${data.error?.message || '請確認 API Key 是否正確或額度是否足夠'}`;
    }
  } catch (error) {
    resultBox.textContent = `網路連線發生錯誤：${error.message}`;
  } finally {
    // 無論成功或失敗，最後都要把按鈕恢復成可點擊狀態
    analyzeBtn.disabled = false;
    analyzeBtn.textContent = '開始分析';
  }
});

// 監聽「複製結果」按鈕點擊事件
copyBtn.addEventListener('click', async () => {
  const textToCopy = resultBox.textContent;
  if (!textToCopy || textToCopy.startsWith('等待輸入內容')) return;

  await navigator.clipboard.writeText(textToCopy);
  const originalText = copyBtn.textContent;
  copyBtn.textContent = '已複製！';
  setTimeout(() => {
    copyBtn.textContent = originalText;
  }, 1500);
});
