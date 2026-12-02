import { ReconnectingWSProvider } from "./use_reconnecting_ws";
import { GamepadUi } from "./gamepad_ui";
import { Connection } from "./connection";
import { NameChanger } from "./name_changer";
import { LEDs } from "./led";

import "./index.css";

export function App() {
  return (
    <div className="h-screen w-screen relative">
      <ReconnectingWSProvider>
        <Connection/>
        <NameChanger/>
        <LEDs/>
        <GamepadUi/>
      </ReconnectingWSProvider>
    </div>
  );
}

export default App;
