import { Gamepad } from "@rbuljan/gamepad";
import { useReconnectingWS } from "./use_reconnecting_ws";
import { useEffect, useRef } from "react";

export function GamepadUi() {
    const socket = useReconnectingWS();

    const intervalTimerRef = useRef<NodeJS.Timeout | null>(null);


    // datas
    // i8 rs_x, i8 rs_y, i8 ls_x, i8 ls_y, b2 dpad, b4 buttons(a, b, x, y) = 5 byte

    const state_binary = useRef(new Int8Array([0, 0, 0, 0, 0]).buffer);
    const state_view = useRef(new Int8Array(state_binary.current));

    useEffect(() => {
        const ui = new Gamepad([
            {
                id: "rstick",
                type: "joystick",
                parent: "#ui",
                position: {
                    right: "35%",
                    bottom: "35%",
                },
                radius: 55,
                onInput() {
                    const size = this.value;
                    const theta = this.angle;

                    state_view.current[0] = 128 * size * Math.cos(theta) * 1;
                    state_view.current[1] = 128 * size * Math.sin(theta) * -1;

                    // console.log(state_view.current);
                },
            },
            {
                id: "lstick",
                type: "joystick",
                parent: "#ui",
                position: {
                    left: "35%",
                    bottom: "35%",
                },
                radius: 55,
                onInput() {
                    const size = this.value;
                    const theta = this.angle;

                    state_view.current[2] = 128 * size * Math.cos(theta) * 1;
                    state_view.current[3] = 128 * size * Math.sin(theta) * -1;

                    // console.log(state_view.current);
                },
            },
            {
                id: "ldpad",
                type: "dpad",
                parent: "#ui",
                position: {
                    left: "15%",
                    top: "35%",
                },
                radius: 70,
                onInput() {
                    const current = state_view.current[4] ? state_view.current[4] : 0;
                    const dir = this.direction;
                    const pressed = this.value == 1;

                    state_view.current[4] = (current & 0xf0) | (pressed ? dir + 1 : 0);
                },
            },
            {
                id: "b-x",
                type: "button",
                parent: "#ui-buttons",
                position: {
                    right: "50%",
                    top: "15%",
                },
                radius: 25,
                text: "X",
                onInput() {
                    const current = state_view.current[4] ? state_view.current[4] : 0;

                    // state_view.current[4] = (current & (0xf0 | 0b1101)) | (this.value << 1);
                    state_view.current[4] = (current & 0b10111111) | (this.value << (2 + 4));

                    // console.log(state_binary.current);
                },
            },
            {
                id: "b-a",
                type: "button",
                parent: "#ui-buttons",
                position: {
                    right: "15%",
                    top: "50%",
                },
                radius: 25,
                text: "A",
                onInput() {
                    const current = state_view.current[4] ? state_view.current[4] : 0;

                    state_view.current[4] = (current & 0b11101111) | (this.value << (0 + 4));

                    // console.log(state_binary.current);
                },
            },
            {
                id: "b-b",
                type: "button",
                parent: "#ui-buttons",
                position: {
                    right: "50%",
                    top: "85%",
                },
                radius: 25,
                text: "B",
                onInput() {
                    const current = state_view.current[4] ? state_view.current[4] : 0;

                    // state_view.current[4] = (current & (0xf0 | 0b1011)) | (this.value << 2);
                    state_view.current[4] = (current & 0b11011111) | (this.value << (1 + 4));

                    // console.log(state_binary.current);
                },
            },
            {
                id: "b-y",
                type: "button",
                parent: "#ui-buttons",
                position: {
                    right: "85%",
                    top: "50%",
                },
                radius: 25,
                text: "Y",
                onInput() {
                    const current = state_view.current[4] ? state_view.current[4] : 0;

                    // state_view.current[4] = (current & (0xf0 | 0b1110)) | (this.value << 0);
                    state_view.current[4] = (current & 0b01111111) | (this.value << (3 + 4));

                    // console.log(state_binary.current);
                },
            },
        ]);

        intervalTimerRef.current = setInterval(() => {
            socket.send(state_binary.current);
        }, 20);

        return () => {
            ui.destroy();
            clearInterval(intervalTimerRef.current);
        }
    }, []);

    return(
        <div id="ui" className="h-full w-full absolute">
            <div className="h-full w-full relative">
                <div id="ui-buttons" className="aspect-square min-h-2/5 absolute right-1/20 top-1/6"/>
            </div>
        </div>
    )
}
