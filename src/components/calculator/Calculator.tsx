import React from 'react';
import { useCalculatorState } from '../../hooks/useCalculatorState';
import styles from './Calculator.module.scss'
import Display from './display/Display';
import Keypad from './keypad/Keypad';

const Calculator: React.FC = () => {
    const { clicks, display } = useCalculatorState()
    return (
        <div className={styles.container}>
            <Display display={display} />
            <Keypad clicks={clicks} />
        </div>
    );
};

export default Calculator;