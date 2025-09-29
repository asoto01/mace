document.getElementById('launchAutomation').addEventListener('click', () => {
  console.log("Popup button clicked. Attempting to inject script...");
  chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      files: ['custom_script.js']
    }, () => {
      console.log("Script injection command sent.");
      if (chrome.runtime.lastError) {
        console.error("Script injection error:", chrome.runtime.lastError.message);
      }
    });
  });
});

