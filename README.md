# Open in Unwall.app

![Unwall.app logo](icons/unwall-48.png)

An independent browser extension that opens the current page in a new tab through [Unwall.app](https://unwall.app).

## Install

Download the `open-in-unwall-app-*.zip` package from the [latest release](https://github.com/tomups/unwall-extension/releases/latest). Extract it and select the folder containing `manifest.json`. Firefox and Safari can also load the ZIP directly for a temporary install.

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

On an HTTP or HTTPS page, click **Open in Unwall.app** in the toolbar or extensions menu. The extension uses `activeTab` to read the address when clicked and passes it to Unwall.app, including its query parameters.
