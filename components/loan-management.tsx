"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Trash2, Edit2, AlertCircle, X, Home, Banknote } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

interface Loan {
  id: number
  type: "unsecured" | "mortgage"
  name: string
  bank: string
  bankId?: string
  loanAmount: number
  paidAmount: number
  monthlyPayment: number
  remainingMonths: number
  interestRate: number
  startDate: string
  endDate: string
  status: "active" | "completed"
  processingFee?: number
  monthlyManagementFee?: number
  collateralValue?: number
}

const loanTrendData = [
  { month: "Tháng 1", principal: 550000000, interest: 2750000 },
  { month: "Tháng 2", principal: 540000000, interest: 2700000 },
  { month: "Tháng 3", principal: 530000000, interest: 2650000 },
  { month: "Tháng 4", principal: 520000000, interest: 2600000 },
  { month: "Tháng 5", principal: 510000000, interest: 2550000 },
]

const initialLoans: Loan[] = [
  {
    id: 1,
    type: "unsecured",
    name: "Vay tín chấp Vietcombank",
    bank: "Vietcombank",
    loanAmount: 100000000,
    paidAmount: 20000000,
    monthlyPayment: 5000000,
    remainingMonths: 16,
    interestRate: 8.5,
    startDate: "2024-01-15",
    endDate: "2025-05-15",
    status: "active",
  },
  {
    id: 2,
    type: "mortgage",
    name: "Căn hộ 3 phòng ngủ - Quận 1, TP.HCM",
    bank: "Vietcombank",
    loanAmount: 600000000,
    paidAmount: 60000000,
    monthlyPayment: 10000000,
    remainingMonths: 180,
    interestRate: 5.5,
    startDate: "2024-01-15",
    endDate: "2039-01-15",
    status: "active",
    collateralValue: 1200000000,
  },
]

function LoanFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  bankFormulas,
}: {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: Omit<Loan, "id">) => void
  initialData?: Loan
  bankFormulas: Array<{
    id: string
    bankName: string
    loanType: "mortgage" | "unsecured"
    interestRate: number
    processingFee: number
    monthlyManagementFee: number
  }>
}) {
  const [formData, setFormData] = useState<Omit<Loan, "id">>(
    initialData || {
      type: "unsecured",
      name: "",
      bank: "",
      bankId: "",
      loanAmount: 0,
      paidAmount: 0,
      monthlyPayment: 0,
      remainingMonths: 0,
      interestRate: 0,
      startDate: "",
      endDate: "",
      status: "active",
      processingFee: 0,
      monthlyManagementFee: 0,
      collateralValue: 0,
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
      type: "unsecured",
      name: "",
      bank: "",
      bankId: "",
      loanAmount: 0,
      paidAmount: 0,
      monthlyPayment: 0,
      remainingMonths: 0,
      interestRate: 0,
      startDate: "",
      endDate: "",
      status: "active",
      processingFee: 0,
      monthlyManagementFee: 0,
      collateralValue: 0,
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-full max-w-md border-0 shadow-xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 sticky top-0 bg-background">
          <CardTitle>{initialData ? "Sửa khoản vay" : "Thêm khoản vay mới"}</CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Loại vay</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as "unsecured" | "mortgage" })}
                className="w-full mt-1 px-3 py-2 border rounded-lg text-sm bg-background"
              >
                <option value="unsecured">Vay tín chấp</option>
                <option value="mortgage">Vay thế chấp</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">Chọn ngân hàng (tùy chọn)</label>
              <select
                value={formData.bankId || ""}
                onChange={(e) => handleBankSelect(e.target.value)}
                className="w-full mt-1 px-3 py-2 border rounded-lg text-sm bg-background"
              >
                <option value="">-- Nhập thủ công --</option>
                {bankFormulas
                  .filter((b) => b.loanType === formData.type)
                  .map((bank) => (
                    <option key={bank.id} value={bank.id}>
                      {bank.bankName} ({bank.interestRate}%/năm)
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">
                {formData.type === "mortgage" ? "Tên bất động sản" : "Tên khoản vay"}
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
            </div>

            {formData.type === "mortgage" && (
              <div>
                <label className="text-sm font-medium">Giá trị tài sản (đ)</label>
                <input
                  type="number"
                  value={formData.collateralValue || 0}
                  onChange={(e) => setFormData({ ...formData, collateralValue: Number(e.target.value) })}
                  className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                  required
                />
              </div>
            )}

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

export function LoanManagement({
  bankFormulas = [],
}: {
  bankFormulas?: Array<{
    id: string
    bankName: string
    loanType: "mortgage" | "unsecured"
    interestRate: number
    processingFee: number
    monthlyManagementFee: number
  }>
}) {
  const [loans, setLoans] = useState<Loan[]>(initialLoans)
  const [showForm, setShowForm] = useState(false)
  const [editingLoan, setEditingLoan] = useState<Loan | undefined>()
  const [filterType, setFilterType] = useState<"all" | "unsecured" | "mortgage">("all")

  const filteredLoans = filterType === "all" ? loans : loans.filter((l) => l.type === filterType)

  const totalLoanAmount = filteredLoans.reduce((sum, loan) => sum + loan.loanAmount, 0)
  const totalPaid = filteredLoans.reduce((sum, loan) => sum + loan.paidAmount, 0)
  const totalRemaining = totalLoanAmount - totalPaid
  const totalMonthlyPayment = filteredLoans
    .filter((loan) => loan.status === "active")
    .reduce((sum, loan) => sum + loan.monthlyPayment, 0)
  const activeLoans = filteredLoans.filter((loan) => loan.status === "active").length

  const deleteLoan = (id: number) => {
    setLoans(loans.filter((loan) => loan.id !== id))
  }

  const handleAddLoan = (data: Omit<Loan, "id">) => {
    const newLoan: Loan = {
      ...data,
      id: Math.max(...loans.map((l) => l.id), 0) + 1,
    }
    setLoans([...loans, newLoan])
    setShowForm(false)
  }

  const handleEditLoan = (data: Omit<Loan, "id">) => {
    if (editingLoan) {
      setLoans(loans.map((l) => (l.id === editingLoan.id ? { ...data, id: editingLoan.id } : l)))
      setEditingLoan(undefined)
    }
  }

  return (
    <div className="space-y-6">
      {/* Filter Tabs */}
      <div className="flex gap-2">
        <Button
          variant={filterType === "all" ? "default" : "outline"}
          onClick={() => setFilterType("all")}
          className="gap-2"
        >
          Tất cả khoản vay
        </Button>
        <Button
          variant={filterType === "unsecured" ? "default" : "outline"}
          onClick={() => setFilterType("unsecured")}
          className="gap-2"
        >
          <Banknote className="w-4 h-4" />
          Tín chấp
        </Button>
        <Button
          variant={filterType === "mortgage" ? "default" : "outline"}
          onClick={() => setFilterType("mortgage")}
          className="gap-2"
        >
          <Home className="w-4 h-4" />
          Thế chấp
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tổng vay</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalLoanAmount.toLocaleString("vi-VN")}đ</div>
            <p className="text-xs text-muted-foreground mt-2">Tất cả khoản vay</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Đã trả</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">{totalPaid.toLocaleString("vi-VN")}đ</div>
            <p className="text-xs text-muted-foreground mt-2">
              {totalLoanAmount > 0 ? ((totalPaid / totalLoanAmount) * 100).toFixed(0) : 0}% hoàn thành
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Còn nợ</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{totalRemaining.toLocaleString("vi-VN")}đ</div>
            <p className="text-xs text-muted-foreground mt-2">Chưa thanh toán</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Thanh toán/tháng</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{totalMonthlyPayment.toLocaleString("vi-VN")}đ</div>
            <p className="text-xs text-muted-foreground mt-2">{activeLoans} khoản đang trả</p>
          </CardContent>
        </Card>
      </div>

      {/* Trend Chart */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Xu hướng nợ vay</CardTitle>
          <CardDescription>Lịch sử 5 tháng gần đây</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={loanTrendData}>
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
              <Bar dataKey="principal" fill="var(--chart-1)" radius={[8, 8, 0, 0]} name="Gốc còn lại" />
              <Bar dataKey="interest" fill="var(--chart-3)" radius={[8, 8, 0, 0]} name="Lãi suất" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={() => setShowForm(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Thêm khoản vay
        </Button>
      </div>

      <LoanFormModal
        isOpen={showForm || !!editingLoan}
        onClose={() => {
          setShowForm(false)
          setEditingLoan(undefined)
        }}
        onSubmit={editingLoan ? handleEditLoan : handleAddLoan}
        initialData={editingLoan}
        bankFormulas={bankFormulas}
      />

      {/* Loans List */}
      <div className="space-y-4">
        {filteredLoans.map((loan) => {
          const progressPercent = (loan.paidAmount / loan.loanAmount) * 100
          const isHighInterest = loan.interestRate > 9
          const equityPercent = loan.collateralValue
            ? ((loan.collateralValue - (loan.loanAmount - loan.paidAmount)) / loan.collateralValue) * 100
            : 0

          return (
            <Card key={loan.id} className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {loan.type === "mortgage" ? (
                        <Home className="w-5 h-5 text-primary" />
                      ) : (
                        <Banknote className="w-5 h-5 text-primary" />
                      )}
                      <h3 className="font-semibold text-foreground">{loan.name}</h3>
                      {isHighInterest && <AlertCircle className="w-5 h-5 text-destructive" title="Lãi suất cao" />}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {loan.bank} | Từ {loan.startDate} đến {loan.endDate}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setEditingLoan(loan)}>
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteLoan(loan.id)}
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
                    <span>{loan.paidAmount.toLocaleString("vi-VN")}đ</span>
                    <span>{loan.loanAmount.toLocaleString("vi-VN")}đ</span>
                  </div>
                </div>

                {/* Equity Bar for Mortgages */}
                {loan.type === "mortgage" && loan.collateralValue && (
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
                  </div>
                )}

                {/* Details Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
                  <div>
                    <p className="text-xs text-muted-foreground">Thanh toán/tháng</p>
                    <p className="font-semibold text-foreground">{loan.monthlyPayment.toLocaleString("vi-VN")}đ</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Tháng còn lại</p>
                    <p className="font-semibold text-foreground">{loan.remainingMonths} tháng</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Lãi suất</p>
                    <p className={`font-semibold ${isHighInterest ? "text-destructive" : "text-foreground"}`}>
                      {loan.interestRate}%/năm
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Trạng thái</p>
                    <p className={`font-semibold ${loan.status === "completed" ? "text-accent" : "text-primary"}`}>
                      {loan.status === "completed" ? "Hoàn thành" : "Đang trả"}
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
