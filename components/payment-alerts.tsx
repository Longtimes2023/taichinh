"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, Calendar, CreditCard, Banknote, Home } from "lucide-react"

interface PaymentAlert {
  id: string
  type: "credit-card" | "installment" | "unsecured-loan" | "mortgage"
  name: string
  amount: number
  dueDate: string
  daysUntilDue: number
  priority: "urgent" | "warning" | "info"
}

interface PaymentAlertsProps {
  creditCards: any[]
  installments: any[]
  unsecuredLoans: any[]
  mortgages: any[]
}

export function PaymentAlerts({ creditCards, installments, unsecuredLoans, mortgages }: PaymentAlertsProps) {
  const getPaymentAlerts = (): PaymentAlert[] => {
    const alerts: PaymentAlert[] = []
    const today = new Date()

    // Credit card alerts
    creditCards.forEach((card) => {
      const dueDate = new Date(card.dueDate)
      const daysUntilDue = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

      if (daysUntilDue <= 7 && daysUntilDue > 0) {
        alerts.push({
          id: `cc-${card.id}`,
          type: "credit-card",
          name: `${card.name} - Thanh toán`,
          amount: card.balance,
          dueDate: card.dueDate,
          daysUntilDue,
          priority: daysUntilDue <= 2 ? "urgent" : "warning",
        })
      }
    })

    // Installment alerts
    installments.forEach((inst) => {
      const nextPaymentDate = new Date(inst.nextPaymentDate)
      const daysUntilDue = Math.ceil((nextPaymentDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

      if (daysUntilDue <= 7 && daysUntilDue > 0) {
        alerts.push({
          id: `inst-${inst.id}`,
          type: "installment",
          name: `${inst.description} - Trả góp`,
          amount: inst.monthlyPayment,
          dueDate: inst.nextPaymentDate,
          daysUntilDue,
          priority: daysUntilDue <= 2 ? "urgent" : "warning",
        })
      }
    })

    // Unsecured loan alerts
    unsecuredLoans.forEach((loan) => {
      const nextPaymentDate = new Date(loan.nextPaymentDate)
      const daysUntilDue = Math.ceil((nextPaymentDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

      if (daysUntilDue <= 7 && daysUntilDue > 0) {
        alerts.push({
          id: `ul-${loan.id}`,
          type: "unsecured-loan",
          name: `${loan.lenderName} - Vay tín chấp`,
          amount: loan.monthlyPayment,
          dueDate: loan.nextPaymentDate,
          daysUntilDue,
          priority: daysUntilDue <= 2 ? "urgent" : "warning",
        })
      }
    })

    // Mortgage alerts
    mortgages.forEach((mortgage) => {
      const nextPaymentDate = new Date(mortgage.nextPaymentDate)
      const daysUntilDue = Math.ceil((nextPaymentDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

      if (daysUntilDue <= 7 && daysUntilDue > 0) {
        alerts.push({
          id: `mort-${mortgage.id}`,
          type: "mortgage",
          name: `${mortgage.propertyAddress} - Vay thế chấp`,
          amount: mortgage.monthlyPayment,
          dueDate: mortgage.nextPaymentDate,
          daysUntilDue,
          priority: daysUntilDue <= 2 ? "urgent" : "warning",
        })
      }
    })

    return alerts.sort((a, b) => a.daysUntilDue - b.daysUntilDue)
  }

  const alerts = getPaymentAlerts()

  const getIcon = (type: string) => {
    switch (type) {
      case "credit-card":
        return <CreditCard className="w-5 h-5" />
      case "installment":
        return <Banknote className="w-5 h-5" />
      case "unsecured-loan":
        return <Banknote className="w-5 h-5" />
      case "mortgage":
        return <Home className="w-5 h-5" />
      default:
        return <AlertCircle className="w-5 h-5" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-destructive/10 border-destructive/30 text-destructive"
      case "warning":
        return "bg-yellow-500/10 border-yellow-500/30 text-yellow-700"
      case "info":
        return "bg-blue-500/10 border-blue-500/30 text-blue-700"
      default:
        return "bg-muted/50"
    }
  }

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-destructive" />
          <div>
            <CardTitle>Thông báo thanh toán</CardTitle>
            <CardDescription>Các khoản thanh toán sắp đến hạn (7 ngày tới)</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {alerts.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">Không có khoản thanh toán sắp đến hạn</p>
          </div>
        ) : (
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div key={alert.id} className={`p-4 rounded-lg border-2 ${getPriorityColor(alert.priority)}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="mt-1">{getIcon(alert.type)}</div>
                    <div className="flex-1">
                      <p className="font-medium">{alert.name}</p>
                      <div className="flex items-center gap-2 mt-1 text-sm">
                        <Calendar className="w-4 h-4" />
                        <span>
                          {alert.daysUntilDue === 0
                            ? "Hôm nay"
                            : alert.daysUntilDue === 1
                              ? "Ngày mai"
                              : `Còn ${alert.daysUntilDue} ngày`}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">{alert.amount.toLocaleString("vi-VN")}đ</p>
                    <p className="text-xs opacity-75">{alert.dueDate}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
