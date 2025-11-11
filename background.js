chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "openTabs") {
    request.urls.forEach(url => {
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        url = "https://" + url;
    }
    chrome.tabs.query({}, tabs => {
        const alreadyOpen = tabs.some(tab => tab.url && tab.url.startsWith(url));
        if (!alreadyOpen) {
            chrome.tabs.create({ url: url });
        }
    });
});
}
});
