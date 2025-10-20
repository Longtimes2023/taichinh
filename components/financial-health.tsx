"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { AlertCircle, CheckCircle2, AlertTriangle } from "lucide-react"

interface FinancialHealthProps {
  totalIncome: number
  totalExpense: number
  balance: number
  totalDebt: number
  totalAssets: number
  creditCardUsage: number
  creditCardLimit: number
  savingsRate: number
}

export function FinancialHealth({
  totalIncome,
  totalExpense,
  balance,
  totalDebt,
  totalAssets,
  creditCardUsage,
  creditCardLimit,
  savingsRate,
}: FinancialHealthProps) {
  // Calculate financial health metrics
  const debtToIncomeRatio = totalIncome > 0 ? (totalDebt / totalIncome) * 100 : 0
  const creditUtilization = creditCardLimit > 0 ? (creditCardUsage / creditCardLimit) * 100 : 0
  const netWorth = totalAssets - totalDebt
  const expenseRatio = totalIncome > 0 ? (totalExpense / totalIncome) * 100 : 0
  const emergencyFundMonths = totalExpense > 0 ? balance / totalExpense : 0

  // Determine health score (0-100)
  let healthScore = 100
  if (debtToIncomeRatio > 50) healthScore -= 20
  else if (debtToIncomeRatio > 30) healthScore -= 10
  if (creditUtilization > 80) healthScore -= 15
  else if (creditUtilization > 50) healthScore -= 5
  if (expenseRatio > 80) healthScore -= 15
  else if (expenseRatio > 60) healthScore -= 5
  if (emergencyFundMonths < 3) healthScore -= 10
  else if (emergencyFundMonths < 6) healthScore -= 5

  healthScore = Math.max(0, Math.min(100, healthScore))

  // Determine health status
  const getHealthStatus = () => {
    if (healthScore >= 80) return { label: "Xuất sắc", color: "text-green-600", bgColor: "bg-green-50" }
    if (healthScore >= 60) return { label: "Tốt", color: "text-blue-600", bgColor: "bg-blue-50" }
    if (healthScore >= 40) return { label: "Trung bình", color: "text-yellow-600", bgColor: "bg-yellow-50" }
    return { label: "Cần cải thiện", color: "text-red-600", bgColor: "bg-red-50" }
  }

  const status = getHealthStatus()

  return (
    <div className="space-y-6">
      {/* Main Health Score */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Sức khỏe tài chính cá nhân</CardTitle>
          <CardDescription>Đánh giá toàn diện tình hình tài chính của bạn</CardDescription>
        </CardHeader>
        <CardContent>
          <div className={`p-6 rounded-lg ${status.bgColor} mb-6`}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Điểm sức khỏe tài chính</p>
                <p className={`text-4xl font-bold ${status.color}`}>{healthScore}/100</p>
                <p className={`text-lg font-semibold ${status.color} mt-2`}>{status.label}</p>
              </div>
              <div className="text-5xl">
                {healthScore >= 80 ? "✓" : healthScore >= 60 ? "→" : healthScore >= 40 ? "!" : "✕"}
              </div>
            </div>
            <Progress value={healthScore} className="h-3" />
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Debt to Income Ratio */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Tỷ lệ nợ/Thu nhập</CardTitle>
              {debtToIncomeRatio <= 30 ? (
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              ) : debtToIncomeRatio <= 50 ? (
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600" />
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">{debtToIncomeRatio.toFixed(1)}%</div>
            <Progress value={Math.min(debtToIncomeRatio, 100)} className="h-2 mb-2" />
            <p className="text-xs text-muted-foreground">
              {debtToIncomeRatio <= 30
                ? "Tuyệt vời - Nợ dưới kiểm soát"
                : debtToIncomeRatio <= 50
                  ? "Chấp nhận được - Theo dõi nợ"
                  : "Cao - Cần giảm nợ"}
            </p>
          </CardContent>
        </Card>

        {/* Credit Utilization */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Sử dụng hạn mức thẻ</CardTitle>
              {creditUtilization <= 30 ? (
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              ) : creditUtilization <= 50 ? (
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600" />
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">{creditUtilization.toFixed(1)}%</div>
            <Progress value={creditUtilization} className="h-2 mb-2" />
            <p className="text-xs text-muted-foreground">
              {creditUtilization <= 30
                ? "Tuyệt vời - Sử dụng hợp lý"
                : creditUtilization <= 50
                  ? "Chấp nhận được - Có thể tăng"
                  : "Cao - Giảm sử dụng"}
            </p>
          </CardContent>
        </Card>

        {/* Expense Ratio */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Tỷ lệ chi tiêu</CardTitle>
              {expenseRatio <= 50 ? (
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              ) : expenseRatio <= 70 ? (
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600" />
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">{expenseRatio.toFixed(1)}%</div>
            <Progress value={expenseRatio} className="h-2 mb-2" />
            <p className="text-xs text-muted-foreground">
              {expenseRatio <= 50
                ? "Tuyệt vời - Chi tiêu hợp lý"
                : expenseRatio <= 70
                  ? "Chấp nhận được - Có thể tiết kiệm"
                  : "Cao - Cần cắt giảm chi tiêu"}
            </p>
          </CardContent>
        </Card>

        {/* Emergency Fund */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Quỹ dự phòng</CardTitle>
              {emergencyFundMonths >= 6 ? (
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              ) : emergencyFundMonths >= 3 ? (
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600" />
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">{emergencyFundMonths.toFixed(1)} tháng</div>
            <Progress value={Math.min((emergencyFundMonths / 6) * 100, 100)} className="h-2 mb-2" />
            <p className="text-xs text-muted-foreground">
              {emergencyFundMonths >= 6
                ? "Tuyệt vời - Đủ dự phòng"
                : emergencyFundMonths >= 3
                  ? "Chấp nhận được - Nên tăng"
                  : "Thấp - Ưu tiên tiết kiệm"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Net Worth & Savings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tài sản ròng</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${netWorth >= 0 ? "text-green-600" : "text-red-600"}`}>
              {netWorth.toLocaleString("vi-VN")}đ
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Tài sản: {totalAssets.toLocaleString("vi-VN")}đ - Nợ: {totalDebt.toLocaleString("vi-VN")}đ
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tỷ lệ tiết kiệm</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">{savingsRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground mt-2">
              Tiết kiệm: {balance.toLocaleString("vi-VN")}đ / Thu nhập: {totalIncome.toLocaleString("vi-VN")}đ
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recommendations */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Gợi ý cải thiện</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {debtToIncomeRatio > 50 && (
              <div className="flex gap-3 p-3 bg-red-50 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-red-900">Giảm nợ</p>
                  <p className="text-sm text-red-800">Tỷ lệ nợ/thu nhập quá cao. Ưu tiên trả nợ.</p>
                </div>
              </div>
            )}
            {creditUtilization > 80 && (
              <div className="flex gap-3 p-3 bg-yellow-50 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-yellow-900">Giảm sử dụng thẻ</p>
                  <p className="text-sm text-yellow-800">Hạn mức thẻ đang được sử dụng quá cao.</p>
                </div>
              </div>
            )}
            {expenseRatio > 70 && (
              <div className="flex gap-3 p-3 bg-orange-50 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-orange-900">Cắt giảm chi tiêu</p>
                  <p className="text-sm text-orange-800">Chi tiêu chiếm quá nhiều thu nhập. Xem xét cắt giảm.</p>
                </div>
              </div>
            )}
            {emergencyFundMonths < 3 && (
              <div className="flex gap-3 p-3 bg-red-50 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-red-900">Tăng quỹ dự phòng</p>
                  <p className="text-sm text-red-800">Quỹ dự phòng thấp. Nên tiết kiệm 3-6 tháng chi tiêu.</p>
                </div>
              </div>
            )}
            {healthScore >= 80 && (
              <div className="flex gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-green-900">Tuyệt vời!</p>
                  <p className="text-sm text-green-800">Tài chính của bạn đang ở tình trạng tốt. Tiếp tục duy trì.</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
