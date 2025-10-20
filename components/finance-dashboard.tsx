"use client"

import { useState } from "react"
import { Card as UI_Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { TrendingUp, TrendingDown, PiggyBank, Eye, EyeOff, CreditCardIcon, Banknote, Sparkles } from "lucide-react"
import { CreditCardManagement } from "./credit-card-management"
import { CreditCardInstallment } from "./credit-card-installment"
import { DailyExpense } from "./daily-expense"
import { PaymentAlerts } from "./payment-alerts"
import { PWAInstall } from "./pwa-install"
import { SettingsPage } from "./settings-page"
import { LoanManagement } from "./loan-management"
import { FinancialHealth } from "./financial-health"
import { AIAdvisor } from "./ai-advisor"

interface Installment {
  id: number
  cardId: number
  description: string
  totalAmount: number
  paidAmount: number
  monthlyPayment: number
  remainingMonths: number
  interestRate: number
  startDate: string
  status: "active" | "completed"
}

interface CreditCard {
  id: number
  name: string
  bank: string
  lastDigits: string
  limit: number
  used: number
  dueDate: string
  interestRate: number
}

const initialInstallments: Installment[] = [
  {
    id: 1,
    cardId: 1,
    description: "Laptop Dell XPS 15",
    totalAmount: 30000000,
    paidAmount: 8000000,
    monthlyPayment: 2000000,
    remainingMonths: 11,
    interestRate: 0.5,
    startDate: "2024-01-15",
    status: "active",
  },
  {
    id: 2,
    cardId: 1,
    description: "iPhone 15 Pro Max",
    totalAmount: 25000000,
    paidAmount: 25000000,
    monthlyPayment: 5000000,
    remainingMonths: 0,
    interestRate: 0.3,
    startDate: "2023-11-01",
    status: "completed",
  },
  {
    id: 3,
    cardId: 2,
    description: "Tủ lạnh Samsung",
    totalAmount: 15000000,
    paidAmount: 3000000,
    monthlyPayment: 1500000,
    remainingMonths: 8,
    interestRate: 0.4,
    startDate: "2024-03-01",
    status: "active",
  },
]

const initialCreditCards: CreditCard[] = [
  {
    id: 1,
    name: "Thẻ Visa",
    bank: "Vietcombank",
    lastDigits: "4532",
    limit: 50000000,
    used: 15000000,
    dueDate: "2024-07-15",
    interestRate: 1.5,
  },
  {
    id: 2,
    name: "Thẻ Mastercard",
    bank: "Techcombank",
    lastDigits: "5412",
    limit: 30000000,
    used: 8000000,
    dueDate: "2024-07-20",
    interestRate: 1.8,
  },
]

const monthlyData = [
  { month: "Jan", income: 4500, expense: 2400 },
  { month: "Feb", income: 5200, expense: 2800 },
  { month: "Mar", income: 4800, expense: 2600 },
  { month: "Apr", income: 6100, expense: 3200 },
  { month: "May", income: 5900, expense: 3100 },
  { month: "Jun", income: 6800, expense: 3500 },
]

const expenseData = [
  { name: "Ăn uống", value: 1200, color: "var(--chart-1)" },
  { name: "Giao thông", value: 800, color: "var(--chart-2)" },
  { name: "Giải trí", value: 600, color: "var(--chart-3)" },
  { name: "Khác", value: 400, color: "var(--chart-4)" },
]

const recentTransactions = [
  { id: 1, name: "Lương tháng 6", type: "income", amount: 6800, date: "2024-06-01", icon: "💰" },
  { id: 2, name: "Tiền điện", type: "expense", amount: -450, date: "2024-06-05", icon: "⚡" },
  { id: 3, name: "Mua sắm", type: "expense", amount: -320, date: "2024-06-08", icon: "🛍️" },
  { id: 4, name: "Thưởng hiệu suất", type: "income", amount: 1500, date: "2024-06-10", icon: "🎁" },
  { id: 5, name: "Ăn tối", type: "expense", amount: -85, date: "2024-06-12", icon: "🍽️" },
]

export function FinanceDashboard() {
  const [showBalance, setShowBalance] = useState(true)
  const [activeTab, setActiveTab] = useState<
    | "overview"
    | "credit-cards"
    | "installments"
    | "loans"
    | "daily-expenses"
    | "financial-health"
    | "ai-advisor"
    | "settings"
  >("overview")
  const [initialBalance, setInitialBalance] = useState(15200)

  const [installments, setInstallments] = useState<Installment[]>(initialInstallments)
  const [creditCards, setCreditCards] = useState<CreditCard[]>(initialCreditCards)

  const [aiConfig, setAIConfig] = useState<{
    provider: string
    baseUrl?: string
    apiKey?: string
    model?: string
  } | null>(null)

  const [bankFormulas, setBankFormulas] = useState<
    Array<{
      id: string
      bankName: string
      loanType: "mortgage" | "unsecured" | "installment"
      interestRate: number
      processingFee: number
      monthlyManagementFee: number
    }>
  >([
    {
      id: "1",
      bankName: "Vietcombank",
      loanType: "mortgage",
      interestRate: 5.5,
      processingFee: 0.5,
      monthlyManagementFee: 0,
    },
    {
      id: "2",
      bankName: "Techcombank",
      loanType: "unsecured",
      interestRate: 8.5,
      processingFee: 1,
      monthlyManagementFee: 0.1,
    },
    {
      id: "3",
      bankName: "Agribank",
      loanType: "installment",
      interestRate: 0,
      processingFee: 0,
      monthlyManagementFee: 0,
    },
  ])

  const totalIncome = 30400
  const totalExpense = 15200
  const balance = initialBalance
  const savingsRate = ((balance / totalIncome) * 100).toFixed(1)

  const creditCardsData = [
    { id: 1, name: "Thẻ Vietcombank", balance: 5000, dueDate: "2024-06-20" },
    { id: 2, name: "Thẻ Techcombank", balance: 3500, dueDate: "2024-06-25" },
  ]

  const installmentsData = [
    { id: 1, description: "Laptop", monthlyPayment: 2000, nextPaymentDate: "2024-06-18" },
    { id: 2, description: "Điện thoại", monthlyPayment: 1500, nextPaymentDate: "2024-06-22" },
  ]

  const unsecuredLoansData = [{ id: 1, lenderName: "Ngân hàng A", monthlyPayment: 3000, nextPaymentDate: "2024-06-19" }]

  const mortgagesData = [
    { id: 1, propertyAddress: "Căn hộ 123 Nguyễn Huệ", monthlyPayment: 5000, nextPaymentDate: "2024-06-21" },
  ]

  const mortgageFormulas = bankFormulas.filter((f) => f.loanType === "mortgage")
  const unsecuredFormulas = bankFormulas.filter((f) => f.loanType === "unsecured")

  const paymentAlerts = [
    ...creditCardsData.map((card) => ({
      id: `cc-${card.id}`,
      title: `Thanh toán ${card.name}`,
      body: `Hạn thanh toán: ${card.dueDate}`,
      daysUntilDue: Math.ceil((new Date(card.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)),
      type: "credit-card" as const,
    })),
    ...installmentsData.map((inst) => ({
      id: `inst-${inst.id}`,
      title: `Trả góp ${inst.description}`,
      body: `Khoản thanh toán: ${inst.monthlyPayment.toLocaleString("vi-VN")}đ`,
      daysUntilDue: Math.ceil(
        (new Date(inst.nextPaymentDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24),
      ),
      type: "installment" as const,
    })),
    ...unsecuredLoansData.map((loan) => ({
      id: `loan-${loan.id}`,
      title: `Thanh toán vay tín chấp`,
      body: `Khoản thanh toán: ${loan.monthlyPayment.toLocaleString("vi-VN")}đ`,
      daysUntilDue: Math.ceil(
        (new Date(loan.nextPaymentDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24),
      ),
      type: "loan" as const,
    })),
    ...mortgagesData.map((mort) => ({
      id: `mort-${mort.id}`,
      title: `Thanh toán vay thế chấp`,
      body: `Khoản thanh toán: ${mort.monthlyPayment.toLocaleString("vi-VN")}đ`,
      daysUntilDue: Math.ceil(
        (new Date(mort.nextPaymentDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24),
      ),
      type: "loan" as const,
    })),
  ].filter((alert) => alert.daysUntilDue <= 7)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 p-4 md:p-8">
      <PWAInstall />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Quản lý Tài chính</h1>
          <p className="text-muted-foreground">Theo dõi thu nhập, chi tiêu, nợ và tiết kiệm của bạn</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 overflow-x-auto pb-2">
          <Button
            variant={activeTab === "overview" ? "default" : "outline"}
            onClick={() => setActiveTab("overview")}
            className="gap-2"
          >
            <TrendingUp className="w-4 h-4" />
            Tổng quan
          </Button>
          <Button
            variant={activeTab === "daily-expenses" ? "default" : "outline"}
            onClick={() => setActiveTab("daily-expenses")}
            className="gap-2"
          >
            <TrendingDown className="w-4 h-4" />
            Chi tiêu hàng ngày
          </Button>
          <Button
            variant={activeTab === "credit-cards" ? "default" : "outline"}
            onClick={() => setActiveTab("credit-cards")}
            className="gap-2"
          >
            <CreditCardIcon className="w-4 h-4" />
            Thẻ tín dụng
          </Button>
          <Button
            variant={activeTab === "installments" ? "default" : "outline"}
            onClick={() => setActiveTab("installments")}
            className="gap-2"
          >
            <Banknote className="w-4 h-4" />
            Trả góp
          </Button>
          <Button
            variant={activeTab === "loans" ? "default" : "outline"}
            onClick={() => setActiveTab("loans")}
            className="gap-2"
          >
            <Banknote className="w-4 h-4" />
            Quản lý khoản vay
          </Button>
          <Button
            variant={activeTab === "financial-health" ? "default" : "outline"}
            onClick={() => setActiveTab("financial-health")}
            className="gap-2"
          >
            <TrendingUp className="w-4 h-4" />
            Sức khỏe tài chính
          </Button>
          <Button
            variant={activeTab === "ai-advisor" ? "default" : "outline"}
            onClick={() => setActiveTab("ai-advisor")}
            className="gap-2"
          >
            <Sparkles className="w-4 h-4" />
            AI Advisor
          </Button>
          <Button
            variant={activeTab === "settings" ? "default" : "outline"}
            onClick={() => setActiveTab("settings")}
            className="gap-2"
          >
            <TrendingUp className="w-4 h-4" />
            Cài đặt
          </Button>
        </div>

        {/* Tab Content */}
        {activeTab === "overview" && (
          <>
            <div className="mb-8">
              <PaymentAlerts
                creditCards={creditCardsData}
                installments={installmentsData}
                unsecuredLoans={unsecuredLoansData}
                mortgages={mortgagesData}
              />
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              {/* Balance Card */}
              <UI_Card className="border-0 shadow-lg bg-gradient-to-br from-primary to-primary/80">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-primary-foreground">Số dư hiện tại</CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowBalance(!showBalance)}
                      className="text-primary-foreground hover:bg-primary-foreground/20"
                    >
                      {showBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary-foreground">
                    {showBalance ? `${balance.toLocaleString("vi-VN")}đ` : "••••••"}
                  </div>
                  <p className="text-xs text-primary-foreground/80 mt-2">Tháng này</p>
                </CardContent>
              </UI_Card>

              {/* Income Card */}
              <UI_Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Thu nhập</CardTitle>
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <TrendingUp className="w-4 h-4 text-accent" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{totalIncome.toLocaleString("vi-VN")}đ</div>
                  <p className="text-xs text-muted-foreground mt-2">+12% so với tháng trước</p>
                </CardContent>
              </UI_Card>

              {/* Expense Card */}
              <UI_Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Chi tiêu</CardTitle>
                    <div className="p-2 bg-destructive/10 rounded-lg">
                      <TrendingDown className="w-4 h-4 text-destructive" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{totalExpense.toLocaleString("vi-VN")}đ</div>
                  <p className="text-xs text-muted-foreground mt-2">50% của thu nhập</p>
                </CardContent>
              </UI_Card>

              {/* Savings Rate Card */}
              <UI_Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Tỷ lệ tiết kiệm</CardTitle>
                    <div className="p-2 bg-secondary/10 rounded-lg">
                      <PiggyBank className="w-4 h-4 text-secondary" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{savingsRate}%</div>
                  <p className="text-xs text-muted-foreground mt-2">Rất tốt!</p>
                </CardContent>
              </UI_Card>
            </div>

            {/* Financial Health Summary Section */}
            <div className="mb-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Financial Health Score Card */}
                <UI_Card className="lg:col-span-1 border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-blue-900">Sức khỏe tài chính</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-4xl font-bold text-blue-600">
                          {(() => {
                            const debtToIncomeRatio = 0
                            const creditUtilization =
                              (creditCards.reduce((sum, card) => sum + card.used, 0) /
                                creditCards.reduce((sum, card) => sum + card.limit, 0)) *
                              100
                            const expenseRatio = (totalExpense / totalIncome) * 100
                            const emergencyFundMonths = balance / totalExpense
                            let healthScore = 100
                            if (debtToIncomeRatio > 50) healthScore -= 20
                            else if (debtToIncomeRatio > 30) healthScore -= 10
                            if (creditUtilization > 80) healthScore -= 15
                            else if (creditUtilization > 50) healthScore -= 5
                            if (expenseRatio > 80) healthScore -= 15
                            else if (expenseRatio > 60) healthScore -= 5
                            if (emergencyFundMonths < 3) healthScore -= 10
                            else if (emergencyFundMonths < 6) healthScore -= 5
                            return Math.max(0, Math.min(100, healthScore))
                          })()}
                        </p>
                        <p className="text-sm text-blue-700 mt-2">/ 100</p>
                      </div>
                      <div className="text-5xl">✓</div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveTab("financial-health")}
                      className="w-full mt-4 text-blue-600 border-blue-200 hover:bg-blue-50"
                    >
                      Xem chi tiết
                    </Button>
                  </CardContent>
                </UI_Card>

                {/* Key Health Metrics */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Credit Utilization */}
                  <UI_Card className="border-0 shadow-lg">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium text-muted-foreground">Sử dụng hạn mức</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold mb-2">
                        {(
                          (creditCards.reduce((sum, card) => sum + card.used, 0) /
                            creditCards.reduce((sum, card) => sum + card.limit, 0)) *
                          100
                        ).toFixed(1)}
                        %
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{
                            width: `${Math.min(
                              (creditCards.reduce((sum, card) => sum + card.used, 0) /
                                creditCards.reduce((sum, card) => sum + card.limit, 0)) *
                                100,
                              100,
                            )}%`,
                          }}
                        ></div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">Lý tưởng: dưới 30%</p>
                    </CardContent>
                  </UI_Card>

                  {/* Expense Ratio */}
                  <UI_Card className="border-0 shadow-lg">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium text-muted-foreground">Tỷ lệ chi tiêu</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold mb-2">{((totalExpense / totalIncome) * 100).toFixed(1)}%</div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full"
                          style={{
                            width: `${Math.min((totalExpense / totalIncome) * 100, 100)}%`,
                          }}
                        ></div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">Lý tưởng: 50-70%</p>
                    </CardContent>
                  </UI_Card>

                  {/* Emergency Fund */}
                  <UI_Card className="border-0 shadow-lg">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium text-muted-foreground">Quỹ dự phòng</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold mb-2">{(balance / totalExpense).toFixed(1)} tháng</div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-purple-600 h-2 rounded-full"
                          style={{
                            width: `${Math.min((balance / totalExpense / 6) * 100, 100)}%`,
                          }}
                        ></div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">Lý tưởng: 3-6 tháng</p>
                    </CardContent>
                  </UI_Card>

                  {/* Savings Rate */}
                  <UI_Card className="border-0 shadow-lg">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium text-muted-foreground">Tỷ lệ tiết kiệm</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold mb-2">{savingsRate}%</div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-orange-600 h-2 rounded-full"
                          style={{
                            width: `${Math.min(Number.parseFloat(savingsRate), 100)}%`,
                          }}
                        ></div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">Lý tưởng: 20%+</p>
                    </CardContent>
                  </UI_Card>
                </div>
              </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Income vs Expense Chart */}
              <UI_Card className="lg:col-span-2 border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Thu nhập vs Chi tiêu</CardTitle>
                  <CardDescription>Biểu đồ 6 tháng gần đây</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                      <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                      <YAxis stroke="var(--muted-foreground)" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "var(--card)",
                          border: "1px solid var(--border)",
                          borderRadius: "8px",
                        }}
                        formatter={(value) => `${value.toLocaleString("vi-VN")}đ`}
                      />
                      <Legend />
                      <Bar dataKey="income" fill="var(--chart-2)" radius={[8, 8, 0, 0]} name="Thu nhập" />
                      <Bar dataKey="expense" fill="var(--chart-1)" radius={[8, 8, 0, 0]} name="Chi tiêu" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </UI_Card>

              {/* Expense Distribution */}
              <UI_Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Phân bổ chi tiêu</CardTitle>
                  <CardDescription>Tháng này</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={expenseData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}đ`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {expenseData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `${value.toLocaleString("vi-VN")}đ`} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </UI_Card>
            </div>

            {/* Trend Chart */}
            <UI_Card className="border-0 shadow-lg mb-8">
              <CardHeader>
                <CardTitle>Xu hướng số dư</CardTitle>
                <CardDescription>Lịch sử 6 tháng</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                    <YAxis stroke="var(--muted-foreground)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--card)",
                        border: "1px solid var(--border)",
                        borderRadius: "8px",
                      }}
                      formatter={(value) => `${value.toLocaleString("vi-VN")}đ`}
                    />
                    <Line
                      type="monotone"
                      dataKey="income"
                      stroke="var(--chart-2)"
                      strokeWidth={3}
                      dot={{ fill: "var(--chart-2)", r: 5 }}
                      activeDot={{ r: 7 }}
                      name="Thu nhập"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </UI_Card>

            {/* Recent Transactions */}
            <UI_Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Giao dịch gần đây</CardTitle>
                <CardDescription>Các giao dịch mới nhất của bạn</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentTransactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-2xl">{transaction.icon}</div>
                        <div>
                          <p className="font-medium text-foreground">{transaction.name}</p>
                          <p className="text-sm text-muted-foreground">{transaction.date}</p>
                        </div>
                      </div>
                      <div
                        className={`text-lg font-bold ${transaction.type === "income" ? "text-accent" : "text-destructive"}`}
                      >
                        {transaction.type === "income" ? "+" : ""}
                        {transaction.amount.toLocaleString("vi-VN")}đ
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </UI_Card>
          </>
        )}

        {activeTab === "settings" && (
          <SettingsPage
            initialBalance={initialBalance}
            onBalanceChange={setInitialBalance}
            paymentAlerts={paymentAlerts}
          />
        )}

        {activeTab === "daily-expenses" && <DailyExpense />}

        {activeTab === "credit-cards" && (
          <CreditCardManagement installments={installments} onInstallmentsChange={setInstallments} />
        )}
        {activeTab === "installments" && (
          <CreditCardInstallment
            cards={creditCards}
            installments={installments}
            onInstallmentsChange={setInstallments}
          />
        )}

        {activeTab === "loans" && <LoanManagement bankFormulas={bankFormulas} />}

        {activeTab === "financial-health" && (
          <FinancialHealth
            totalIncome={totalIncome}
            totalExpense={totalExpense}
            balance={balance}
            totalDebt={0}
            totalAssets={0}
            creditCardUsage={creditCards.reduce((sum, card) => sum + card.used, 0)}
            creditCardLimit={creditCards.reduce((sum, card) => sum + card.limit, 0)}
            savingsRate={Number.parseFloat(savingsRate)}
          />
        )}

        {activeTab === "ai-advisor" && (
          <AIAdvisor
            totalIncome={totalIncome}
            totalExpense={totalExpense}
            balance={balance}
            totalDebt={0}
            savingsRate={Number.parseFloat(savingsRate)}
            creditCardUsage={creditCards.reduce((sum, card) => sum + card.used, 0)}
            creditCardLimit={creditCards.reduce((sum, card) => sum + card.limit, 0)}
            aiConfig={aiConfig}
          />
        )}
      </div>
    </div>
  )
}
