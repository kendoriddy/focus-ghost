// List of distracting websites to track
const DISTRACTING_SITES = ["twitter.com", "x.com"];

// Function to create ghost overlay directly (used as fallback)
function createGhostOverlayDirectly(websiteName) {
  // Remove any existing overlay
  const existingOverlay = document.getElementById("focus-ghost-overlay");
  if (existingOverlay) {
    existingOverlay.remove();
  }

  // Create stylesheet for animations
  const styleSheet = document.createElement("style");
  styleSheet.id = "focus-ghost-styles";
  styleSheet.textContent = `
    @keyframes gradientShift {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-20px) rotate(5deg); }
    }
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }
    @keyframes glow {
      0%, 100% { 
        filter: drop-shadow(0 0 20px rgba(139, 92, 246, 0.6)) 
                drop-shadow(0 0 40px rgba(139, 92, 246, 0.4));
      }
      50% { 
        filter: drop-shadow(0 0 30px rgba(139, 92, 246, 0.8)) 
                drop-shadow(0 0 60px rgba(139, 92, 246, 0.6));
      }
    }
  `;
  document.head.appendChild(styleSheet);

  // Create the overlay container
  const overlay = document.createElement("div");
  overlay.id = "focus-ghost-overlay";

  // Style the overlay with animated gradient background
  overlay.style.cssText = `
    position: fixed !important;
    top: 0 !important;
    left: 0 !important;
    width: 100vw !important;
    height: 100vh !important;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%) !important;
    background-size: 400% 400% !important;
    animation: gradientShift 15s ease infinite !important;
    z-index: 999999999 !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: center !important;
    align-items: center !important;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif !important;
    pointer-events: auto !important;
    cursor: default !important;
  `;

  // Create backdrop blur layer
  const backdrop = document.createElement("div");
  backdrop.style.cssText = `
    position: absolute !important;
    top: 0 !important;
    left: 0 !important;
    width: 100% !important;
    height: 100% !important;
    background: rgba(0, 0, 0, 0.4) !important;
    backdrop-filter: blur(10px) !important;
    -webkit-backdrop-filter: blur(10px) !important;
    z-index: 1 !important;
  `;
  overlay.appendChild(backdrop);

  // Create content container
  const content = document.createElement("div");
  content.style.cssText = `
    position: relative !important;
    z-index: 10 !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    text-align: center !important;
    padding: 2rem !important;
  `;

  // Create ghost emoji
  const ghostEmoji = document.createElement("div");
  ghostEmoji.textContent = "👻";
  ghostEmoji.style.cssText = `
    font-size: 8rem !important;
    margin-bottom: 1.5rem !important;
    animation: float 3s ease-in-out infinite, glow 2s ease-in-out infinite !important;
    line-height: 1 !important;
  `;
  content.appendChild(ghostEmoji);

  // Create the message text
  const message = document.createElement("h1");
  message.textContent = "GO BACK TO WORK, GENIUS";
  message.style.cssText = `
    color: #ffffff !important;
    font-size: clamp(2rem, 6vw, 4rem) !important;
    font-weight: 800 !important;
    text-align: center !important;
    margin: 0 0 3rem 0 !important;
    padding: 0 2rem !important;
    text-shadow: 0 0 20px rgba(255, 255, 255, 0.8), 
                 0 0 40px rgba(255, 255, 255, 0.5), 
                 0 4px 8px rgba(0, 0, 0, 0.3) !important;
    animation: fadeInUp 0.8s ease-out 0.2s both !important;
    letter-spacing: -0.02em !important;
    line-height: 1.1 !important;
  `;
  content.appendChild(message);

  // Create the button
  const button = document.createElement("button");
  button.textContent = "I'm leaving now 🤦‍♂️";
  button.style.cssText = `
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
    color: #ffffff !important;
    border: 2px solid rgba(255, 255, 255, 0.3) !important;
    padding: 1.25rem 3rem !important;
    font-size: 1.25rem !important;
    font-weight: 700 !important;
    border-radius: 50px !important;
    cursor: pointer !important;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
    box-shadow: 0 10px 40px rgba(102, 126, 234, 0.5), 
                0 0 0 0 rgba(102, 126, 234, 0.4) !important;
    position: relative !important;
    overflow: hidden !important;
    letter-spacing: 0.5px !important;
    text-transform: uppercase !important;
    animation: fadeInUp 1s ease-out 0.4s both !important;
  `;

  // Button shine effect
  const buttonShine = document.createElement("div");
  buttonShine.style.cssText = `
    position: absolute !important;
    top: 0 !important;
    left: -100% !important;
    width: 100% !important;
    height: 100% !important;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent) !important;
    transition: left 0.5s !important;
  `;
  button.appendChild(buttonShine);

  // Hover effects for button
  button.addEventListener("mouseenter", () => {
    button.style.transform = "translateY(-3px) scale(1.05)";
    button.style.boxShadow =
      "0 15px 50px rgba(102, 126, 234, 0.7), 0 0 0 8px rgba(102, 126, 234, 0.1)";
    buttonShine.style.left = "100%";
  });
  button.addEventListener("mouseleave", () => {
    button.style.transform = "translateY(0) scale(1)";
    button.style.boxShadow =
      "0 10px 40px rgba(102, 126, 234, 0.5), 0 0 0 0 rgba(102, 126, 234, 0.4)";
    buttonShine.style.left = "-100%";
  });

  // Active state
  button.addEventListener("mousedown", () => {
    button.style.transform = "translateY(-1px) scale(0.98)";
  });
  button.addEventListener("mouseup", () => {
    button.style.transform = "translateY(-3px) scale(1.05)";
  });

  // Close the tab when button is clicked
  button.addEventListener("click", () => {
    chrome.runtime.sendMessage({ action: "closeTab" });
  });

  // Wrap button text in span for z-index
  const buttonText = document.createElement("span");
  buttonText.textContent = "I'm leaving now 🤦‍♂️";
  buttonText.style.cssText = `
    position: relative !important;
    z-index: 1 !important;
  `;
  button.insertBefore(buttonText, buttonShine);

  content.appendChild(button);
  overlay.appendChild(content);
  document.body.appendChild(overlay);

  // Prevent interactions with elements behind the overlay
  overlay.addEventListener("click", (e) => {
    e.stopPropagation();
    e.preventDefault();
  });

  // Prevent scrolling and disable pointer events on body
  document.body.style.overflow = "hidden";
  document.body.style.pointerEvents = "none";
  overlay.style.pointerEvents = "auto";
}

// Map to store timers for each tab
const tabTimers = new Map();

// Helper function to extract domain from URL
function getDomain(url) {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname;
  } catch (e) {
    return null;
  }
}

// Check if a domain is a distracting site
function isDistractingSite(url) {
  const domain = getDomain(url);
  if (!domain) return false;

  return DISTRACTING_SITES.some((distractingDomain) => {
    return (
      domain === distractingDomain || domain.endsWith("." + distractingDomain)
    );
  });
}

// Start tracking a distraction site
function startTracking(tabId, url) {
  // Clear any existing timer for this tab
  stopTracking(tabId);

  const domain = getDomain(url);
  const websiteName = domain || "unknown";

  // Start timer - after 10 seconds, log the message and summon the ghost
  const timerId = setTimeout(async () => {
    console.log(`GHOST SUMMONED on ${websiteName}`);
    tabTimers.delete(tabId);

    // Verify tab still exists and send message to content script
    try {
      const tab = await chrome.tabs.get(tabId);
      if (tab && tab.url && isDistractingSite(tab.url)) {
        // Try sending message to content script first
        try {
          await chrome.tabs.sendMessage(tabId, {
            action: "summonGhost",
            website: websiteName,
          });
        } catch (error) {
          // If message fails, inject the overlay creation code directly as fallback
          console.log(
            "Could not send message, injecting overlay directly:",
            error.message
          );
          try {
            await chrome.scripting.executeScript({
              target: { tabId: tabId },
              func: createGhostOverlayDirectly,
              args: [websiteName],
            });
          } catch (injectError) {
            console.log("Could not inject overlay:", injectError.message);
          }
        }
      }
    } catch (error) {
      // Tab doesn't exist anymore
      console.log("Tab no longer exists:", error.message);
    }
  }, 10000); // 10 seconds for testing

  tabTimers.set(tabId, timerId);
  console.log(`Started tracking ${websiteName} (tab ${tabId})`);
}

// Stop tracking a tab
function stopTracking(tabId) {
  const timerId = tabTimers.get(tabId);
  if (timerId) {
    clearTimeout(timerId);
    tabTimers.delete(tabId);
    console.log(`Stopped tracking tab ${tabId}`);
  }
}

// Handle tab updates (when URL changes or page loads)
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  // Only process when the page has finished loading
  if (changeInfo.status === "complete" && tab.url) {
    if (isDistractingSite(tab.url)) {
      startTracking(tabId, tab.url);
    } else {
      stopTracking(tabId);
    }
  }
});

// Handle tab activation (when user switches to a different tab)
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  try {
    const tab = await chrome.tabs.get(activeInfo.tabId);
    if (tab.url) {
      if (isDistractingSite(tab.url)) {
        startTracking(tab.id, tab.url);
      } else {
        stopTracking(tab.id);
      }
    }
  } catch (error) {
    // Tab might not exist
    console.log("Error getting tab:", error.message);
  }
});

// Handle tab removal (clean up timers when tabs are closed)
chrome.tabs.onRemoved.addListener((tabId) => {
  stopTracking(tabId);
});

// Handle messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "closeTab" && sender.tab) {
    chrome.tabs.remove(sender.tab.id);
    sendResponse({ success: true });
  }
  return true;
});
