"use client"

import { useState } from "react"
import { Leaf, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useLanguage } from "@/components/language-provider"

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { t } = useLanguage()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary/15">
            <Leaf className="size-5 text-primary" />
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground font-serif">
            AgroDetect AI
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            {t("nav.features")}
          </a>
          <a href="#how-it-works" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            {t("nav.howItWorks")}
          </a>
          <a href="#technology" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            {t("nav.technology")}
          </a>
          <a href="#detect" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            {t("nav.tryIt")}
          </a>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageSwitcher />
          <Button asChild>
            <a href="#detect">{t("nav.startDetecting")}</a>
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-border/50 bg-background/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-4 px-6 py-6">
            <a href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground" onClick={() => setMobileOpen(false)}>
              {t("nav.features")}
            </a>
            <a href="#how-it-works" className="text-sm text-muted-foreground transition-colors hover:text-foreground" onClick={() => setMobileOpen(false)}>
              {t("nav.howItWorks")}
            </a>
            <a href="#technology" className="text-sm text-muted-foreground transition-colors hover:text-foreground" onClick={() => setMobileOpen(false)}>
              {t("nav.technology")}
            </a>
            <Button asChild className="mt-2">
              <a href="#detect" onClick={() => setMobileOpen(false)}>{t("nav.startDetecting")}</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
