"use client"

import { useState } from "react"
import { Phone, User, MapPin, FileText, CheckCircle, ImageIcon, BrainCircuit, Loader2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/components/language-provider"

interface FarmerContactProps {
  leafImageName?: string
  diagnosisResult?: string
  plantName?: string
}

export function FarmerContactForm({ leafImageName, diagnosisResult, plantName }: FarmerContactProps) {
  const { t } = useLanguage()
  const [farmerName, setFarmerName] = useState("")
  const [phone, setPhone] = useState("")
  const [village, setVillage] = useState("")
  const [problem, setProblem] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const isFormValid = farmerName.trim() && phone.trim().length >= 10 && problem.trim()

  const handleSubmit = async () => {
    if (!isFormValid) return
    setIsSubmitting(true)
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleNewRequest = () => {
    setFarmerName("")
    setPhone("")
    setVillage("")
    setProblem("")
    setIsSubmitted(false)
  }

  if (isSubmitted) {
    return (
      <Card className="border-primary/30 bg-primary/5">
        <CardContent className="p-6">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-primary/20">
              <CheckCircle className="size-8 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground font-serif">
                {t("contact.success.title")}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t("contact.success.desc")}
              </p>
            </div>

            <div className="flex w-full flex-col gap-2 rounded-lg border border-border/40 bg-secondary/30 p-4 text-left">
              <div className="flex items-center gap-2 text-sm">
                <User className="size-4 text-primary" />
                <span className="text-muted-foreground">{farmerName}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="size-4 text-primary" />
                <span className="text-muted-foreground">{phone}</span>
              </div>
              {village && (
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="size-4 text-primary" />
                  <span className="text-muted-foreground">{village}</span>
                </div>
              )}
              {leafImageName && (
                <div className="flex items-center gap-2 text-sm">
                  <ImageIcon className="size-4 text-emerald-400" />
                  <span className="text-muted-foreground">{t("contact.imageAttached")}</span>
                </div>
              )}
              {diagnosisResult && (
                <div className="flex items-center gap-2 text-sm">
                  <BrainCircuit className="size-4 text-blue-400" />
                  <span className="text-muted-foreground">
                    {t("contact.diagnosisAttached")}: {diagnosisResult}
                  </span>
                </div>
              )}
            </div>

            <Button onClick={handleNewRequest} variant="outline" className="mt-2 w-full" size="lg">
              {t("contact.newRequest")}
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border/50 bg-card/80">
      <CardContent className="p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary/15">
            <Phone className="size-5 text-primary" />
          </div>
          <div>
            <h3 className="text-base font-bold text-foreground font-serif">
              {t("contact.title")}
            </h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {t("contact.desc")}
            </p>
          </div>
        </div>

        {/* Attached context badges */}
        {(leafImageName || diagnosisResult) && (
          <div className="mb-4 flex flex-wrap gap-2">
            {leafImageName && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/40 bg-secondary/40 px-3 py-1 text-xs text-muted-foreground">
                <ImageIcon className="size-3 text-emerald-400" />
                {t("contact.imageAttached")}
              </span>
            )}
            {diagnosisResult && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/40 bg-secondary/40 px-3 py-1 text-xs text-muted-foreground">
                <BrainCircuit className="size-3 text-blue-400" />
                {plantName}: {diagnosisResult}
              </span>
            )}
          </div>
        )}

        <div className="space-y-4">
          {/* Name */}
          <div>
            <label htmlFor="farmer-name" className="mb-1.5 block text-xs font-medium text-foreground">
              {t("contact.farmerName")} <span className="text-destructive">*</span>
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="farmer-name"
                type="text"
                value={farmerName}
                onChange={(e) => setFarmerName(e.target.value)}
                className="w-full rounded-lg border border-border bg-secondary/30 py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                placeholder="Rajesh Kumar"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="farmer-phone" className="mb-1.5 block text-xs font-medium text-foreground">
              {t("contact.phone")} <span className="text-destructive">*</span>
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="farmer-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/[^0-9+\- ]/g, ""))}
                className="w-full rounded-lg border border-border bg-secondary/30 py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                placeholder="+91 98765 43210"
                maxLength={15}
              />
            </div>
          </div>

          {/* Village */}
          <div>
            <label htmlFor="farmer-village" className="mb-1.5 block text-xs font-medium text-foreground">
              {t("contact.village")}
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="farmer-village"
                type="text"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                className="w-full rounded-lg border border-border bg-secondary/30 py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                placeholder="Warangal, Telangana"
              />
            </div>
          </div>

          {/* Problem Description */}
          <div>
            <label htmlFor="farmer-problem" className="mb-1.5 block text-xs font-medium text-foreground">
              {t("contact.problemDesc")} <span className="text-destructive">*</span>
            </label>
            <div className="relative">
              <FileText className="absolute left-3 top-3 size-4 text-muted-foreground" />
              <textarea
                id="farmer-problem"
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                rows={3}
                className="w-full resize-none rounded-lg border border-border bg-secondary/30 py-2.5 pl-10 pr-4 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                placeholder={t("contact.problemPlaceholder")}
              />
            </div>
          </div>

          {/* Submit */}
          <Button
            onClick={handleSubmit}
            disabled={!isFormValid || isSubmitting}
            className="w-full"
            size="lg"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                {t("contact.submitting")}
              </>
            ) : (
              <>
                <Send className="size-4" />
                {t("contact.submit")}
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
