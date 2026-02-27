"use client"

import { Leaf } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-border/50 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary/15">
              <Leaf className="size-4 text-primary" />
            </div>
            <span className="text-sm font-semibold text-foreground font-serif">AgroDetect AI</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {t("nav.features")}
            </a>
            <a href="#how-it-works" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {t("nav.howItWorks")}
            </a>
            <a href="#technology" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {t("nav.technology")}
            </a>
          </div>

          <p className="text-xs text-muted-foreground">
            {t("footer.tagline")}
          </p>
        </div>
      </div>
    </footer>
  )
}
