function localDate(value) { return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}` }
function currentMonth() { const now = new Date(); return { startDate: localDate(new Date(now.getFullYear(), now.getMonth(), 1)), endDate: localDate(new Date(now.getFullYear(), now.getMonth() + 1, 0)) } }
function previousMonth() { const now = new Date(); return { startDate: localDate(new Date(now.getFullYear(), now.getMonth() - 1, 1)), endDate: localDate(new Date(now.getFullYear(), now.getMonth(), 0)) } }
function currentYear() { const now = new Date(); return { startDate: localDate(new Date(now.getFullYear(), 0, 1)), endDate: localDate(new Date(now.getFullYear(), 11, 31)) } }

export const reportPresets = { currentMonth, previousMonth, currentYear }
export function getCurrentReportPeriod() { return currentMonth() }
