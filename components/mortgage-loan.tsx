"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Trash2, Edit2, Home, X } from "lucide-react"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

interface MortgageLoan {
  id: number
  propertyName: string
  bank: string
  bankId?: string
  loanAmount: number
  paidAmount: number
  monthlyPayment: number
  remainingMonths: number
  interestRate: number
  startDate: string
  endDate: string
  collateralValue: number
  status: "active" | "completed"
  processingFee?: number
  monthlyManagementFee?: number
}

const mortgageTrendData = [
  { month: "Tháng 1", principal: 500000000, equity: 100000000 },
  { month: "Tháng 2", principal: 495000000, equity: 105000000 },
  { month: "Tháng 3", principal: 490000000, equity: 110000000 },
  { month: "Tháng 4", principal: 485000000, equity: 115000000 },
  { month: "Tháng 5", principal: 480000000, equity: 120000000 },
  { month: "Tháng 6", principal: 475000000, equity: 125000000 },
]

const initialMortgages: MortgageLoan[] = [
  {
    id: 1,
    propertyName: "Căn hộ 3 phòng ngủ - Quận 1, TP.HCM",
    bank: "Ngân hàng Vietcombank",
    loanAmount: 600000000,
    paidAmount: 60000000,
    monthlyPayment: 10000000,
    remainingMonths: 180,
    interestRate: 5.5,
    startDate: "2024-01-15",
    endDate: "2039-01-15",
    collateralValue: 1200000000,
    status: "active",
  },
  {
    id: 2,
    propertyName: "Nhà phố 4 tầng - Quận 7, TP.HCM",
    bank: "Ngân hàng Techcombank",
    loanAmount: 800000000,
    paidAmount: 160000000,
    monthlyPayment: 12000000,
    remainingMonths: 160,
    interestRate: 5.8,
    startDate: "2022-06-01",
    endDate: "2035-06-01",
    collateralValue: 1600000000,
    status: "active",
  },
]

function MortgageFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  bankFormulas,
}: {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: Omit<MortgageLoan, "id">) => void
  initialData?: MortgageLoan
  bankFormulas: Array<{
    id: string
    bankName: string
    interestRate: number
    processingFee: number
    monthlyManagementFee: number
  }>
}) {
  const [formData, setFormData] = useState(
    initialData || {
      propertyName: "",
      bank: "",
      bankId: "",
      loanAmount: 0,
      paidAmount: 0,
      monthlyPayment: 0,
      remainingMonths: 0,
      interestRate: 0,
      startDate: "",
      endDate: "",
      collateralValue: 0,
      status: "active" as const,
      processingFee: 0,
      monthlyManagementFee: 0,
    },
  )

  const handleBankSelect = (bankId: string) => {
    const selectedBank = bankFormulas.find((b) => b.id === bankId)
    if (selectedBank) {
      setFormData({
        ...formData,
        bankId,
        bank: selectedBank.bankName,
        interestRate: selectedBank.interestRate,
        processingFee: selectedBank.processingFee,
        monthlyManagementFee: selectedBank.monthlyManagementFee,
      })
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    setFormData({
      propertyName: "",
      bank: "",
      bankId: "",
      loanAmount: 0,
      paidAmount: 0,
      monthlyPayment: 0,
      remainingMonths: 0,
      interestRate: 0,
      startDate: "",
      endDate: "",
      collateralValue: 0,
      status: "active",
      processingFee: 0,
      monthlyManagementFee: 0,
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-full max-w-md border-0 shadow-xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 sticky top-0 bg-background">
          <CardTitle>{initialData ? "Sửa khoản vay thế chấp" : "Thêm khoản vay thế chấp mới"}</CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Chọn ngân hàng (tùy chọn)</label>
              <select
                value={formData.bankId || ""}
                onChange={(e) => handleBankSelect(e.target.value)}
                className="w-full mt-1 px-3 py-2 border rounded-lg text-sm bg-background"
              >
                <option value="">-- Nhập thủ công --</option>
                {bankFormulas.map((bank) => (
                  <option key={bank.id} value={bank.id}>
                    {bank.bankName} ({bank.interestRate}%/năm)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Tên bất động sản</label>
              <input
                type="text"
                value={formData.propertyName}
                onChange={(e) => setFormData({ ...formData, propertyName: e.target.value })}
                className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium">Ngân hàng</label>
              <input
                type="text"
                value={formData.bank}
                onChange={(e) => setFormData({ ...formData, bank: e.target.value })}
                className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Số tiền vay (đ)</label>
                <input
                  type="number"
                  value={formData.loanAmount}
                  onChange={(e) => setFormData({ ...formData, loanAmount: Number(e.target.value) })}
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
                <label className="text-sm font-medium">Lãi suất (%/năm)</label>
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
                <label className="text-sm font-medium">Giá trị tài sản (đ)</label>
                <input
                  type="number"
                  value={formData.collateralValue}
                  onChange={(e) => setFormData({ ...formData, collateralValue: Number(e.target.value) })}
                  className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                  required
                />
              </div>
            </div>
            {formData.bankId && (
              <div className="grid grid-cols-2 gap-4 p-3 bg-muted/50 rounded-lg">
                <div>
                  <label className="text-xs text-muted-foreground">Phí phát hành</label>
                  <p className="font-medium">{formData.processingFee}%</p>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Phí quản lý/tháng</label>
                  <p className="font-medium">{formData.monthlyManagementFee}%</p>
                </div>
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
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
              <div>
                <label className="text-sm font-medium">Ngày kết thúc</label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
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
                className="w-full mt-1 px-3 py-2 border rounded-lg text-sm bg-background"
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

export function MortgageLoan({
  bankFormulas = [],
}: {
  bankFormulas?: Array<{
    id: string
    bankName: string
    interestRate: number
    processingFee: number
    monthlyManagementFee: number
  }>
}) {
  const [mortgages, setMortgages] = useState<MortgageLoan[]>(initialMortgages)
  const [showForm, setShowForm] = useState(false)
  const [editingMortgage, setEditingMortgage] = useState<MortgageLoan | undefined>()

  const totalLoanAmount = mortgages.reduce((sum, mortgage) => sum + mortgage.loanAmount, 0)
  const totalPaid = mortgages.reduce((sum, mortgage) => sum + mortgage.paidAmount, 0)
  const totalRemaining = totalLoanAmount - totalPaid
  const totalCollateralValue = mortgages.reduce((sum, mortgage) => sum + mortgage.collateralValue, 0)
  const totalMonthlyPayment = mortgages
    .filter((mortgage) => mortgage.status === "active")
    .reduce((sum, mortgage) => sum + mortgage.monthlyPayment, 0)
  const totalEquity = totalCollateralValue - totalRemaining

  const deleteMortgage = (id: number) => {
    setMortgages(mortgages.filter((mortgage) => mortgage.id !== id))
  }

  const handleAddMortgage = (data: Omit<MortgageLoan, "id">) => {
    const newMortgage: MortgageLoan = {
      ...data,
      id: Math.max(...mortgages.map((m) => m.id), 0) + 1,
    }
    setMortgages([...mortgages, newMortgage])
    setShowForm(false)
  }

  const handleEditMortgage = (data: Omit<MortgageLoan, "id">) => {
    if (editingMortgage) {
      setMortgages(mortgages.map((m) => (m.id === editingMortgage.id ? { ...data, id: editingMortgage.id } : m)))
      setEditingMortgage(undefined)
    }
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tổng vay thế chấp</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalLoanAmount.toLocaleString("vi-VN")}đ</div>
            <p className="text-xs text-muted-foreground mt-2">Tất cả bất động sản</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Còn nợ</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{totalRemaining.toLocaleString("vi-VN")}đ</div>
            <p className="text-xs text-muted-foreground mt-2">
              {((totalRemaining / totalLoanAmount) * 100).toFixed(0)}% còn lại
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Vốn chủ sở hữu</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">{totalEquity.toLocaleString("vi-VN")}đ</div>
            <p className="text-xs text-muted-foreground mt-2">
              {((totalEquity / totalCollateralValue) * 100).toFixed(0)}% giá trị
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Thanh toán/tháng</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{totalMonthlyPayment.toLocaleString("vi-VN")}đ</div>
            <p className="text-xs text-muted-foreground mt-2">{mortgages.length} bất động sản</p>
          </CardContent>
        </Card>
      </div>

      {/* Equity Trend Chart */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Xu hướng vốn chủ sở hữu</CardTitle>
          <CardDescription>Lịch sử 6 tháng gần đây</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={mortgageTrendData}>
              <defs>
                <linearGradient id="colorPrincipal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorEquity" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
                </linearGradient>
              </defs>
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
              <Area
                type="monotone"
                dataKey="principal"
                stroke="var(--chart-1)"
                fillOpacity={1}
                fill="url(#colorPrincipal)"
                name="Gốc còn lại"
              />
              <Area
                type="monotone"
                dataKey="equity"
                stroke="var(--chart-2)"
                fillOpacity={1}
                fill="url(#colorEquity)"
                name="Vốn chủ sở hữu"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={() => setShowForm(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Thêm khoản vay thế chấp
        </Button>
      </div>

      <MortgageFormModal
        isOpen={showForm || !!editingMortgage}
        onClose={() => {
          setShowForm(false)
          setEditingMortgage(undefined)
        }}
        onSubmit={editingMortgage ? handleEditMortgage : handleAddMortgage}
        initialData={editingMortgage}
        bankFormulas={bankFormulas}
      />

      {/* Mortgages List */}
      <div className="space-y-4">
        {mortgages.map((mortgage) => {
          const progressPercent = (mortgage.paidAmount / mortgage.loanAmount) * 100
          const equityPercent =
            ((mortgage.collateralValue - (mortgage.loanAmount - mortgage.paidAmount)) / mortgage.collateralValue) * 100
          return (
            <Card key={mortgage.id} className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Home className="w-5 h-5 text-primary" />
                      <h3 className="font-semibold text-foreground">{mortgage.propertyName}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {mortgage.bank} | Từ {mortgage.startDate} đến {mortgage.endDate}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setEditingMortgage(mortgage)}>
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteMortgage(mortgage.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tiến độ trả nợ</span>
                    <span className="font-bold text-foreground">{progressPercent.toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-primary to-accent h-full transition-all"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{mortgage.paidAmount.toLocaleString("vi-VN")}đ</span>
                    <span>{mortgage.loanAmount.toLocaleString("vi-VN")}đ</span>
                  </div>
                </div>

                {/* Equity Bar */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Vốn chủ sở hữu</span>
                    <span className="font-bold text-foreground">{equityPercent.toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-accent to-secondary h-full transition-all"
                      style={{ width: `${equityPercent}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>
                      {(mortgage.collateralValue - (mortgage.loanAmount - mortgage.paidAmount)).toLocaleString("vi-VN")}
                      đ
                    </span>
                    <span>{mortgage.collateralValue.toLocaleString("vi-VN")}đ</span>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
                  <div>
                    <p className="text-xs text-muted-foreground">Thanh toán/tháng</p>
                    <p className="font-semibold text-foreground">{mortgage.monthlyPayment.toLocaleString("vi-VN")}đ</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Tháng còn lại</p>
                    <p className="font-semibold text-foreground">{mortgage.remainingMonths} tháng</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Lãi suất</p>
                    <p className="font-semibold text-foreground">{mortgage.interestRate}%/năm</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Giá trị tài sản</p>
                    <p className="font-semibold text-foreground">{mortgage.collateralValue.toLocaleString("vi-VN")}đ</p>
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
