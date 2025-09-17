import React from "react";
import styles from "./Keypad.module.scss"
import type { KeyClicks, Op } from "../../../types";

type keypadProps = {
    clicks: KeyClicks
}

const keys = [
    '7', '8', '9', '+',
    '4', '5', '6', '-',
    '1', '2', '3', '*',
    '-/+', '0', '.', '/',
    '<', 'C', '='
];

const Keypad: React.FC<keypadProps> = ({ clicks }) => {

    function getKeyUtils(key: string ): { click: () => void; style: string } {
        switch (key) {
            case 'C':
                return { click: clicks.onClearClick, style: styles.clear };
            case '-/+':
                return { click: clicks.onNegPosClick, style: styles.num };
            case '<':
                return { click: clicks.onBackspaceClick, style: styles.clear };
            case '=':
                return { click: clicks.onEqualsClick, style: styles.equals };
            case '.':
                return { click: clicks.onDecimalClick, style: styles.num };
            case '+':
            case '-':
            case '*':
            case '/':
                return { click: () => clicks.onOpClick(key as Op), style: styles.op };
            default:
                return { click: () => clicks.onNumClick(key), style: styles.num };
        }
    }


    return (
        <div className={styles.keyContainer}>
            <div className={styles.keypad}>
                {
                    keys.map((key, index) => {
                        const { click, style } = getKeyUtils(key)
                        return (
                            <button
                                key={index}
                                onClick={click}
                                className={`${styles.key} ${style}`}
                            >{key}</button>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default Keypad;