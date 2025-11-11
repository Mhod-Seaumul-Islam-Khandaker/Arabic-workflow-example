document.getElementById("openTabs").addEventListener("click", () => {
// This code opens multiple tabs with predefined URLs when the button is clicked

  const urls = [
    "https://tafsir.app/",
    "https://translate.google.com/?sl=bn&tl=en&op=translate",
    "https://www.almaany.com/ar/dict/ar-ar/"
  ];
  chrome.runtime.sendMessage({ action: "openTabs", urls });
});
