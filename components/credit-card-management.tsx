"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Trash2, Edit2, ChevronDown, ChevronUp, X } from "lucide-react"

interface CreditCard {
  id: number
  name: string
  bank: string
  lastDigits: string
  limit: number
  used: number
  dueDate: string
  interestRate: number
}

interface Installment {
  id: number
  cardId: number
  description: string
  totalAmount: number
  paidAmount: number
  monthlyPayment: number
  remainingMonths: number
  interestRate: number
  startDate: string
  status: "active" | "completed"
}

const initialCards: CreditCard[] = [
  {
    id: 1,
    name: "Thẻ Visa",
    bank: "Vietcombank",
    lastDigits: "4532",
    limit: 50000000,
    used: 15000000,
    dueDate: "2024-07-15",
    interestRate: 1.5,
  },
  {
    id: 2,
    name: "Thẻ Mastercard",
    bank: "Techcombank",
    lastDigits: "5412",
    limit: 30000000,
    used: 8000000,
    dueDate: "2024-07-20",
    interestRate: 1.8,
  },
]

const initialInstallments: Installment[] = [
  {
    id: 1,
    cardId: 1,
    description: "Laptop Dell XPS 15",
    totalAmount: 30000000,
    paidAmount: 8000000,
    monthlyPayment: 2000000,
    remainingMonths: 11,
    interestRate: 0.5,
    startDate: "2024-01-15",
    status: "active",
  },
  {
    id: 2,
    cardId: 1,
    description: "iPhone 15 Pro Max",
    totalAmount: 25000000,
    paidAmount: 25000000,
    monthlyPayment: 5000000,
    remainingMonths: 0,
    interestRate: 0.3,
    startDate: "2023-11-01",
    status: "completed",
  },
  {
    id: 3,
    cardId: 2,
    description: "Tủ lạnh Samsung",
    totalAmount: 15000000,
    paidAmount: 3000000,
    monthlyPayment: 1500000,
    remainingMonths: 8,
    interestRate: 0.4,
    startDate: "2024-03-01",
    status: "active",
  },
]

function CardFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}: {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: Omit<CreditCard, "id">) => void
  initialData?: CreditCard
}) {
  const [formData, setFormData] = useState(
    initialData || {
      name: "",
      bank: "",
      lastDigits: "",
      limit: 0,
      used: 0,
      dueDate: "",
      interestRate: 0,
    },
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    setFormData({
      name: "",
      bank: "",
      lastDigits: "",
      limit: 0,
      used: 0,
      dueDate: "",
      interestRate: 0,
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-full max-w-md border-0 shadow-xl">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle>{initialData ? "Sửa thẻ tín dụng" : "Thêm thẻ tín dụng mới"}</CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Tên thẻ</label>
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
            <div>
              <label className="text-sm font-medium">4 số cuối</label>
              <input
                type="text"
                value={formData.lastDigits}
                onChange={(e) => setFormData({ ...formData, lastDigits: e.target.value })}
                className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                maxLength={4}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Hạn mức (đ)</label>
                <input
                  type="number"
                  value={formData.limit}
                  onChange={(e) => setFormData({ ...formData, limit: Number(e.target.value) })}
                  className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Đã sử dụng (đ)</label>
                <input
                  type="number"
                  value={formData.used}
                  onChange={(e) => setFormData({ ...formData, used: Number(e.target.value) })}
                  className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Hạn thanh toán</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Lãi suất (%/tháng)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.interestRate}
                  onChange={(e) => setFormData({ ...formData, interestRate: Number(e.target.value) })}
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

export function CreditCardManagement({
  installments = [],
  onInstallmentsChange,
}: {
  installments?: Installment[]
  onInstallmentsChange?: (installments: any[]) => void
}) {
  const [cards, setCards] = useState<CreditCard[]>(initialCards)
  const [showForm, setShowForm] = useState(false)
  const [expandedCardId, setExpandedCardId] = useState<number | null>(null)
  const [editingCard, setEditingCard] = useState<CreditCard | undefined>()

  const totalLimit = cards.reduce((sum, card) => sum + card.limit, 0)
  const totalUsed = cards.reduce((sum, card) => sum + card.used, 0)

  const totalInstallments = installments.reduce((sum, inst) => sum + inst.totalAmount, 0)
  const totalUsedWithInstallments = totalUsed + totalInstallments
  const utilizationRate = ((totalUsedWithInstallments / totalLimit) * 100).toFixed(1)

  const deleteCard = (id: number) => {
    setCards(cards.filter((card) => card.id !== id))
  }

  const handleAddCard = (data: Omit<CreditCard, "id">) => {
    const newCard: CreditCard = {
      ...data,
      id: Math.max(...cards.map((c) => c.id), 0) + 1,
    }
    setCards([...cards, newCard])
    setShowForm(false)
  }

  const handleEditCard = (data: Omit<CreditCard, "id">) => {
    if (editingCard) {
      setCards(cards.map((c) => (c.id === editingCard.id ? { ...data, id: editingCard.id } : c)))
      setEditingCard(undefined)
    }
  }

  const getCardInstallments = (cardId: number) => {
    return installments.filter((inst) => inst.cardId === cardId)
  }

  const getCardInstallmentTotal = (cardId: number) => {
    return getCardInstallments(cardId).reduce((sum, inst) => sum + inst.totalAmount, 0)
  }

  const getCardRemainingLimit = (card: CreditCard) => {
    const installmentTotal = getCardInstallmentTotal(card.id)
    return card.limit - card.used - installmentTotal
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tổng hạn mức</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalLimit.toLocaleString("vi-VN")}đ</div>
            <p className="text-xs text-muted-foreground mt-2">Tất cả thẻ</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Đã sử dụng (bao gồm trả góp)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">
              {totalUsedWithInstallments.toLocaleString("vi-VN")}đ
            </div>
            <p className="text-xs text-muted-foreground mt-2">{utilizationRate}% hạn mức</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Còn lại</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">
              {(totalLimit - totalUsedWithInstallments).toLocaleString("vi-VN")}đ
            </div>
            <p className="text-xs text-muted-foreground mt-2">Có thể sử dụng</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button onClick={() => setShowForm(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Thêm thẻ mới
        </Button>
      </div>

      <CardFormModal
        isOpen={showForm || !!editingCard}
        onClose={() => {
          setShowForm(false)
          setEditingCard(undefined)
        }}
        onSubmit={editingCard ? handleEditCard : handleAddCard}
        initialData={editingCard}
      />

      {/* Credit Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card) => {
          const installmentTotal = getCardInstallmentTotal(card.id)
          const totalUsedWithInstallment = card.used + installmentTotal
          const usagePercent = (totalUsedWithInstallment / card.limit) * 100
          const cardInstallments = getCardInstallments(card.id)
          const isExpanded = expandedCardId === card.id

          return (
            <div key={card.id}>
              <Card className="border-0 shadow-lg overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-primary to-accent" />
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{card.name}</CardTitle>
                      <CardDescription>{card.bank}</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => setEditingCard(card)}>
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteCard(card.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-sm text-muted-foreground">
                    Số cuối: <span className="font-mono font-bold text-foreground">•••• {card.lastDigits}</span>
                  </div>

                  {/* Usage Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Sử dụng (bao gồm trả góp)</span>
                      <span className="font-bold text-foreground">{usagePercent.toFixed(0)}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-accent to-destructive h-full transition-all"
                        style={{ width: `${Math.min(usagePercent, 100)}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{totalUsedWithInstallment.toLocaleString("vi-VN")}đ</span>
                      <span>{card.limit.toLocaleString("vi-VN")}đ</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs bg-muted/50 p-2 rounded">
                    <div>
                      <p className="text-muted-foreground">Đã sử dụng</p>
                      <p className="font-semibold">{card.used.toLocaleString("vi-VN")}đ</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Trả góp</p>
                      <p className="font-semibold">{installmentTotal.toLocaleString("vi-VN")}đ</p>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div>
                      <p className="text-xs text-muted-foreground">Hạn thanh toán</p>
                      <p className="font-semibold text-foreground">{card.dueDate}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Lãi suất</p>
                      <p className="font-semibold text-foreground">{card.interestRate}%/tháng</p>
                    </div>
                  </div>

                  {cardInstallments.length > 0 && (
                    <div className="pt-4 border-t space-y-2">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-xs text-muted-foreground">Trả góp liên kết</p>
                          <p className="font-semibold text-foreground">{installmentTotal.toLocaleString("vi-VN")}đ</p>
                          <p className="text-xs text-muted-foreground">{cardInstallments.length} khoản</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setExpandedCardId(isExpanded ? null : card.id)}
                          className="gap-1"
                        >
                          {isExpanded ? (
                            <>
                              <ChevronUp className="w-4 h-4" />
                              Ẩn
                            </>
                          ) : (
                            <>
                              <ChevronDown className="w-4 h-4" />
                              Xem
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {isExpanded && cardInstallments.length > 0 && (
                <Card className="border-0 shadow-lg mt-2 bg-muted/30">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Chi tiết trả góp</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {cardInstallments.map((inst) => {
                      const progressPercent = (inst.paidAmount / inst.totalAmount) * 100
                      return (
                        <div key={inst.id} className="p-3 bg-background rounded-lg border">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="font-medium text-sm text-foreground">{inst.description}</p>
                              <p className="text-xs text-muted-foreground">
                                {inst.status === "completed" ? "Hoàn thành" : "Đang trả"}
                              </p>
                            </div>
                            <p className="text-xs font-semibold text-foreground">{progressPercent.toFixed(0)}%</p>
                          </div>
                          <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                            <div
                              className="bg-gradient-to-r from-primary to-accent h-full transition-all"
                              style={{ width: `${progressPercent}%` }}
                            />
                          </div>
                          <div className="flex justify-between text-xs text-muted-foreground mt-2">
                            <span>{inst.paidAmount.toLocaleString("vi-VN")}đ</span>
                            <span>{inst.totalAmount.toLocaleString("vi-VN")}đ</span>
                          </div>
                        </div>
                      )
                    })}
                  </CardContent>
                </Card>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
