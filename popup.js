document.getElementById("startBtn").addEventListener("click", async () => {
  const name = document.getElementById("playlistName").value.trim();
  if (!name) return alert("Please enter the playlist name.");

  const statusDiv = document.getElementById("status");
  statusDiv.textContent = "Running... check Console (F12)";
  statusDiv.style.color = "blue";

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.scripting.executeScript(
    {
      target: { tabId: tab.id },
      files: ["cloner.js"],
    },
    () => {
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: (n) => window.startFinalCloner(n),
        args: [name],
      });
    },
  );
});
