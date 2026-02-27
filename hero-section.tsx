"use client"

import { ArrowDown, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/language-provider"
import Image from "next/image"

export function HeroSection() {
  const { t } = useLanguage()

  const stats = [
    { value: "38+", label: t("hero.stat.species") },
    { value: "98.2%", label: t("hero.stat.accuracy") },
    { value: "< 2s", label: t("hero.stat.detectionTime") },
    { value: "87K+", label: t("hero.stat.imagesTrained") },
  ]

  return (
    <section className="relative min-h-screen overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/8 blur-[120px]" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-6 pb-20 pt-20 text-center lg:pt-32">
        <Badge variant="outline" className="mb-8 gap-2 border-primary/30 bg-primary/5 px-4 py-1.5 text-primary">
          <Sparkles className="size-3.5" />
          {t("hero.badge")}
        </Badge>

        <h1 className="max-w-4xl text-balance text-4xl font-bold leading-tight tracking-tight text-foreground font-serif md:text-6xl lg:text-7xl">
          {t("hero.title.detect")}{" "}
          <span className="text-primary">{t("hero.title.instantly")}</span>{" "}
          {t("hero.title.withAI")}
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
          {t("hero.description")}
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button size="lg" asChild className="px-8 text-base">
            <a href="#detect">
              <Sparkles className="size-4" />
              {t("hero.analyzeLeaf")}
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild className="px-8 text-base">
            <a href="#how-it-works">{t("hero.learnHow")}</a>
          </Button>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-foreground font-serif md:text-4xl">{stat.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-20 grid w-full max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
          <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border/50">
            <Image
              src="/images/healthy-leaf.jpg"
              alt="A healthy green plant leaf"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent p-4 pt-12">
              <Badge className="bg-primary/90 text-primary-foreground">{t("hero.healthy")}</Badge>
            </div>
          </div>
          <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border/50 md:translate-y-8">
            <Image
              src="/images/hero-leaf.jpg"
              alt="A leaf under AI analysis"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent p-4 pt-12">
              <Badge variant="outline" className="border-primary/50 text-primary">{t("hero.analyzing")}</Badge>
            </div>
          </div>
          <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border/50">
            <Image
              src="/images/diseased-leaf.jpg"
              alt="A diseased plant leaf with brown spots"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent p-4 pt-12">
              <Badge className="bg-destructive/90 text-foreground">{t("hero.diseased")}</Badge>
            </div>
          </div>
        </div>

        <div className="mt-16 animate-bounce">
          <ArrowDown className="size-5 text-muted-foreground" />
        </div>
      </div>
    </section>
  )
}
