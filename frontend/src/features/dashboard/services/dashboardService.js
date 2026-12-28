import { getCategories } from '../../categories/services/categoryService'
import { getExpenses } from '../../expenses/services/expenseService'
import { getFundLocations } from '../../fund-locations/services/fundLocationService'
import { getExpenseReport } from '../../reports/services/reportService'

function localDate(value) {
  const year = value.getFullYear()
  const month = String(value.getMonth() + 1).padStart(2, '0')
  const day = String(value.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getCurrentMonthRange(now = new Date()) {
  return {
    startDate: localDate(new Date(now.getFullYear(), now.getMonth(), 1)),
    endDate: localDate(new Date(now.getFullYear(), now.getMonth() + 1, 0)),
  }
}

export async function getDashboardData() {
  const range = getCurrentMonthRange()
  const [locations, categories, expenses, report] = await Promise.all([
    getFundLocations(),
    getCategories(),
    getExpenses(),
    getExpenseReport(range),
  ])

  return { locations, categories, expenses, report, range }
}
