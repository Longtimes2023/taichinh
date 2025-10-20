"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Bell, Save, X } from "lucide-react"

interface NotificationSetting {
  daysBeforeDue: number
}

interface NotificationSettingsProps {
  onSettingsChange?: (settings: {
    scanDays: number
    notificationTimes: number[]
  }) => void
}

export function NotificationSettings({ onSettingsChange }: NotificationSettingsProps) {
  const [scanDays, setScanDays] = useState(7)
  const [notificationTimes, setNotificationTimes] = useState([3, 2, 1])
  const [isEditing, setIsEditing] = useState(false)
  const [tempScanDays, setTempScanDays] = useState(scanDays.toString())
  const [tempNotificationTimes, setTempNotificationTimes] = useState(notificationTimes.map((t) => t.toString()))

  const handleSave = () => {
    const newScanDays = Number.parseInt(tempScanDays)
    const newNotificationTimes = tempNotificationTimes
      .map((t) => Number.parseInt(t))
      .filter((t) => !isNaN(t) && t > 0 && t <= newScanDays)
      .sort((a, b) => b - a)

    if (!isNaN(newScanDays) && newScanDays > 0 && newNotificationTimes.length > 0) {
      setScanDays(newScanDays)
      setNotificationTimes(newNotificationTimes)
      onSettingsChange?.({ scanDays: newScanDays, notificationTimes: newNotificationTimes })
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setTempScanDays(scanDays.toString())
    setTempNotificationTimes(notificationTimes.map((t) => t.toString()))
    setIsEditing(false)
  }

  const handleAddNotificationTime = () => {
    setTempNotificationTimes([...tempNotificationTimes, "1"])
  }

  const handleRemoveNotificationTime = (index: number) => {
    setTempNotificationTimes(tempNotificationTimes.filter((_, i) => i !== index))
  }

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Cài đặt thông báo thanh toán
        </CardTitle>
        <CardDescription>Thiết lập khoảng thời gian quét và số lần thông báo</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {isEditing ? (
            <div className="space-y-4">
              {/* Scan Days Setting */}
              <div className="p-4 bg-muted/50 rounded-lg">
                <label className="text-sm font-medium block mb-2">
                  Quét các khoản sắp đến hạn trong bao nhiêu ngày?
                </label>
                <Input
                  type="number"
                  min="1"
                  max="30"
                  value={tempScanDays}
                  onChange={(e) => setTempScanDays(e.target.value)}
                  placeholder="Nhập số ngày"
                  className="mb-2"
                />
                <p className="text-xs text-muted-foreground">
                  Hệ thống sẽ quét các khoản thanh toán sắp đến hạn trong {tempScanDays} ngày tới
                </p>
              </div>

              {/* Notification Times Setting */}
              <div className="p-4 bg-muted/50 rounded-lg">
                <label className="text-sm font-medium block mb-3">Số lần thông báo trước ngày thanh toán</label>
                <div className="space-y-2 mb-3">
                  {tempNotificationTimes.map((time, index) => (
                    <div key={index} className="flex gap-2 items-center">
                      <Input
                        type="number"
                        min="1"
                        max={Number.parseInt(tempScanDays) || 30}
                        value={time}
                        onChange={(e) => {
                          const newTimes = [...tempNotificationTimes]
                          newTimes[index] = e.target.value
                          setTempNotificationTimes(newTimes)
                        }}
                        placeholder="Nhập số ngày"
                        className="flex-1"
                      />
                      <span className="text-sm text-muted-foreground min-w-fit">ngày trước</span>
                      {tempNotificationTimes.length > 1 && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleRemoveNotificationTime(index)}
                          className="text-destructive hover:text-destructive"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
                <Button size="sm" variant="outline" onClick={handleAddNotificationTime} className="w-full">
                  + Thêm lần thông báo
                </Button>
                <p className="text-xs text-muted-foreground mt-3">
                  Ví dụ: Nếu cài đặt 3, 2, 1 ngày, bạn sẽ nhận 3 thông báo: 3 ngày trước, 2 ngày trước, và 1 ngày trước
                  ngày thanh toán
                </p>
              </div>

              {/* Preview */}
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm font-medium text-blue-900 mb-2">Xem trước:</p>
                <div className="space-y-1 text-sm text-blue-800">
                  <p>
                    • Quét các khoản sắp đến hạn trong <strong>{tempScanDays} ngày</strong>
                  </p>
                  <p>
                    • Thông báo vào:{" "}
                    <strong>{tempNotificationTimes.sort((a, b) => Number(b) - Number(a)).join(", ")} ngày</strong> trước
                    ngày thanh toán
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 justify-end">
                <Button size="sm" onClick={handleSave} className="gap-2">
                  <Save className="w-4 h-4" />
                  Lưu
                </Button>
                <Button size="sm" variant="outline" onClick={handleCancel} className="gap-2">
                  <X className="w-4 h-4" />
                  Hủy
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Display Current Settings */}
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Khoảng thời gian quét</p>
                    <p className="text-lg font-bold text-foreground">{scanDays} ngày</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      Hệ thống quét các khoản thanh toán sắp đến hạn trong {scanDays} ngày tới
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Số lần thông báo</p>
                    <div className="flex flex-wrap gap-2">
                      {notificationTimes.map((time, index) => (
                        <div
                          key={index}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                        >
                          {time} ngày trước
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">
                      Bạn sẽ nhận {notificationTimes.length} thông báo trước ngày thanh toán
                    </p>
                  </div>
                </div>
              </div>

              <Button onClick={() => setIsEditing(true)} className="w-full gap-2">
                Chỉnh sửa cài đặt
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
