"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BalanceSettings } from "./balance-settings"
import { NotificationSettings } from "./notification-settings"
import { BankCalculatorSettings } from "./bank-calculator-settings"
import { AISettings } from "./ai-settings"
import { NotificationManager } from "./notification-manager"
import { Settings, Bell, Banknote, HelpCircle, Sparkles } from "lucide-react"

interface PaymentAlert {
  id: string
  title: string
  body: string
  daysUntilDue: number
  type: "credit-card" | "loan" | "installment"
}

interface SettingsPageProps {
  initialBalance: number
  onBalanceChange: (balance: number) => void
  paymentAlerts: PaymentAlert[]
}

export function SettingsPage({ initialBalance, onBalanceChange, paymentAlerts }: SettingsPageProps) {
  const [notificationSettings, setNotificationSettings] = useState({
    scanDays: 7,
    notificationTimes: [3, 2, 1],
  })

  return (
    <div className="space-y-6">
      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-5 mb-6">
          <TabsTrigger value="general" className="gap-2">
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline">Chung</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="w-4 h-4" />
            <span className="hidden sm:inline">Thông báo</span>
          </TabsTrigger>
          <TabsTrigger value="banking" className="gap-2">
            <Banknote className="w-4 h-4" />
            <span className="hidden sm:inline">Ngân hàng</span>
          </TabsTrigger>
          <TabsTrigger value="ai" className="gap-2">
            <Sparkles className="w-4 h-4" />
            <span className="hidden sm:inline">AI</span>
          </TabsTrigger>
          <TabsTrigger value="help" className="gap-2">
            <HelpCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Hướng dẫn</span>
          </TabsTrigger>
        </TabsList>

        {/* General Settings Tab */}
        <TabsContent value="general" className="space-y-6">
          <BalanceSettings initialBalance={initialBalance} onBalanceChange={onBalanceChange} />
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <NotificationSettings onSettingsChange={setNotificationSettings} />
          <NotificationManager alerts={paymentAlerts} />
        </TabsContent>

        {/* Banking Tab */}
        <TabsContent value="banking" className="space-y-6">
          <BankCalculatorSettings />
        </TabsContent>

        {/* AI Settings Tab */}
        <TabsContent value="ai" className="space-y-6">
          <AISettings />
        </TabsContent>

        {/* Help Tab */}
        <TabsContent value="help" className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Hướng dẫn sử dụng</CardTitle>
              <CardDescription>Tìm hiểu cách sử dụng các tính năng của dashboard</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* General Help */}
              <div className="border-b pb-6">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  Cài đặt chung
                </h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>
                    <strong>Số dư ban đầu:</strong> Đây là điểm khởi đầu để tính toán số dư hiện tại của bạn. Bạn có thể
                    cập nhật nó bất kỳ lúc nào khi số dư thay đổi.
                  </p>
                </div>
              </div>

              {/* Notification Help */}
              <div className="border-b pb-6">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  Cài đặt thông báo
                </h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>
                    <strong>Khoảng thời gian quét:</strong> Hệ thống sẽ quét các khoản thanh toán sắp đến hạn trong số
                    ngày bạn cài đặt. Ví dụ: 7 ngày sẽ quét các khoản thanh toán trong 7 ngày tới.
                  </p>
                  <p>
                    <strong>Số lần thông báo:</strong> Bạn có thể cài đặt nhiều lần thông báo trước ngày thanh toán. Ví
                    dụ: 3, 2, 1 ngày sẽ gửi 3 thông báo vào 3 ngày trước, 2 ngày trước, và 1 ngày trước ngày thanh toán.
                  </p>
                  <p>
                    <strong>Thông báo push:</strong> Bật thông báo push để nhận nhắc nhở trên thiết bị của bạn. Bạn cần
                    cấp quyền thông báo cho trình duyệt.
                  </p>
                </div>
              </div>

              {/* Banking Help */}
              <div className="border-b pb-6">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Banknote className="w-4 h-4" />
                  Công thức ngân hàng
                </h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>
                    <strong>Công thức tính toán:</strong> Thiết lập lãi suất, phí phát hành, và phí quản lý hàng tháng
                    cho từng ngân hàng. Khi thêm khoản vay, bạn có thể chọn ngân hàng để tự động áp dụng các công thức
                    này.
                  </p>
                  <p>
                    <strong>Máy tính khoản vay:</strong> Sử dụng máy tính để dự báo khoản trả góp hàng tháng, tổng lãi
                    suất, và chi phí toàn bộ trước khi vay.
                  </p>
                </div>
              </div>

              {/* PWA Help */}
              <div>
                <h3 className="font-semibold text-foreground mb-3">PWA & Ứng dụng</h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>
                    <strong>Cài đặt ứng dụng:</strong> Bạn có thể cài đặt dashboard này như một ứng dụng trên thiết bị
                    của mình. Nhấp vào nút "Cài đặt" ở góc trên cùng để bắt đầu.
                  </p>
                  <p>
                    <strong>Hoạt động offline:</strong> Ứng dụng sẽ lưu dữ liệu cục bộ trên thiết bị của bạn, cho phép
                    bạn sử dụng nó ngay cả khi không có kết nối internet.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
