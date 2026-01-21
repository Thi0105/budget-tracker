import React from 'react'
import '../src/style/mainTable.css'

export default function ExpensesRow({ description, amount }: { description: string, amount: number }) {
  return (
    <>
        <td className='description'>{description}</td>
        <td>{amount}</td>
    </>
  )
}
