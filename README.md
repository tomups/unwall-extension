# Open in Unwall

A Vivaldi extension that opens the current page in the [Unwall reader](https://unwall.app) in a new tab.

## Install

1. Clone this repository or download it from **Code → Download ZIP** and extract it.
2. In Vivaldi, open `vivaldi://extensions` and turn on **Developer mode**.
3. Choose **Load unpacked** and select the folder containing `manifest.json`.
4. Open an article and click **Open in Unwall** in the extension toolbar.

The button works on HTTP and HTTPS pages. Clicking it sends the page address, including its query parameters, to Unwall. The extension uses `activeTab` to read the address when clicked.
