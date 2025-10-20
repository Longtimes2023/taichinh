"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Loader2, Send, Sparkles } from "lucide-react"

interface AIAdvisorProps {
  totalIncome: number
  totalExpense: number
  balance: number
  totalDebt: number
  savingsRate: number
  creditCardUsage: number
  creditCardLimit: number
  aiConfig?: {
    provider: string
    baseUrl?: string
    apiKey?: string
    model?: string
  }
}

export function AIAdvisor({
  totalIncome,
  totalExpense,
  balance,
  totalDebt,
  savingsRate,
  creditCardUsage,
  creditCardLimit,
  aiConfig,
}: AIAdvisorProps) {
  const [advice, setAdvice] = useState<string>("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>("")

  const getFinancialAnalysis = async () => {
    if (!aiConfig?.apiKey) {
      setError("Vui lòng cấu hình AI trong phần cài đặt")
      return
    }

    setLoading(true)
    setError("")
    setAdvice("")

    try {
      const prompt = `Bạn là một chuyên gia tài chính cá nhân. Phân tích tình hình tài chính sau và đưa ra 3-5 lời khuyên cụ thể:

Thu nhập hàng tháng: ${totalIncome.toLocaleString("vi-VN")}đ
Chi tiêu hàng tháng: ${totalExpense.toLocaleString("vi-VN")}đ
Số dư hiện tại: ${balance.toLocaleString("vi-VN")}đ
Tổng nợ: ${totalDebt.toLocaleString("vi-VN")}đ
Tỷ lệ tiết kiệm: ${savingsRate.toFixed(1)}%
Sử dụng hạn mức thẻ: ${creditCardUsage.toLocaleString("vi-VN")}đ / ${creditCardLimit.toLocaleString("vi-VN")}đ (${((creditCardUsage / creditCardLimit) * 100).toFixed(1)}%)

Hãy đưa ra lời khuyên chi tiết, thực tế và có thể thực hiện được để cải thiện tình hình tài chính.`

      const response = await fetch("/api/ai-advice", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
          aiConfig,
        }),
      })

      if (!response.ok) {
        throw new Error("Không thể lấy lời khuyên từ AI")
      }

      const data = await response.json()
      setAdvice(data.advice)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Có lỗi xảy ra")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-lg bg-gradient-to-br from-primary/5 to-accent/5">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <div>
              <CardTitle>AI Advisor - Trợ lý tài chính thông minh</CardTitle>
              <CardDescription>Nhận lời khuyên cá nhân hóa từ AI dựa trên tình hình tài chính của bạn</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {error && (
              <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            {advice && (
              <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg space-y-3">
                <h3 className="font-semibold text-foreground">Lời khuyên từ AI:</h3>
                <div className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">{advice}</div>
              </div>
            )}

            <Button
              onClick={getFinancialAnalysis}
              disabled={loading || !aiConfig?.apiKey}
              className="w-full gap-2"
              size="lg"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Đang phân tích...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Nhận lời khuyên từ AI
                </>
              )}
            </Button>

            {!aiConfig?.apiKey && (
              <p className="text-xs text-muted-foreground text-center">
                Vui lòng cấu hình AI trong phần cài đặt để sử dụng tính năng này
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Financial Summary for AI Analysis */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-sm">Dữ liệu phân tích</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Thu nhập</p>
              <p className="font-semibold">{totalIncome.toLocaleString("vi-VN")}đ</p>
            </div>
            <div>
              <p className="text-muted-foreground">Chi tiêu</p>
              <p className="font-semibold">{totalExpense.toLocaleString("vi-VN")}đ</p>
            </div>
            <div>
              <p className="text-muted-foreground">Số dư</p>
              <p className="font-semibold text-accent">{balance.toLocaleString("vi-VN")}đ</p>
            </div>
            <div>
              <p className="text-muted-foreground">Tổng nợ</p>
              <p className="font-semibold text-destructive">{totalDebt.toLocaleString("vi-VN")}đ</p>
            </div>
            <div>
              <p className="text-muted-foreground">Tỷ lệ tiết kiệm</p>
              <p className="font-semibold">{savingsRate.toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-muted-foreground">Sử dụng thẻ</p>
              <p className="font-semibold">{((creditCardUsage / creditCardLimit) * 100).toFixed(1)}%</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
