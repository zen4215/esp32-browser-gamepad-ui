import { useReconnectingWS } from "./use_reconnecting_ws"
import { AltaraProvider, ConnectionBar } from "@altara/core"
import "@altara/core/styles.css"

export function Connection() {
    const socket = useReconnectingWS()

    return (
        <div className="p-1 w-full absolute">
            <AltaraProvider>
                <ConnectionBar status={socket.connected ? "connected" : "disconnected"} url={socket.server_url} />
            </AltaraProvider>
        </div>
    )
}
