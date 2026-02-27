"use client"

import { Upload, Cpu, FileCheck, ArrowRight } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

const stepKeys = [
  { number: "01", icon: Upload, titleKey: "howItWorks.step1.title", descKey: "howItWorks.step1.desc" },
  { number: "02", icon: Cpu, titleKey: "howItWorks.step2.title", descKey: "howItWorks.step2.desc" },
  { number: "03", icon: FileCheck, titleKey: "howItWorks.step3.title", descKey: "howItWorks.step3.desc" },
]

export function HowItWorksSection() {
  const { t } = useLanguage()

  const architectureStages = [
    t("howItWorks.inputImage"),
    t("howItWorks.preprocessing"),
    t("howItWorks.cnnModel"),
    t("howItWorks.prediction"),
    t("howItWorks.result"),
  ]

  return (
    <section id="how-it-works" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            {t("howItWorks.subtitle")}
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold text-foreground font-serif md:text-5xl">
            {t("howItWorks.title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            {t("howItWorks.description")}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {stepKeys.map((step, index) => (
            <div key={step.titleKey} className="relative">
              <div className="rounded-2xl border border-border/50 bg-card/50 p-8 transition-all duration-300 hover:border-primary/30">
                <div className="mb-6 flex items-center gap-4">
                  <span className="text-4xl font-bold text-primary/20 font-serif">{step.number}</span>
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10">
                    <step.icon className="size-6 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground">{t(step.titleKey)}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground text-sm">{t(step.descKey)}</p>
              </div>
              {index < stepKeys.length - 1 && (
                <div className="hidden items-center justify-center py-0 md:absolute md:-right-3 md:top-1/2 md:flex md:-translate-y-1/2">
                  <ArrowRight className="size-5 text-primary/40" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-border/50 bg-card/30 p-8">
          <p className="mb-4 text-center text-sm font-medium uppercase tracking-widest text-primary">
            {t("howItWorks.architecture")}
          </p>
          <div className="flex flex-col items-center gap-3 md:flex-row md:justify-center md:gap-4">
            {architectureStages.map((stage, i) => (
              <div key={stage} className="flex items-center gap-3 md:gap-4">
                <div className="rounded-lg border border-border bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground">
                  {stage}
                </div>
                {i < 4 && (
                  <ArrowRight className="hidden size-4 text-muted-foreground md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
