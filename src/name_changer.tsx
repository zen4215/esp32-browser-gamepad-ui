import { useRef, useState } from "react"
import { Button } from "./components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./components/ui/dialog"
import { Textarea } from "./components/ui/textarea"
import { useReconnectingWS } from "./use_reconnecting_ws"

export function NameChanger() {
    const socket = useReconnectingWS()

    const tmp_server_name = useRef("")

    // どのようにdialogを閉じても名前を更新するため_setDialogOpenでなくdialogControlを使用
    const [dialog_open, _setDialogOpen] = useState(false)
    const dialogControl = (open: boolean) => {
        if (!open) socket.setServerName(tmp_server_name.current)

        _setDialogOpen(open)
    }

    return (
        <div className="absolute top-1/8 z-10 w-full text-center touch-auto">

            <Dialog open={dialog_open} onOpenChange={dialogControl}>
                <DialogTrigger asChild>

                    {/* trigger button */}
                    <Button className="bg-[#181a1b] font-light rounded-xs">change server</Button>

                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>

                        {/* title */}
                        <DialogTitle>new server name</DialogTitle>

                    </DialogHeader>

                    {/* textarea */}
                    <Textarea
                        onChange={(event) => {
                            // 変更中、tmp_server_nameを入力済みの名前で逐次更新
                            tmp_server_name.current = event.target.value
                        }}
                        onKeyDown={(event) => {
                            if (event.nativeEvent.isComposing) return

                            // enter keyのみの押下で入力終了
                            if (event.key === "Enter" && !event.shiftKey) {
                                event.preventDefault()

                                dialogControl(false)
                            }
                        }}
                    ></Textarea>

                    <DialogFooter>

                        {/* close button */}
                        <Button onClick={() => dialogControl(false)}>connect</Button>

                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}
