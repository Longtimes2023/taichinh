"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Trash2, Edit2, CheckCircle2, Clock, X } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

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

const installmentData = [
  { month: "Tháng 1", paid: 2000000, remaining: 8000000 },
  { month: "Tháng 2", paid: 4000000, remaining: 6000000 },
  { month: "Tháng 3", paid: 6000000, remaining: 4000000 },
  { month: "Tháng 4", paid: 8000000, remaining: 2000000 },
]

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

function InstallmentFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  cards,
}: {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: Omit<Installment, "id">) => void
  initialData?: Installment
  cards: CreditCard[]
}) {
  const [formData, setFormData] = useState(
    initialData || {
      cardId: cards[0]?.id || 0,
      description: "",
      totalAmount: 0,
      paidAmount: 0,
      monthlyPayment: 0,
      remainingMonths: 0,
      interestRate: 0,
      startDate: "",
      status: "active" as const,
    },
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    setFormData({
      cardId: cards[0]?.id || 0,
      description: "",
      totalAmount: 0,
      paidAmount: 0,
      monthlyPayment: 0,
      remainingMonths: 0,
      interestRate: 0,
      startDate: "",
      status: "active",
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-full max-w-md border-0 shadow-xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 sticky top-0 bg-background">
          <CardTitle>{initialData ? "Sửa khoản trả góp" : "Thêm khoản trả góp mới"}</CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Thẻ tín dụng</label>
              <select
                value={formData.cardId}
                onChange={(e) => setFormData({ ...formData, cardId: Number(e.target.value) })}
                className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                required
              >
                {cards.map((card) => (
                  <option key={card.id} value={card.id}>
                    {card.name} - {card.bank}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Mô tả</label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Tổng tiền (đ)</label>
                <input
                  type="number"
                  value={formData.totalAmount}
                  onChange={(e) => setFormData({ ...formData, totalAmount: Number(e.target.value) })}
                  className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Đã trả (đ)</label>
                <input
                  type="number"
                  value={formData.paidAmount}
                  onChange={(e) => setFormData({ ...formData, paidAmount: Number(e.target.value) })}
                  className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Thanh toán/tháng (đ)</label>
                <input
                  type="number"
                  value={formData.monthlyPayment}
                  onChange={(e) => setFormData({ ...formData, monthlyPayment: Number(e.target.value) })}
                  className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Tháng còn lại</label>
                <input
                  type="number"
                  value={formData.remainingMonths}
                  onChange={(e) => setFormData({ ...formData, remainingMonths: Number(e.target.value) })}
                  className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Lãi suất (%/tháng)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.interestRate}
                  onChange={(e) => setFormData({ ...formData, interestRate: Number(e.target.value) })}
                  className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Ngày bắt đầu</label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Trạng thái</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as "active" | "completed" })}
                className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
              >
                <option value="active">Đang trả</option>
                <option value="completed">Hoàn thành</option>
              </select>
            </div>
            <div className="flex gap-2 pt-4">
              <Button type="submit" className="flex-1">
                {initialData ? "Cập nhật" : "Thêm"}
              </Button>
              <Button type="button" variant="outline" className="flex-1 bg-transparent" onClick={onClose}>
                Hủy
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export function CreditCardInstallment({
  cards,
  installments: externalInstallments,
  onInstallmentsChange,
}: {
  cards: CreditCard[]
  installments?: Installment[]
  onInstallmentsChange?: (installments: Installment[]) => void
}) {
  const [installments, setInstallments] = useState<Installment[]>(externalInstallments || initialInstallments)
  const [showForm, setShowForm] = useState(false)
  const [editingInstallment, setEditingInstallment] = useState<Installment | undefined>()

  const totalInstallments = installments.reduce((sum, inst) => sum + inst.totalAmount, 0)
  const totalPaid = installments.reduce((sum, inst) => sum + inst.paidAmount, 0)
  const totalRemaining = totalInstallments - totalPaid
  const activeInstallments = installments.filter((inst) => inst.status === "active").length

  const handleAddInstallment = (data: Omit<Installment, "id">) => {
    const newInstallment: Installment = {
      ...data,
      id: Math.max(...installments.map((i) => i.id), 0) + 1,
    }
    const updated = [...installments, newInstallment]
    setInstallments(updated)
    onInstallmentsChange?.(updated)
    setShowForm(false)
  }

  const handleEditInstallment = (data: Omit<Installment, "id">) => {
    if (editingInstallment) {
      const updated = installments.map((i) =>
        i.id === editingInstallment.id ? { ...data, id: editingInstallment.id } : i,
      )
      setInstallments(updated)
      onInstallmentsChange?.(updated)
      setEditingInstallment(undefined)
    }
  }

  const deleteInstallment = (id: number) => {
    const updated = installments.filter((inst) => inst.id !== id)
    setInstallments(updated)
    onInstallmentsChange?.(updated)
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tổng trả góp</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalInstallments.toLocaleString("vi-VN")}đ</div>
            <p className="text-xs text-muted-foreground mt-2">Tất cả khoản</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Đã thanh toán</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">{totalPaid.toLocaleString("vi-VN")}đ</div>
            <p className="text-xs text-muted-foreground mt-2">
              {((totalPaid / totalInstallments) * 100).toFixed(0)}% hoàn thành
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Còn phải trả</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{totalRemaining.toLocaleString("vi-VN")}đ</div>
            <p className="text-xs text-muted-foreground mt-2">Chưa thanh toán</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Khoản đang trả</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{activeInstallments}</div>
            <p className="text-xs text-muted-foreground mt-2">Khoản hoạt động</p>
          </CardContent>
        </Card>
      </div>

      {/* Trend Chart */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Xu hướng thanh toán trả góp</CardTitle>
          <CardDescription>Lịch sử 4 tháng gần đây</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={installmentData}>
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
              <Line
                type="monotone"
                dataKey="paid"
                stroke="var(--chart-2)"
                strokeWidth={3}
                dot={{ fill: "var(--chart-2)", r: 5 }}
                name="Đã thanh toán"
              />
              <Line
                type="monotone"
                dataKey="remaining"
                stroke="var(--chart-1)"
                strokeWidth={3}
                dot={{ fill: "var(--chart-1)", r: 5 }}
                name="Còn lại"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={() => setShowForm(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Thêm khoản trả góp
        </Button>
      </div>

      <InstallmentFormModal
        isOpen={showForm || !!editingInstallment}
        onClose={() => {
          setShowForm(false)
          setEditingInstallment(undefined)
        }}
        onSubmit={editingInstallment ? handleEditInstallment : handleAddInstallment}
        initialData={editingInstallment}
        cards={cards}
      />

      {/* Installments List */}
      <div className="space-y-4">
        {installments.map((installment) => {
          const progressPercent = (installment.paidAmount / installment.totalAmount) * 100
          const card = cards.find((c) => c.id === installment.cardId)
          return (
            <Card key={installment.id} className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-foreground">{installment.description}</h3>
                      {installment.status === "completed" ? (
                        <CheckCircle2 className="w-5 h-5 text-accent" />
                      ) : (
                        <Clock className="w-5 h-5 text-primary" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Thẻ: {card?.name} | Bắt đầu: {installment.startDate} | Lãi suất: {installment.interestRate}%/tháng
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setEditingInstallment(installment)}>
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteInstallment(installment.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tiến độ</span>
                    <span className="font-bold text-foreground">{progressPercent.toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-primary to-accent h-full transition-all"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{installment.paidAmount.toLocaleString("vi-VN")}đ</span>
                    <span>{installment.totalAmount.toLocaleString("vi-VN")}đ</span>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
                  <div>
                    <p className="text-xs text-muted-foreground">Thanh toán hàng tháng</p>
                    <p className="font-semibold text-foreground">
                      {installment.monthlyPayment.toLocaleString("vi-VN")}đ
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Tháng còn lại</p>
                    <p className="font-semibold text-foreground">{installment.remainingMonths} tháng</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Tổng tiền</p>
                    <p className="font-semibold text-foreground">{installment.totalAmount.toLocaleString("vi-VN")}đ</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Trạng thái</p>
                    <p
                      className={`font-semibold ${installment.status === "completed" ? "text-accent" : "text-primary"}`}
                    >
                      {installment.status === "completed" ? "Hoàn thành" : "Đang trả"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
