"use client"

import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/language-provider"

const technologies = [
  { name: "Python", category: "Language" },
  { name: "TensorFlow", category: "Framework" },
  { name: "Keras", category: "API" },
  { name: "MobileNetV2", category: "Model" },
  { name: "OpenCV", category: "Vision" },
  { name: "NumPy", category: "Compute" },
  { name: "Matplotlib", category: "Visualization" },
  { name: "ImageNet", category: "Pretrained" },
  { name: "PlantVillage", category: "Dataset" },
  { name: "CNN", category: "Architecture" },
  { name: "Transfer Learning", category: "Technique" },
  { name: "Data Augmentation", category: "Technique" },
]

export function TechnologySection() {
  const { t } = useLanguage()

  return (
    <section id="technology" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            {t("tech.subtitle")}
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold text-foreground font-serif md:text-5xl">
            {t("tech.title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            {t("tech.description")}
          </p>
        </div>

        <div className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-3">
          {technologies.map((tech) => (
            <Badge
              key={tech.name}
              variant="outline"
              className="gap-2 border-border bg-secondary/50 px-4 py-2 text-sm text-secondary-foreground transition-colors hover:border-primary/40 hover:bg-primary/10"
            >
              <span className="text-xs text-muted-foreground">{tech.category}</span>
              <span className="font-medium">{tech.name}</span>
            </Badge>
          ))}
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border/50 bg-border/50 md:grid-cols-2">
          <div className="bg-card p-8">
            <h3 className="text-sm font-medium uppercase tracking-widest text-primary">{t("tech.modelArchitecture")}</h3>
            <div className="mt-4 space-y-3 font-mono text-sm text-muted-foreground">
              <p className="text-foreground">MobileNetV2 (Base)</p>
              <p>{"  -> GlobalAveragePooling2D"}</p>
              <p>{"  -> Dense(128, relu)"}</p>
              <p>{"  -> Dense(num_classes, softmax)"}</p>
            </div>
          </div>
          <div className="bg-card p-8">
            <h3 className="text-sm font-medium uppercase tracking-widest text-primary">{t("tech.trainingConfig")}</h3>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t("tech.optimizer")}</span>
                <span className="font-mono text-foreground">Adam</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t("tech.lossFunction")}</span>
                <span className="font-mono text-foreground">Categorical CE</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t("tech.inputSize")}</span>
                <span className="font-mono text-foreground">224 x 224 x 3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t("tech.batchSize")}</span>
                <span className="font-mono text-foreground">32</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
