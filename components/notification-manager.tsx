"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Bell, BellOff } from "lucide-react"

interface PaymentAlert {
  id: string
  title: string
  body: string
  daysUntilDue: number
  type: "credit-card" | "loan" | "installment"
}

export function NotificationManager({ alerts }: { alerts: PaymentAlert[] }) {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false)
  const [subscription, setSubscription] = useState<PushSubscription | null>(null)

  useEffect(() => {
    if ("serviceWorker" in navigator && "PushManager" in window) {
      checkNotificationPermission()
    }
  }, [])

  const checkNotificationPermission = async () => {
    if (Notification.permission === "granted") {
      setNotificationsEnabled(true)
      const registration = await navigator.serviceWorker.ready
      const sub = await registration.pushManager.getSubscription()
      setSubscription(sub)
    }
  }

  const requestNotificationPermission = async () => {
    if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
      alert("Trình duyệt của bạn không hỗ trợ thông báo push")
      return
    }

    try {
      const permission = await Notification.requestPermission()
      if (permission === "granted") {
        setNotificationsEnabled(true)
        const registration = await navigator.serviceWorker.ready
        const sub = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
        })
        setSubscription(sub)
      }
    } catch (error) {
      console.error("Lỗi khi yêu cầu quyền thông báo:", error)
    }
  }

  const sendTestNotification = async (alert: PaymentAlert) => {
    if (!subscription) {
      await requestNotificationPermission()
      return
    }

    try {
      await fetch("/api/send-notification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subscription,
          title: alert.title,
          body: alert.body,
          tag: alert.id,
          requireInteraction: alert.daysUntilDue <= 3,
        }),
      })
    } catch (error) {
      console.error("Lỗi khi gửi thông báo:", error)
    }
  }

  const toggleNotifications = async () => {
    if (notificationsEnabled) {
      if (subscription) {
        await subscription.unsubscribe()
      }
      setNotificationsEnabled(false)
      setSubscription(null)
    } else {
      await requestNotificationPermission()
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div>
          <h3 className="font-semibold text-gray-900">Thông báo push</h3>
          <p className="text-sm text-gray-600">{notificationsEnabled ? "Đã bật thông báo" : "Chưa bật thông báo"}</p>
        </div>
        <Button onClick={toggleNotifications} variant={notificationsEnabled ? "default" : "outline"} size="sm">
          {notificationsEnabled ? (
            <>
              <Bell className="w-4 h-4 mr-2" />
              Tắt
            </>
          ) : (
            <>
              <BellOff className="w-4 h-4 mr-2" />
              Bật
            </>
          )}
        </Button>
      </div>

      {alerts.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-semibold text-gray-900">Khoản thanh toán sắp đến hạn</h4>
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className="p-3 bg-gray-50 rounded-lg border border-gray-200 flex items-start justify-between"
            >
              <div className="flex-1">
                <p className="font-medium text-gray-900">{alert.title}</p>
                <p className="text-sm text-gray-600">{alert.body}</p>
                <p className="text-xs text-gray-500 mt-1">Còn {alert.daysUntilDue} ngày</p>
              </div>
              <Button
                onClick={() => sendTestNotification(alert)}
                variant="outline"
                size="sm"
                disabled={!notificationsEnabled}
              >
                Nhắc nhở
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
