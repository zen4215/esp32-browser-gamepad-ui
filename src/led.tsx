import { useReconnectingWS } from "./use_reconnecting_ws"

type LEDprop = {
    state: number
}

function LED(prop: LEDprop) {
    const colorcode: Record<number, string> = {
        0b00: "#6272a4",
        0b01: "#ff5555",
        0b10: "#8be9fd",
        0b11: "#50fa7b"
    }

    return (
        <div className="aspect-square rounded-[50%] h-full mx-2" style={
            {
                backgroundColor: colorcode[prop.state]
            }
        } />
    )
}

export function LEDs() {
    const socket = useReconnectingWS();

    return (
        <div className="absolute top-1/3 h-1/20 w-full flex justify-center">
            <LED state={(socket.last_response >> 6) & 0b11} />
            <LED state={(socket.last_response >> 4) & 0b11} />
            <LED state={(socket.last_response >> 2) & 0b11} />
            <LED state={(socket.last_response >> 0) & 0b11} />
        </div>
    )
}
