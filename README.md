# Open in Unwall

![Unwall logo](icons/unwall-48.png)

Click the toolbar button to open the current page in the [Unwall reader](https://unwall.app) in a new tab. This independent extension uses [Unwall’s favicon](https://unwall.app/favicon.svg) for its icons.

## Install

Clone this repository or download it from **Code → Download ZIP** and extract it. Use the folder containing `manifest.json`.

| Browser | Installation |
| --- | --- |
| Vivaldi | Open `vivaldi://extensions`, enable **Developer mode**, and choose **Load unpacked**. |
| Chrome and Chromium | Open `chrome://extensions`, enable **Developer mode**, and choose **Load unpacked**. |
| Brave | Open `brave://extensions`, enable **Developer mode**, and choose **Load unpacked**. |
| Microsoft Edge | Open `edge://extensions`, enable **Developer mode**, and choose **Load unpacked**. |
| Opera | Open `opera:extensions`, enable **Developer mode**, and choose **Load unpacked**. |
| Firefox | Open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on**, and select `manifest.json`. Firefox removes temporary add-ons on restart. |
| Safari on macOS | Enable **Show features for web developers** in **Safari → Settings → Advanced**. In the **Developer** tab, choose **Add Temporary Extension** and select the extension folder. [Apple’s Safari installation guide](https://developer.apple.com/documentation/safariservices/running-your-safari-web-extension) |

The shared manifest requires Chromium 121 or later and Firefox 121 or later. If the extension is already installed, use the reload button on its extensions page to pick up the update.

- On Vivaldi for Android, open **Manage Extensions**, enable **Developer mode**, and choose **Load unpacked**. [Vivaldi’s Android guide](https://help.vivaldi.com/android/android-tools/extensions-on-android/)
- Permanent Firefox installs and standard Firefox for Android installs require a Mozilla-signed package. [Mozilla’s signing guide](https://extensionworkshop.com/documentation/publish/signing-and-distribution-overview/)
- Safari on iOS requires packaging the extension with an iOS app. [Apple’s packaging guide](https://developer.apple.com/documentation/safariservices/packaging-a-web-extension-for-safari)

## Use

On an HTTP or HTTPS page, click **Open in Unwall** in the toolbar or extensions menu. The extension uses `activeTab` to read the address when clicked and passes it to Unwall, including its query parameters.
