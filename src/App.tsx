import { useState } from 'react'
import './App.css'
import MainTable from './MainTable'
import SubTable from '../src/SubTable'
import 'bootstrap-icons/font/bootstrap-icons.css'
import '../src/style/mainTable.css'


function App() {
  const [fixedTotal, setFixedTotal] = useState(0)
  const [varaiableTotal, setVariableTotal] = useState(0) 
  const [showTable, setShowTable] = useState(false) 

  const expenses = [
        {
            "type": "fixed",
            "description": "Rent",
            "amount": 1200
        },
        {
            "type": "fixed",
            "description": "Phone Bill",
            "amount": 50
        },
        {
            "type": "fixed",
            "description": "Transportation",
            "amount": 150
        },
        {
            "type": "variable",
            "description": "Groceries",
            "amount": 350
        },
        {
            "type": "variable",
            "description": "Dining Out",
            "amount": 150
        },
        {
            "type": "variable",
            "description": "Snacks",
            "amount": 100
        },
        {
            "type": "variable",
            "description": "Personal Care",
            "amount": 60
        },
  ]

  const groceries = [
  {
    description: "Meat",
    amount: 12.50
  },
  {
    description: "Vegetables",
    amount: 8.20
  },
  {
    description: "Fruit",
    amount: 6.80
  },
  {
    description: "Milk & Dairy",
    amount: 5.40
  },
  {
    description: "Bread & Bakery",
    amount: 3.90
  },
  {
    description: "Rice & Pasta",
    amount: 4.60
  }
]


  const fixedExpenses = expenses.filter(e => e.type === 'fixed')
  const variableExpenses = expenses.filter(e => e.type === 'variable')


  return (
    <>
      <h1> BUDGET TRACKER</h1>
      <h2>JANUARY: {fixedTotal + varaiableTotal}€</h2>

      <div className='tables'>
        <div onClick={() => setShowTable(true)}>
          <div className='table-title'>
            <i className="bi bi-stars"></i>
            <p>FIXED EXPENSES</p>
            <i className="bi bi-stars"></i>
          </div>
          <MainTable 
            expenses={fixedExpenses} 
            onTotalChange={setFixedTotal}
            variant='fixed'
          />
        </div>

        <div>
          <div className='table-title'>
            <i className="bi bi-stars"></i>
            <p>VARIABLE EXPENSES</p>
            <i className="bi bi-stars"></i>
          </div>
          <MainTable 
              expenses={variableExpenses} 
              onTotalChange={setVariableTotal}
              variant='variable'
            />
        </div>
      </div>

      <SubTable groceries={groceries}/>
    </>
  )
}

export default App
