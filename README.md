# Local Instagram Follow Analyzer

A 100% local, privacy-first Chrome extension to analyze Instagram followers and following lists.
All data is stored locally on your device in `chrome.storage.local` and never leaves your browser.

## Installation

1. Clone or download this repository.
2. Open Chrome and navigate to `chrome://extensions`.
3. Enable **Developer mode** in the top right corner.
4. Click **Load unpacked** and select the folder containing this extension (the root directory where `manifest.json` is located).

## Usage Flow

1. Open [Instagram](https://www.instagram.com/) and navigate to your profile.
2. Click the extension icon to open the popup.
3. Select **Capture Followers**.
4. On Instagram, click your "Followers" list and scroll to load all the users. The extension will passively capture the loaded data.
5. In the extension popup, switch to **Capture Following**.
6. Close the Followers modal on Instagram, click your "Following" list, and scroll through to the bottom.
7. Open the extension popup again and click **Compare**.
8. View the results (Not Following Back, Mutual, Fans) and use the search bar to filter by username.
9. (Optional) Click **Export CSV** or **Export JSON** to save the full comparison results to your computer. Both exports include all three categories.
10. Click **Reset** to clear all captured data from your browser storage once you are finished.
