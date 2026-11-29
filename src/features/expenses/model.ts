export const categories = { RENT: "Loyer", ELECTRICITY: "Électricité", WATER: "Eau", INTERNET: "Internet", GROCERIES: "Courses", OTHER: "Autre" };
export interface PageData<T> { items: T[]; totalPages: number }
export interface Household { id: string; name: string; myRole: "ADMIN" | "MEMBER" }
export interface Member { id: string; userId: string; status: "ACTIVE" | "LEFT"; role: "ADMIN" | "MEMBER" }
export interface MemberOption extends Member { label: string }
export interface Expense { id: string; title: string; category: keyof typeof categories; paidBy: string; amount: number; expenseDate: string }
export interface ExpenseDetails extends Expense { shares: { id: string; userId: string; shareAmount: number; settledAmount: number }[] }
export interface Settlement { id: string; payerId: string; receiverId: string; amount: number; settlementDate: string; description: string | null }
export interface Balance { userId: string; netBalance: number }
