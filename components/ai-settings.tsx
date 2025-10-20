"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Trash2, Edit2, X } from "lucide-react"

interface AIConfig {
  id: string
  provider: "openai" | "anthropic" | "custom"
  name: string
  baseUrl?: string
  apiKey: string
  model: string
  isActive: boolean
}

const defaultConfigs: AIConfig[] = [
  {
    id: "1",
    provider: "openai",
    name: "OpenAI",
    apiKey: "",
    model: "gpt-3.5-turbo",
    isActive: false,
  },
  {
    id: "2",
    provider: "anthropic",
    name: "Anthropic Claude",
    apiKey: "",
    model: "claude-3-sonnet-20240229",
    isActive: false,
  },
]

function AIConfigModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}: {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: AIConfig) => void
  initialData?: AIConfig
}) {
  const [formData, setFormData] = useState<AIConfig>(
    initialData || {
      id: Date.now().toString(),
      provider: "custom",
      name: "",
      baseUrl: "",
      apiKey: "",
      model: "",
      isActive: false,
    },
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    setFormData({
      id: Date.now().toString(),
      provider: "custom",
      name: "",
      baseUrl: "",
      apiKey: "",
      model: "",
      isActive: false,
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-full max-w-md border-0 shadow-xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 sticky top-0 bg-background">
          <CardTitle>{initialData ? "Sửa cấu hình AI" : "Thêm cấu hình AI mới"}</CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Nhà cung cấp</label>
              <select
                value={formData.provider}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    provider: e.target.value as "openai" | "anthropic" | "custom",
                  })
                }
                className="w-full mt-1 px-3 py-2 border rounded-lg text-sm bg-background"
              >
                <option value="openai">OpenAI</option>
                <option value="anthropic">Anthropic</option>
                <option value="custom">Custom (NewAPI, v0.dev, ...)</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">Tên cấu hình</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="ví dụ: My OpenAI Config"
                className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium">Model</label>
              <input
                type="text"
                value={formData.model}
                onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                placeholder={
                  formData.provider === "openai"
                    ? "gpt-4, gpt-3.5-turbo"
                    : formData.provider === "anthropic"
                      ? "claude-3-sonnet-20240229"
                      : "model-name"
                }
                className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                required
              />
            </div>

            {formData.provider === "custom" && (
              <div>
                <label className="text-sm font-medium">Base URL</label>
                <input
                  type="url"
                  value={formData.baseUrl || ""}
                  onChange={(e) => setFormData({ ...formData, baseUrl: e.target.value })}
                  placeholder="https://api.newapi.com/v1"
                  className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                  required
                />
              </div>
            )}

            <div>
              <label className="text-sm font-medium">API Key</label>
              <input
                type="password"
                value={formData.apiKey}
                onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
                placeholder="sk-... hoặc your-api-key"
                className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                required
              />
            </div>

            <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
              <input
                type="checkbox"
                id="isActive"
                checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                className="rounded"
              />
              <label htmlFor="isActive" className="text-sm font-medium cursor-pointer">
                Sử dụng cấu hình này
              </label>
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

export function AISettings() {
  const [configs, setConfigs] = useState<AIConfig[]>(defaultConfigs)
  const [showForm, setShowForm] = useState(false)
  const [editingConfig, setEditingConfig] = useState<AIConfig | undefined>()

  const activeConfig = configs.find((c) => c.isActive)

  const handleAddConfig = (data: AIConfig) => {
    if (data.isActive) {
      setConfigs(configs.map((c) => ({ ...c, isActive: false })))
    }
    setConfigs([...configs, data])
    setShowForm(false)
  }

  const handleEditConfig = (data: AIConfig) => {
    if (data.isActive) {
      setConfigs(configs.map((c) => ({ ...c, isActive: c.id === data.id })))
    } else {
      setConfigs(configs.map((c) => (c.id === data.id ? data : c)))
    }
    setEditingConfig(undefined)
  }

  const handleDeleteConfig = (id: string) => {
    setConfigs(configs.filter((c) => c.id !== id))
  }

  const handleSetActive = (id: string) => {
    setConfigs(configs.map((c) => ({ ...c, isActive: c.id === id })))
  }

  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-lg bg-blue-50 border-l-4 border-blue-500">
        <CardHeader>
          <CardTitle className="text-blue-900">Cấu hình AI</CardTitle>
          <CardDescription className="text-blue-800">
            Thiết lập các nhà cung cấp AI để sử dụng tính năng AI Advisor
          </CardDescription>
        </CardHeader>
      </Card>

      {activeConfig && (
        <Card className="border-0 shadow-lg bg-green-50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-green-900">Cấu hình đang hoạt động</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="font-semibold text-green-900">{activeConfig.name}</p>
              <p className="text-sm text-green-800">
                Nhà cung cấp: <span className="font-medium">{activeConfig.provider}</span>
              </p>
              <p className="text-sm text-green-800">
                Model: <span className="font-medium">{activeConfig.model}</span>
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-end">
        <Button onClick={() => setShowForm(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Thêm cấu hình AI
        </Button>
      </div>

      <AIConfigModal
        isOpen={showForm || !!editingConfig}
        onClose={() => {
          setShowForm(false)
          setEditingConfig(undefined)
        }}
        onSubmit={editingConfig ? handleEditConfig : handleAddConfig}
        initialData={editingConfig}
      />

      {/* Configs List */}
      <div className="space-y-4">
        {configs.map((config) => (
          <Card key={config.id} className="border-0 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-foreground">{config.name}</h3>
                    {config.isActive && (
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">
                        Đang sử dụng
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Nhà cung cấp</p>
                      <p className="font-medium">{config.provider}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Model</p>
                      <p className="font-medium">{config.model}</p>
                    </div>
                    {config.baseUrl && (
                      <div className="col-span-2">
                        <p className="text-muted-foreground">Base URL</p>
                        <p className="font-medium text-xs break-all">{config.baseUrl}</p>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  {!config.isActive && (
                    <Button variant="outline" size="sm" onClick={() => handleSetActive(config.id)}>
                      Sử dụng
                    </Button>
                  )}
                  <Button variant="ghost" size="sm" onClick={() => setEditingConfig(config)}>
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteConfig(config.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Provider Guide */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-sm">Hướng dẫn cấu hình</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div>
            <p className="font-medium mb-2">OpenAI</p>
            <p className="text-muted-foreground">
              Lấy API key từ{" "}
              <a
                href="https://platform.openai.com/api-keys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline"
              >
                platform.openai.com
              </a>
            </p>
          </div>
          <div>
            <p className="font-medium mb-2">Anthropic</p>
            <p className="text-muted-foreground">
              Lấy API key từ{" "}
              <a
                href="https://console.anthropic.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline"
              >
                console.anthropic.com
              </a>
            </p>
          </div>
          <div>
            <p className="font-medium mb-2">Custom (NewAPI, v0.dev, ...)</p>
            <p className="text-muted-foreground">
              Nhập Base URL của nhà cung cấp (ví dụ: https://api.newapi.com/v1) và API key tương ứng
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
