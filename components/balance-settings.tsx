"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Edit2, Save, X } from "lucide-react"

interface BalanceSettingsProps {
  initialBalance: number
  onBalanceChange: (balance: number) => void
}

export function BalanceSettings({ initialBalance, onBalanceChange }: BalanceSettingsProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [balance, setBalance] = useState(initialBalance)
  const [tempBalance, setTempBalance] = useState(initialBalance.toString())

  const handleSave = () => {
    const newBalance = Number.parseFloat(tempBalance)
    if (!isNaN(newBalance)) {
      setBalance(newBalance)
      onBalanceChange(newBalance)
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setTempBalance(balance.toString())
    setIsEditing(false)
  }

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle>Cài đặt số dư</CardTitle>
        <CardDescription>Quản lý số dư ban đầu của bạn</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="p-4 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">Số dư ban đầu</p>
            {isEditing ? (
              <div className="flex gap-2">
                <Input
                  type="number"
                  value={tempBalance}
                  onChange={(e) => setTempBalance(e.target.value)}
                  placeholder="Nhập số dư"
                  className="flex-1"
                />
                <Button size="sm" onClick={handleSave} className="gap-2">
                  <Save className="w-4 h-4" />
                  Lưu
                </Button>
                <Button size="sm" variant="outline" onClick={handleCancel} className="gap-2 bg-transparent">
                  <X className="w-4 h-4" />
                  Hủy
                </Button>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold text-foreground">{balance.toLocaleString("vi-VN")}đ</div>
                <Button size="sm" variant="outline" onClick={() => setIsEditing(true)} className="gap-2">
                  <Edit2 className="w-4 h-4" />
                  Chỉnh sửa
                </Button>
              </div>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            Số dư ban đầu được sử dụng để tính toán số dư hiện tại của bạn. Bạn có thể cập nhật nó bất kỳ lúc nào.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
