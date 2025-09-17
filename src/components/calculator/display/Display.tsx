import React from 'react';
import style from './Display.module.scss';

type display = {
    display: string
}

const Display : React.FC<display> = ({display}) => {
    return (
        <div className= {style.displayContainer}>
            <p className={style.display}>{display}</p>
        </div>
    );
}

export default Display;