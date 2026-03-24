import { createContext, useState } from 'react'

const BudgetContext = createContext()

function BudgetProvider({ childre }) {
    const [budgetMode, setBudgetMode] = useState(false)
    return (
        <BudgetContext.Provider value={{ budgetMode, setBudgetMode }}>{children}</BudgetContext.Provider>
    )
}