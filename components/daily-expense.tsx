"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Edit2, Trash2, Calendar } from "lucide-react"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface DailyExpense {
  id: number
  date: string
  category: string
  description: string
  amount: number
  icon: string
}

const CATEGORIES = [
  { name: "Ăn uống", icon: "🍽️", color: "var(--chart-1)" },
  { name: "Giao thông", icon: "🚗", color: "var(--chart-2)" },
  { name: "Giải trí", icon: "🎮", color: "var(--chart-3)" },
  { name: "Mua sắm", icon: "🛍️", color: "var(--chart-4)" },
  { name: "Sức khỏe", icon: "⚕️", color: "var(--chart-5)" },
  { name: "Giáo dục", icon: "📚", color: "var(--chart-1)" },
  { name: "Khác", icon: "📌", color: "var(--chart-2)" },
]

export function DailyExpense() {
  const [expenses, setExpenses] = useState<DailyExpense[]>([
    { id: 1, date: "2024-06-15", category: "Ăn uống", description: "Cơm trưa", amount: 85000, icon: "🍽️" },
    { id: 2, date: "2024-06-15", category: "Giao thông", description: "Xăng xe", amount: 150000, icon: "🚗" },
    { id: 3, date: "2024-06-14", category: "Giải trí", description: "Xem phim", amount: 120000, icon: "🎮" },
    { id: 4, date: "2024-06-14", category: "Ăn uống", description: "Cà phê", amount: 35000, icon: "🍽️" },
    { id: 5, date: "2024-06-13", category: "Mua sắm", description: "Quần áo", amount: 450000, icon: "🛍️" },
  ])

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    category: "Ăn uống",
    description: "",
    amount: "",
  })

  const handleAddClick = () => {
    setEditingId(null)
    setFormData({
      date: new Date().toISOString().split("T")[0],
      category: "Ăn uống",
      description: "",
      amount: "",
    })
    setIsFormOpen(true)
  }

  const handleEditClick = (expense: DailyExpense) => {
    setEditingId(expense.id)
    setFormData({
      date: expense.date,
      category: expense.category,
      description: expense.description,
      amount: expense.amount.toString(),
    })
    setIsFormOpen(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.description || !formData.amount) return

    const category = CATEGORIES.find((c) => c.name === formData.category)
    const newExpense = {
      id: editingId || Date.now(),
      date: formData.date,
      category: formData.category,
      description: formData.description,
      amount: Number.parseInt(formData.amount),
      icon: category?.icon || "📌",
    }

    if (editingId) {
      setExpenses(expenses.map((e) => (e.id === editingId ? newExpense : e)))
    } else {
      setExpenses([newExpense, ...expenses])
    }

    setIsFormOpen(false)
    setFormData({
      date: new Date().toISOString().split("T")[0],
      category: "Ăn uống",
      description: "",
      amount: "",
    })
  }

  const handleDelete = (id: number) => {
    setExpenses(expenses.filter((e) => e.id !== id))
  }

  // Calculate daily totals for chart
  const dailyTotals = expenses.reduce(
    (acc, expense) => {
      const existing = acc.find((d) => d.date === expense.date)
      if (existing) {
        existing.total += expense.amount
      } else {
        acc.push({ date: expense.date, total: expense.amount })
      }
      return acc
    },
    [] as { date: string; total: number }[],
  )

  // Calculate category totals
  const categoryTotals = CATEGORIES.map((cat) => ({
    name: cat.name,
    value: expenses.filter((e) => e.category === cat.name).reduce((sum, e) => sum + e.amount, 0),
    color: cat.color,
  })).filter((c) => c.value > 0)

  const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0)
  const averageDaily = expenses.length > 0 ? Math.round(totalExpense / new Set(expenses.map((e) => e.date)).size) : 0

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tổng chi tiêu</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalExpense.toLocaleString("vi-VN")}đ</div>
            <p className="text-xs text-muted-foreground mt-2">{expenses.length} giao dịch</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Chi tiêu trung bình/ngày</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{averageDaily.toLocaleString("vi-VN")}đ</div>
            <p className="text-xs text-muted-foreground mt-2">
              Dựa trên {new Set(expenses.map((e) => e.date)).size} ngày
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Danh mục nhiều nhất</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {categoryTotals.length > 0 ? categoryTotals[0].name : "N/A"}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {categoryTotals.length > 0 ? `${categoryTotals[0].value.toLocaleString("vi-VN")}đ` : "Chưa có"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Trend */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Xu hướng chi tiêu hàng ngày</CardTitle>
            <CardDescription>Biểu đồ chi tiêu theo ngày</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailyTotals.sort((a, b) => a.date.localeCompare(b.date))}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="date" stroke="var(--muted-foreground)" />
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
                  dataKey="total"
                  stroke="var(--chart-1)"
                  strokeWidth={3}
                  dot={{ fill: "var(--chart-1)", r: 5 }}
                  activeDot={{ r: 7 }}
                  name="Chi tiêu"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        {categoryTotals.length > 0 && (
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Phân bổ theo danh mục</CardTitle>
              <CardDescription>Chi tiêu theo từng danh mục</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryTotals}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                    }}
                    formatter={(value) => `${value.toLocaleString("vi-VN")}đ`}
                  />
                  <Bar dataKey="value" fill="var(--chart-2)" radius={[8, 8, 0, 0]} name="Chi tiêu" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Add/Edit Form */}
      {isFormOpen && (
        <Card className="border-0 shadow-lg bg-muted/50">
          <CardHeader>
            <CardTitle>{editingId ? "Sửa chi tiêu" : "Thêm chi tiêu mới"}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Ngày</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Danh mục</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat.name} value={cat.name}>
                        {cat.icon} {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Mô tả</label>
                <input
                  type="text"
                  placeholder="Nhập mô tả chi tiêu"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Số tiền (đ)</label>
                <input
                  type="number"
                  placeholder="Nhập số tiền"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                />
              </div>

              <div className="flex gap-2">
                <Button type="submit" className="flex-1">
                  {editingId ? "Cập nhật" : "Thêm"}
                </Button>
                <Button type="button" variant="outline" onClick={() => setIsFormOpen(false)} className="flex-1">
                  Hủy
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Expenses List */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Chi tiêu hàng ngày</CardTitle>
            <CardDescription>Danh sách tất cả chi tiêu của bạn</CardDescription>
          </div>
          <Button onClick={handleAddClick} className="gap-2">
            <Plus className="w-4 h-4" />
            Thêm mới
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {expenses.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">Chưa có chi tiêu nào</p>
            ) : (
              expenses.map((expense) => (
                <div
                  key={expense.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="text-2xl">{expense.icon}</div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{expense.description}</p>
                      <div className="flex gap-2 text-xs text-muted-foreground">
                        <span>{expense.category}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {expense.date}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-lg font-bold text-foreground">{expense.amount.toLocaleString("vi-VN")}đ</div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEditClick(expense)}
                      className="text-blue-500 hover:text-blue-600"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(expense.id)}
                      className="text-red-500 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
