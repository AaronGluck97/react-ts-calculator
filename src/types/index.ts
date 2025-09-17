export type Op = "+" | "-" | "*" | "/";

export type KeyClicks = {
    onNumClick: (digit: string) => void;
    onDecimalClick: () => void;
    onNegPosClick: () => void;
    onBackspaceClick: () => void;
    onClearClick: () => void;
    onOpClick: (next: Op) => void;
    onEqualsClick: () => void;
}