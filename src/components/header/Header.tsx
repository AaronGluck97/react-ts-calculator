import React from "react";
import { FaReact } from "react-icons/fa";
import { SiTypescript } from "react-icons/si";
import styles from './Header.module.scss'

type props = {
    addCalc: () => void,
    count: number
}

function countString(count: number): string {
  
  if (count < 1) 
    return "a";

  const num = count + 1;

  if (num % 100 >= 11 && num % 100 <= 13) {
    return `a ${num}th`;
  }

  switch (num % 10) {
    case 1:
      return `a ${num}st`;
    case 2:
      return `a ${num}nd`;
    case 3:
      return `a ${num}rd`;
    default:
      return `a ${num}th`;
  }
}

const Header: React.FC<props> = ({ addCalc, count }) => {

    return (
        <div className={styles.container}>
            <h1 className={styles.title}> 
                My React <FaReact/> + <SiTypescript/> TypeScript Calculator App
            </h1>
            <button className={styles.add} onClick={addCalc}>Add {countString(count)} Calculator</button>
        </div>
    );
}

export default Header;