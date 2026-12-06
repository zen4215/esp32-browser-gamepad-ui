# esp32-browser-gamepad-ui

[GitHub Pages](https://zen4215.github.io/esp32-browser-gamepad-ui)

ESP32にスマートフォンのブラウザからゲームパッドっぽいUIで操作を与えます。

- Bluetooth Classic PS4 Controllerの置き換え。(Bluetooth Classicに対応しているESP32無印だけでなく、S3やC3でも利用可能です)
- mDNSによるアクセス。IPアドレスを覚える必要はありません。
- 消灯、赤、青、緑の4状態のLED4つによる状態表示。

## Usage

ESP32をアクセスポイントとする場合、アクセスポイントにアクセスし、`http://<hostname>.local/ui`(hostnameは設定による)にアクセスし、Change serverにhostnameを入力して接続してください。

ESP32とスマートフォンを同じWiFiにアクセスして使う場合、[GitHub Pagesにデプロイされたページ](https://zen4215.github.io/esp32-browser-gamepad-ui)にアクセスし、Change serverにhostnameを入力して接続してください。

接続状態は左上に表示されます。もし接続できない場合、接続しているWiFiは一致するか、上部に表示されるURL(`ws://<hostname>.local/gamepad-server`)があっているか確認してください。

例えばhostnameがtamaでESP32をアクセスポイントとする場合、UIは`http://tama.local/ui`、上部に表示されるべきURLは`ws://tama.local/gamepad-server`となります。

## Acknowledgement

This software uses OSS. I gratefully acknowledge the contributions of their respective authors and communities.

- [Bun](https://bun.com/)
- [React](https://ja.react.dev/)
- [TailwindCSS](https://tailwindcss.com/)
- [shadcn/ui](https://www.shadcn.net/)
- [@rbuljan/gamepad](https://www.npmjs.com/package/@rbuljan/gamepad)
- [Altara](https://www.usealtara.dev/)
- [reconnecting-websocket](https://github.com/joewalnes/reconnecting-websocket)
