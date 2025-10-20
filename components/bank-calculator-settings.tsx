"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Edit2, Save, X, Plus, Trash2, Calculator } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

interface BankFormula {
  id: string
  bankName: string
  loanType: "mortgage" | "unsecured" | "installment"
  interestRate: number
  processingFee: number
  monthlyManagementFee: number
  description: string
}

interface LoanCalculation {
  principal: number
  monthlyPayment: number
  totalInterest: number
  totalCost: number
  monthlyBreakdown: Array<{
    month: number
    payment: number
    principal: number
    interest: number
    balance: number
  }>
}

export function BankCalculatorSettings() {
  const [formulas, setFormulas] = useState<BankFormula[]>([
    {
      id: "1",
      bankName: "Vietcombank",
      loanType: "mortgage",
      interestRate: 5.5,
      processingFee: 0.5,
      monthlyManagementFee: 0,
      description: "Vay thế chấp bất động sản",
    },
    {
      id: "2",
      bankName: "Techcombank",
      loanType: "unsecured",
      interestRate: 8.5,
      processingFee: 1,
      monthlyManagementFee: 0.1,
      description: "Vay tín chấp cá nhân",
    },
    {
      id: "3",
      bankName: "Agribank",
      loanType: "installment",
      interestRate: 0,
      processingFee: 0,
      monthlyManagementFee: 0,
      description: "Trả góp 0% lãi suất",
    },
  ])

  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingFormula, setEditingFormula] = useState<BankFormula | null>(null)
  const [showCalculator, setShowCalculator] = useState(false)
  const [calculatorData, setCalculatorData] = useState({
    formulaId: "",
    principal: 100000000,
    months: 120,
  })
  const [calculationResult, setCalculationResult] = useState<LoanCalculation | null>(null)

  const handleAddFormula = () => {
    const newFormula: BankFormula = {
      id: Date.now().toString(),
      bankName: "Ngân hàng mới",
      loanType: "mortgage",
      interestRate: 5,
      processingFee: 0.5,
      monthlyManagementFee: 0,
      description: "",
    }
    setFormulas([...formulas, newFormula])
    setEditingId(newFormula.id)
    setEditingFormula(newFormula)
  }

  const handleEditFormula = (formula: BankFormula) => {
    setEditingId(formula.id)
    setEditingFormula({ ...formula })
  }

  const handleSaveFormula = () => {
    if (editingFormula) {
      setFormulas(formulas.map((f) => (f.id === editingFormula.id ? editingFormula : f)))
      setEditingId(null)
      setEditingFormula(null)
    }
  }

  const handleDeleteFormula = (id: string) => {
    setFormulas(formulas.filter((f) => f.id !== id))
  }

  const calculateLoan = () => {
    const formula = formulas.find((f) => f.id === calculatorData.formulaId)
    if (!formula) return

    const principal = calculatorData.principal
    const months = calculatorData.months
    const monthlyRate = formula.interestRate / 100 / 12
    const processingFeeAmount = (principal * formula.processingFee) / 100
    const principalWithFee = principal + processingFeeAmount

    // Tính toán khoản trả góp hàng tháng
    let monthlyPayment = 0
    if (monthlyRate === 0) {
      monthlyPayment = principalWithFee / months
    } else {
      monthlyPayment =
        (principalWithFee * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1)
    }

    // Thêm phí quản lý hàng tháng
    monthlyPayment += (principal * formula.monthlyManagementFee) / 100

    // Tính toán chi tiết từng tháng
    const monthlyBreakdown = []
    let balance = principalWithFee
    let totalInterest = 0

    for (let i = 1; i <= months; i++) {
      const interestPayment = balance * monthlyRate
      const principalPayment = monthlyPayment - interestPayment - (principal * formula.monthlyManagementFee) / 100
      balance -= principalPayment
      totalInterest += interestPayment

      monthlyBreakdown.push({
        month: i,
        payment: monthlyPayment,
        principal: Math.max(0, principalPayment),
        interest: interestPayment,
        balance: Math.max(0, balance),
      })
    }

    const totalCost = monthlyPayment * months

    setCalculationResult({
      principal: principalWithFee,
      monthlyPayment,
      totalInterest,
      totalCost,
      monthlyBreakdown: monthlyBreakdown.slice(0, 12), // Hiển thị 12 tháng đầu
    })
  }

  const loanTypeLabels = {
    mortgage: "Vay thế chấp",
    unsecured: "Vay tín chấp",
    installment: "Trả góp",
  }

  return (
    <div className="space-y-6">
      {/* Bank Formulas Management */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Công thức tính toán ngân hàng</CardTitle>
              <CardDescription>Quản lý lãi suất và phí của các ngân hàng</CardDescription>
            </div>
            <Button onClick={handleAddFormula} className="gap-2">
              <Plus className="w-4 h-4" />
              Thêm ngân hàng
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {formulas.map((formula) => (
              <div key={formula.id} className="p-4 border rounded-lg">
                {editingId === formula.id && editingFormula ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium">Tên ngân hàng</label>
                        <Input
                          value={editingFormula.bankName}
                          onChange={(e) => setEditingFormula({ ...editingFormula, bankName: e.target.value })}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Loại vay</label>
                        <select
                          value={editingFormula.loanType}
                          onChange={(e) =>
                            setEditingFormula({
                              ...editingFormula,
                              loanType: e.target.value as BankFormula["loanType"],
                            })
                          }
                          className="w-full mt-1 px-3 py-2 border rounded-md bg-background"
                        >
                          <option value="mortgage">Vay thế chấp</option>
                          <option value="unsecured">Vay tín chấp</option>
                          <option value="installment">Trả góp</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Lãi suất hàng năm (%)</label>
                        <Input
                          type="number"
                          step="0.1"
                          value={editingFormula.interestRate}
                          onChange={(e) =>
                            setEditingFormula({
                              ...editingFormula,
                              interestRate: Number.parseFloat(e.target.value),
                            })
                          }
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Phí phát hành (%)</label>
                        <Input
                          type="number"
                          step="0.1"
                          value={editingFormula.processingFee}
                          onChange={(e) =>
                            setEditingFormula({
                              ...editingFormula,
                              processingFee: Number.parseFloat(e.target.value),
                            })
                          }
                          className="mt-1"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="text-sm font-medium">Phí quản lý hàng tháng (%)</label>
                        <Input
                          type="number"
                          step="0.01"
                          value={editingFormula.monthlyManagementFee}
                          onChange={(e) =>
                            setEditingFormula({
                              ...editingFormula,
                              monthlyManagementFee: Number.parseFloat(e.target.value),
                            })
                          }
                          className="mt-1"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="text-sm font-medium">Mô tả</label>
                        <Input
                          value={editingFormula.description}
                          onChange={(e) => setEditingFormula({ ...editingFormula, description: e.target.value })}
                          placeholder="Ví dụ: Vay thế chấp bất động sản"
                          className="mt-1"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 justify-end">
                      <Button size="sm" onClick={handleSaveFormula} className="gap-2">
                        <Save className="w-4 h-4" />
                        Lưu
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setEditingId(null)
                          setEditingFormula(null)
                        }}
                        className="gap-2"
                      >
                        <X className="w-4 h-4" />
                        Hủy
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{formula.bankName}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{formula.description}</p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                        <div>
                          <p className="text-xs text-muted-foreground">Loại vay</p>
                          <p className="font-medium">{loanTypeLabels[formula.loanType]}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Lãi suất</p>
                          <p className="font-medium">{formula.interestRate}%/năm</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Phí phát hành</p>
                          <p className="font-medium">{formula.processingFee}%</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Phí quản lý</p>
                          <p className="font-medium">{formula.monthlyManagementFee}%/tháng</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button size="sm" variant="outline" onClick={() => handleEditFormula(formula)} className="gap-2">
                        <Edit2 className="w-4 h-4" />
                        Sửa
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteFormula(formula.id)}
                        className="gap-2 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                        Xóa
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Loan Calculator */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Máy tính khoản vay</CardTitle>
              <CardDescription>Tính toán khoản trả góp hàng tháng</CardDescription>
            </div>
            <Button
              onClick={() => setShowCalculator(!showCalculator)}
              variant={showCalculator ? "default" : "outline"}
              className="gap-2"
            >
              <Calculator className="w-4 h-4" />
              {showCalculator ? "Ẩn" : "Hiển thị"}
            </Button>
          </div>
        </CardHeader>
        {showCalculator && (
          <CardContent>
            <div className="space-y-6">
              {/* Calculator Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium">Chọn ngân hàng</label>
                  <select
                    value={calculatorData.formulaId}
                    onChange={(e) => setCalculatorData({ ...calculatorData, formulaId: e.target.value })}
                    className="w-full mt-1 px-3 py-2 border rounded-md bg-background"
                  >
                    <option value="">-- Chọn ngân hàng --</option>
                    {formulas.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.bankName} - {loanTypeLabels[f.loanType]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Số tiền vay (đ)</label>
                  <Input
                    type="number"
                    value={calculatorData.principal}
                    onChange={(e) =>
                      setCalculatorData({
                        ...calculatorData,
                        principal: Number.parseFloat(e.target.value),
                      })
                    }
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Kỳ hạn (tháng)</label>
                  <Input
                    type="number"
                    value={calculatorData.months}
                    onChange={(e) =>
                      setCalculatorData({
                        ...calculatorData,
                        months: Number.parseInt(e.target.value),
                      })
                    }
                    className="mt-1"
                  />
                </div>
              </div>

              <Button onClick={calculateLoan} className="w-full gap-2">
                <Calculator className="w-4 h-4" />
                Tính toán
              </Button>

              {/* Calculation Results */}
              {calculationResult && (
                <div className="space-y-6">
                  {/* Summary Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card className="bg-muted/50">
                      <CardContent className="pt-6">
                        <p className="text-xs text-muted-foreground mb-1">Số tiền vay</p>
                        <p className="text-lg font-bold">{calculationResult.principal.toLocaleString("vi-VN")}đ</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-muted/50">
                      <CardContent className="pt-6">
                        <p className="text-xs text-muted-foreground mb-1">Trả góp/tháng</p>
                        <p className="text-lg font-bold">
                          {calculationResult.monthlyPayment.toLocaleString("vi-VN", {
                            maximumFractionDigits: 0,
                          })}
                          đ
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-muted/50">
                      <CardContent className="pt-6">
                        <p className="text-xs text-muted-foreground mb-1">Tổng lãi suất</p>
                        <p className="text-lg font-bold">
                          {calculationResult.totalInterest.toLocaleString("vi-VN", {
                            maximumFractionDigits: 0,
                          })}
                          đ
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-muted/50">
                      <CardContent className="pt-6">
                        <p className="text-xs text-muted-foreground mb-1">Tổng chi phí</p>
                        <p className="text-lg font-bold">
                          {calculationResult.totalCost.toLocaleString("vi-VN", {
                            maximumFractionDigits: 0,
                          })}
                          đ
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Monthly Breakdown Chart */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Chi tiết 12 tháng đầu</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={calculationResult.monthlyBreakdown}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                          <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                          <YAxis stroke="var(--muted-foreground)" />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "var(--card)",
                              border: "1px solid var(--border)",
                              borderRadius: "8px",
                            }}
                            formatter={(value) =>
                              `${(value as number).toLocaleString("vi-VN", {
                                maximumFractionDigits: 0,
                              })}đ`
                            }
                          />
                          <Legend />
                          <Bar dataKey="principal" fill="var(--chart-1)" name="Gốc" radius={[4, 4, 0, 0]} />
                          <Bar dataKey="interest" fill="var(--chart-2)" name="Lãi" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  {/* Monthly Table */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Bảng chi tiết trả góp</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b">
                              <th className="text-left py-2 px-2">Tháng</th>
                              <th className="text-right py-2 px-2">Trả góp</th>
                              <th className="text-right py-2 px-2">Gốc</th>
                              <th className="text-right py-2 px-2">Lãi</th>
                              <th className="text-right py-2 px-2">Dư nợ</th>
                            </tr>
                          </thead>
                          <tbody>
                            {calculationResult.monthlyBreakdown.map((row) => (
                              <tr key={row.month} className="border-b hover:bg-muted/50">
                                <td className="py-2 px-2">{row.month}</td>
                                <td className="text-right py-2 px-2">
                                  {row.payment.toLocaleString("vi-VN", {
                                    maximumFractionDigits: 0,
                                  })}
                                  đ
                                </td>
                                <td className="text-right py-2 px-2">
                                  {row.principal.toLocaleString("vi-VN", {
                                    maximumFractionDigits: 0,
                                  })}
                                  đ
                                </td>
                                <td className="text-right py-2 px-2">
                                  {row.interest.toLocaleString("vi-VN", {
                                    maximumFractionDigits: 0,
                                  })}
                                  đ
                                </td>
                                <td className="text-right py-2 px-2">
                                  {row.balance.toLocaleString("vi-VN", {
                                    maximumFractionDigits: 0,
                                  })}
                                  đ
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  )
}
