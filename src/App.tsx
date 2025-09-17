import { useRef, useState } from 'react'
import styles from './App.module.scss'
import Calculator from './components/calculator/Calculator'
import Header from './components/header/Header'

function App() {
  const calculatorId = useRef(1);
  const [calculators, setCalculators] = useState([calculatorId.current++]);

  const addCalculator = () => setCalculators([...calculators, calculatorId.current++]);
  const removeCalculator = (id: number) => setCalculators(calculators.filter((_id) => id !== _id));

  return (
    <div className={styles.app}>
      <Header addCalc={addCalculator} count={calculators.length} />
      <div className={styles.calcContainer} >
        {
          calculators.map((id) => {
            return (
              <div className={styles.calcWrapper} key={id}>
                <button
                  className={styles.remove}
                  title='close'
                  onClick={() => { removeCalculator(id) }}
                >
                  &times;
                </button>
                <Calculator />
              </div>

            )
          })
        }
      </div>

    </div>
  )
}

export default App
