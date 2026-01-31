window.startFinalCloner = async function (targetName) {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const normalize = (str) =>
    str ? str.toLowerCase().replace(/\s+/g, " ").trim() : "";
  const cleanTarget = normalize(targetName);

  console.clear();
  console.log(
    `%c 🚀 STARTING FINAL CLONER for "${targetName}"`,
    "color: white; background: green; font-size: 14px; padding: 5px;",
  );

  // --- 1. SCROLL TO LOAD ALL VIDEOS ---
  console.log("⬇️ Scrolling to load full playlist...");
  let lastHeight = 0;
  while (true) {
    let currentHeight = document.documentElement.scrollHeight;
    if (lastHeight === currentHeight) break; // Stop if height hasn't changed
    lastHeight = currentHeight;
    window.scrollTo(0, currentHeight);
    await sleep(2000); // Wait for load
  }
  window.scrollTo(0, 0); // Go back to top
  console.log("✅ Scrolling complete.");

  // --- 2. PROCESS VIDEOS ---
  const allVideos = document.querySelectorAll("ytd-playlist-video-renderer");
  console.log(`📹 Found ${allVideos.length} videos.`);

  for (let i = 0; i < allVideos.length; i++) {
    const video = allVideos[i];
    const title =
      video.querySelector("#video-title")?.textContent.trim() || "Unknown";
    console.log(`\nProcessing [${i + 1}/${allVideos.length}]: ${title}`);

    video.scrollIntoView({ behavior: "smooth", block: "center" });
    await sleep(500);

    try {
      // A. Open Menu
      const menuBtn =
        video.querySelector('button[aria-label="Action menu"]') ||
        video.querySelector("yt-icon-button.dropdown-trigger");
      if (!menuBtn) {
        console.warn("   ⚠️ No menu button found");
        continue;
      }

      menuBtn.click();
      await sleep(800);

      // B. Click "Save to playlist"
      // Using the robust text-find method that worked for you
      const items = Array.from(
        document.querySelectorAll(
          "ytd-menu-service-item-renderer, tp-yt-paper-item",
        ),
      );
      const saveBtn = items.find((item) =>
        item.textContent.includes("Save to playlist"),
      );

      if (!saveBtn) {
        console.warn("   ⚠️ 'Save to playlist' not found");
        document.body.click(); // Close menu
        continue;
      }
      saveBtn.click();
      await sleep(2000); // Wait for popup

      // C. Find the Playlist (Using your "View Model" Fix)
      // We search for the row wrapper that contains the title
      const optionRows = Array.from(
        document.querySelectorAll("yt-list-item-view-model"),
      );
      let found = false;

      for (const row of optionRows) {
        const titleEl = row.querySelector(".yt-list-item-view-model__title");
        if (titleEl) {
          const rowTitle = normalize(titleEl.textContent);

          if (rowTitle.includes(cleanTarget)) {
            found = true;

            // Check if already selected?
            // In this new UI, checking "selected" status is hard (often just an icon change).
            // Strategy: We click it.
            // IF we accidentally remove it, a Toast notification appears "Removed from...".
            // Use your eyes for the first few to ensure it's adding, not removing.

            // Attempt to click the interaction area
            row.click();
            console.log(`   ✅ CLICKED target playlist`);

            // Wait a moment for action to register
            await sleep(1000);
            break;
          }
        }
      }

      if (!found) {
        console.error(`   ❌ Playlist "${targetName}" not found in list.`);
      }

      // D. Close Popup (Click background/body)
      document.body.click();
      await sleep(1000);
    } catch (e) {
      console.error(`   ❌ Error: ${e.message}`);
      document.body.click(); // Emergency reset
      await sleep(1000);
    }
  }
  alert("🎉 Playlist Cloning Complete!");
};
