import { createContext, useContext, useEffect, useRef, useState } from "react"
import ReconnectingWebSocket from "reconnecting-websocket"

type ReconnectingWSContextType = {
    connected: boolean
    send: (msg: ArrayBuffer) => void
    setServerName: (name: string) => void
    server_url: string
    last_response: number
}

const ReconnectingWSContext = createContext<ReconnectingWSContextType | null>(null)

export function ReconnectingWSProvider({
    children
}: {
    children: React.ReactNode
}) {
    const ws = useRef<ReconnectingWebSocket | null>(null)

    const [connected, setConnected] = useState(false)

    const [server_url, setUrl] = useState("")

    const [last_response, setResponse] = useState(0)


    useEffect(() => {
        return () => {
            ws.current?.close()
        }
    }, [])

    const send = (msg: ArrayBuffer) => {
        if (ws.current?.readyState !== WebSocket.OPEN) return
        ws.current.send(msg)
    }

    const setServerName = (name: string) => {
        const url = "ws://" + name + ".local" + "/gamepad-server"

        setUrl(url)

        ws.current?.close()

        const socket = new ReconnectingWebSocket(url)
        ws.current = socket

        socket.binaryType = "arraybuffer"

        socket.onopen = () => {
            setConnected(true)
        }

        socket.onclose = () => {
            setConnected(false)
        }

        socket.onmessage = (e) => {
            const view = new Uint8Array(e.data)

            if (view[0]) setResponse(view[0])
        }
    }

    return (
        <ReconnectingWSContext.Provider value={{ connected, send, setServerName, server_url, last_response }}>
            {children}
        </ReconnectingWSContext.Provider>
    )
}

export function useReconnectingWS() {
    const context = useContext(ReconnectingWSContext)

    if (!context) {
        throw new Error(
            "useReconnectingWS must be used inside ReconnectingWSProvider"
        )
    }

    return context
}
