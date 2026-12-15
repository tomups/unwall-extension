# Open in Unwall.app

![Unwall.app logo](icons/unwall-48.png)

An independent browser extension that opens the current page in the same tab through [Unwall.app](https://unwall.app).

## Install

Download the ZIP for your browser from the [latest release](https://github.com/tomups/unwall-extension/releases/latest).

- `open-in-unwall-app-chromium-*.zip` for Vivaldi, Chrome, Chromium, Brave, Edge, and Opera.
- `open-in-unwall-app-firefox-safari-*.zip` for Firefox and Safari.

| Browser | Installation |
| --- | --- |
| Vivaldi (desktop) | Open `vivaldi://extensions`, enable **Developer mode**, and drag the ZIP from your file manager onto the page. |
| Chrome and Chromium | Open `chrome://extensions`, enable **Developer mode**, and drag the ZIP from your file manager onto the page. |
| Brave | Open `brave://extensions`, enable **Developer mode**, and drag the ZIP from your file manager onto the page. |
| Microsoft Edge | Open `edge://extensions`, enable **Developer mode**, and drag the ZIP from your file manager onto the page. |
| Opera | Open `opera://extensions`, enable **Developer mode**, and drag the ZIP from your file manager onto the page. |
| Firefox | Open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on**, and select the ZIP. Firefox removes temporary add-ons on restart. |
| Safari on macOS | Enable **Show features for web developers** in **Safari → Settings → Advanced**. In the **Developer** tab, choose **Add Temporary Extension** and select the ZIP. [Apple’s Safari installation guide](https://developer.apple.com/documentation/safariservices/running-your-safari-web-extension) |

To use **Load unpacked**, extract the ZIP and select the folder containing `manifest.json`. To update an extension installed this way, replace the files in that folder and click **Reload** on the extensions page. If you installed by dropping the ZIP onto a Chromium browser’s extensions page, remove the old copy before dropping the new ZIP.

The Firefox build requires Firefox 121 or later.

- On Vivaldi for Android, open **Manage Extensions** and enable **Developer mode**. If your device supports dragging files between apps, open your file manager alongside Vivaldi in split screen and drag the ZIP onto the extensions page. You can also choose **Load unpacked**. [Vivaldi’s Android guide](https://help.vivaldi.com/android/android-tools/extensions-on-android/)
- Permanent Firefox installs and standard Firefox for Android installs require a Mozilla-signed package. [Mozilla’s signing guide](https://extensionworkshop.com/documentation/publish/signing-and-distribution-overview/)
- Safari on iOS requires packaging the extension with an iOS app. [Apple’s packaging guide](https://developer.apple.com/documentation/safariservices/packaging-a-web-extension-for-safari)

## Use

On an HTTP or HTTPS page, click **Open in Unwall.app** in the toolbar or extensions menu. The extension uses `activeTab` to read the address when clicked and passes it to Unwall.app, including its query parameters.
