import { useEffect } from 'react'
import ExpensesRow from './ExpensesRow'
import '../src/style/mainTable.css'

interface Expenses {
  type: string,
  description: string,
  amount: number
}

interface ExpensesProps{
    expenses: Expenses[]
    onTotalChange: (total: number) => void
    variant: 'fixed' | 'variable'
}

export default function MainTable({ expenses, onTotalChange, variant }: ExpensesProps) {

    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0)

    useEffect(() => {
        onTotalChange(total)
    }, [total, onTotalChange])

  return (
    <>
        <div className={`table ${variant}`}>
            <table className='row-header'>
                <thead>
                    <tr className='row-title'>
                        <th>Description</th>
                        <th>Amount (€)</th>
                    </tr>
                </thead>

                <tbody>
                    {expenses.map((expense) => (
                        <tr
                            className='row'
                            key={expense.description}>
                            <ExpensesRow 
                                description={expense.description} 
                                amount={expense.amount}
                            />
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        <h3>Total: {total}</h3>
    </>
  )
}
