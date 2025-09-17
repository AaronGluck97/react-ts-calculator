import { useEffect, useState } from "react";
import type { KeyClicks, Op } from "../types";

type CalcState = {
    current: string;
    previous: string | null;
    op: Op | null;
    overwrite: boolean;
    error: boolean;
};

type HookReturn = {
    clicks: KeyClicks,
    display: string
}

const tooLong = 12;

function isTooLong(display: string) : boolean {
    return display.replace('.', '').replace('-', '').length >= tooLong;
}

function trim(n: number): string {
    if (!isFinite(n)) {
        return "Error";
    }

    const result = String(Number(n.toFixed(tooLong-1)));

    if (isTooLong(result)) {
        return result.slice(0, tooLong+1);
    }

    return result;
}

function compute(leftString: string, rightString: string, op: Op): string {
    const leftVal = parseFloat(leftString || "0");
    const rightVal = parseFloat(rightString || "0");
    switch (op) {
        case "+": 
            return trim(leftVal + rightVal);
        case "-": 
            return trim(leftVal - rightVal);
        case "*": 
            return trim(leftVal * rightVal);
        case "/": 
            return rightVal === 0 ? "Error" : trim(leftVal / rightVal);
        default:
            return "Error";

    }
}

export function useCalculatorState(initial: string = "0") : HookReturn {
    const [state, setState] = useState<CalcState>({
        current: initial,
        previous: null,
        op: null,
        overwrite: true,
        error: false,
    });
    useEffect(() => {
        setState({
            current: initial,
            previous: null,
            op: null,
            overwrite: true,
            error: false,
        });
    }, [initial]);


    function onNumClick(digit: string) {
        if ((digit === '0' && state.current === '0')) {
            return
        }
        if (state.overwrite) {
            setState(s => ({ ...s, current: digit, overwrite: false }));
            return;
        }
        if (isTooLong(state.current)) {
            return
        }

        setState(s => ({ ...s, current: s.current + digit }));
    }

    function onDecimalClick() {
        if (state.current.includes('.') || isTooLong(state.current)) {
            return;
        }
        setState(s => ({ ...s, current: s.current + '.', overwrite: false }));

    }

    function onNegPosClick() {
        setState(s => ({
            ...s,
            current: s.current === "0" || s.error ? "0" : (s.current.startsWith("-") ? s.current.slice(1) : "-" + s.current),
            overwrite: s.current === "0" || s.error,
            error: false,
        }));
    }

    function onBackspaceClick() {
        if (state.error || (state.current.length == 1 || (state.current.startsWith("-") && state.current.length == 2))) {
            setState(s => ({
                ...s,
                current: '0',
                overwrite: true,
                error: false,
            }));
            return;
        }
        setState(s => ({
            ...s,
            current: s.current.slice(0, -1),
            overwrite: false,
        }));
    }

    function onClearClick() {
        setState({ current: "0", previous: null, op: null, overwrite: true, error: false });
    }

    function onOpClick(next: Op) {

        if (!state.previous) {
            setState(s => ({
                ...s,
                previous: s.current,
                overwrite: true,
                op: next
            }));
            return;
        }
        if (!state.op) {
            return
        }

        const result = compute(state.previous, state.current, state.op);
        setState({
            current: result,
            previous: result === "Error" ? null : result,
            op: result === "Error" ? null : next,
            overwrite: true,
            error: result === "Error",
        });

    }

    function onEqualsClick() {
        if (state.error || !state.op || !state.previous) {
            return
        }

        const result = compute(state.previous, state.current, state.op);
        setState({
            current: result,
            previous: null,
            op: null,
            overwrite: true,
            error: result === "Error",
        });
    }

    return {
        clicks: {
            onNumClick,
            onDecimalClick,
            onNegPosClick,
            onBackspaceClick,
            onClearClick,
            onOpClick,
            onEqualsClick
        },
        display: state.current
    };
}