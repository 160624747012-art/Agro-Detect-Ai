"use client"

import { Brain, Zap, Shield, Microscope, Layers, BarChart3 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/components/language-provider"

const featureKeys = [
  { icon: Brain, titleKey: "features.cnn.title", descKey: "features.cnn.desc" },
  { icon: Zap, titleKey: "features.realtime.title", descKey: "features.realtime.desc" },
  { icon: Layers, titleKey: "features.transfer.title", descKey: "features.transfer.desc" },
  { icon: Microscope, titleKey: "features.multiclass.title", descKey: "features.multiclass.desc" },
  { icon: Shield, titleKey: "features.accuracy.title", descKey: "features.accuracy.desc" },
  { icon: BarChart3, titleKey: "features.confidence.title", descKey: "features.confidence.desc" },
]

export function FeaturesSection() {
  const { t } = useLanguage()

  return (
    <section id="features" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            {t("features.subtitle")}
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold text-foreground font-serif md:text-5xl">
            {t("features.title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            {t("features.description")}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featureKeys.map((feature) => (
            <Card
              key={feature.titleKey}
              className="group border-border/50 bg-card/50 transition-all duration-300 hover:border-primary/30 hover:bg-card"
            >
              <CardContent className="pt-6">
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <feature.icon className="size-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {t(feature.titleKey)}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground text-sm">
                  {t(feature.descKey)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
