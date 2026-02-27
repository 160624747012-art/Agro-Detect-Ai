"use client"

import { useState, useCallback, useRef } from "react"
import { Upload, X, Loader2, Leaf, AlertTriangle, CheckCircle, ChevronDown, Shield, Eye, Wrench, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useLanguage } from "@/components/language-provider"
import { FarmerContactForm } from "@/components/farmer-contact-form"
import Image from "next/image"

interface PredictionResult {
  disease: string
  confidence: number
  status: "healthy" | "diseased"
  plant: string
  recommendation: string
  severity: "none" | "mild" | "moderate" | "severe"
  cause: string
  symptoms: string[]
  steps: string[]
  prevention: string[]
}

type PlantKey = "tomato" | "potato" | "grape" | "corn" | "apple" | "pepper" | "rice" | "brinjal" | "cotton"

const PLANT_OPTIONS: PlantKey[] = ["tomato", "potato", "grape", "corn", "apple", "pepper", "rice", "brinjal", "cotton"]

const DISEASE_DATABASE: Record<PlantKey, PredictionResult[]> = {
  tomato: [
    {
      disease: "Tomato Late Blight",
      confidence: 96.7,
      status: "diseased",
      plant: "Tomato",
      severity: "severe",
      cause: "Caused by the oomycete pathogen Phytophthora infestans. Spreads rapidly in cool, wet conditions (60-70F with high humidity). Spores travel by wind and rain splash.",
      symptoms: [
        "Large, dark brown water-soaked lesions on leaves",
        "White fuzzy mold growth on leaf undersides",
        "Stems showing dark brown/black streaks",
        "Fruit developing firm, dark, greasy-looking spots",
        "Rapid wilting and plant death within days",
      ],
      steps: [
        "Immediately remove and bag all infected leaves and stems -- do not compost them, burn or dispose in sealed bags",
        "Apply copper-based fungicide (copper hydroxide or copper sulfate) to remaining healthy foliage within 24 hours",
        "Follow up with chlorothalonil or mancozeb spray every 7 days while conditions remain wet",
        "Improve air circulation by staking plants upright and pruning lower branches",
        "Avoid overhead watering -- use drip irrigation at the base of plants",
        "If more than 40% of the plant is infected, remove the entire plant to protect neighboring plants",
      ],
      prevention: [
        "Choose blight-resistant varieties (e.g., Mountain Magic, Defiant PHR)",
        "Space plants 24-36 inches apart for adequate airflow",
        "Apply preventive fungicide before rainy seasons",
        "Rotate tomato planting location every 2-3 years",
      ],
      recommendation: "Apply copper-based fungicide immediately. Remove and destroy infected leaves. Improve air circulation around plants.",
    },
    {
      disease: "Tomato Early Blight",
      confidence: 94.2,
      status: "diseased",
      plant: "Tomato",
      severity: "moderate",
      cause: "Caused by the fungus Alternaria solani. Thrives in warm, humid environments (75-85F). Overwinters in infected plant debris and soil. Stress, poor nutrition, and overcrowding increase susceptibility.",
      symptoms: [
        "Dark brown circular spots with concentric rings (target/bullseye pattern) on lower leaves first",
        "Yellow halos surrounding the dark spots on leaves",
        "Leaves gradually turning yellow and dropping from the bottom up",
        "Dark, sunken lesions on stems near the soil line",
        "Fruit showing dark leathery spots near the stem end",
      ],
      steps: [
        "Remove all infected lower leaves and dispose in sealed bags -- do not compost",
        "Apply chlorothalonil fungicide or a copper-based spray to all remaining foliage",
        "Reapply fungicide every 7-10 days, especially after rain",
        "Add 2-3 inches of organic mulch around the base to prevent soil splash onto leaves",
        "Improve nutrition with balanced fertilizer -- potassium-rich feed helps strengthen plant defenses",
        "Ensure plants receive consistent watering at the base, avoiding wet leaves",
      ],
      prevention: [
        "Practice 3-year crop rotation away from solanaceous crops",
        "Mulch heavily to reduce soil-to-leaf splash",
        "Remove all plant debris at end of season",
        "Stake or cage plants to keep foliage off the ground",
      ],
      recommendation: "Remove infected lower leaves. Apply chlorothalonil fungicide. Mulch around plants to prevent soil splash.",
    },
    {
      disease: "Healthy Tomato Leaf",
      confidence: 98.5,
      status: "healthy",
      plant: "Tomato",
      severity: "none",
      cause: "No disease detected. The leaf shows normal, healthy growth patterns with good color and structure.",
      symptoms: [
        "Uniform deep green coloration across the leaf surface",
        "No visible spots, lesions, or discoloration",
        "Firm, turgid leaf structure with no wilting",
        "Normal leaf shape and size for the variety",
      ],
      steps: [
        "Continue current watering schedule -- consistent deep watering at the base",
        "Maintain regular fertilization with balanced NPK (10-10-10 or tomato-specific blend)",
        "Monitor weekly for any early signs of pest or disease activity",
        "Keep pruning suckers and lower branches for good airflow",
      ],
      prevention: [
        "Continue monitoring weekly for early disease signs",
        "Maintain proper spacing between plants",
        "Apply preventive neem oil spray every 2 weeks",
        "Keep garden area clean of debris",
      ],
      recommendation: "No action needed. Continue regular watering and fertilization schedule. Monitor for early signs of blight.",
    },
  ],
  potato: [
    {
      disease: "Potato Late Blight",
      confidence: 95.3,
      status: "diseased",
      plant: "Potato",
      severity: "severe",
      cause: "Caused by Phytophthora infestans -- the same pathogen that caused the Irish Potato Famine. Spreads explosively in cool, moist weather. Spores can survive in infected tubers and volunteer plants.",
      symptoms: [
        "Water-soaked dark spots on leaf tips and edges, expanding rapidly",
        "White cottony mold visible on leaf undersides in humid mornings",
        "Brown-black lesions spreading across stems",
        "Tubers developing reddish-brown granular rot beneath the skin",
        "Entire plant canopy can collapse within a week",
      ],
      steps: [
        "Apply mancozeb or metalaxyl-based fungicide immediately to all foliage",
        "Remove and destroy all visibly infected stems and leaves in sealed bags",
        "Do NOT harvest tubers for at least 2-3 weeks after killing the foliage -- wait for skins to set",
        "Inspect stored tubers carefully -- discard any showing brown discoloration under the skin",
        "Spray neighboring potato plants preventively even if they look healthy",
        "Hill up soil around stems to protect developing tubers from spore wash-down",
      ],
      prevention: [
        "Plant only certified disease-free seed potatoes",
        "Destroy all volunteer potato plants in spring",
        "Avoid overhead irrigation -- use drip systems",
        "Ensure good field drainage to reduce standing moisture",
      ],
      recommendation: "Apply fungicide containing mancozeb. Remove and destroy infected foliage. Avoid overhead watering.",
    },
    {
      disease: "Healthy Potato Leaf",
      confidence: 99.1,
      status: "healthy",
      plant: "Potato",
      severity: "none",
      cause: "No disease detected. The leaf displays normal healthy characteristics consistent with a well-maintained potato plant.",
      symptoms: [
        "Bright to deep green coloration throughout the leaf",
        "No dark spots, water-soaked areas, or discoloration",
        "Leaf surfaces clean with no mold or fungal growth",
        "Strong stems supporting upright foliage",
      ],
      steps: [
        "Continue regular watering -- 1 to 2 inches per week, consistent and deep",
        "Maintain fertilization schedule with emphasis on potassium for tuber development",
        "Hill up soil around stems as plants grow to protect developing tubers from light",
        "Monitor weekly for any emerging pest or disease signs",
      ],
      prevention: [
        "Continue crop rotation practices",
        "Monitor for Colorado potato beetle and aphids",
        "Maintain good soil drainage",
        "Remove weeds that can harbor disease",
      ],
      recommendation: "No action needed. Continue regular watering and fertilization schedule.",
    },
  ],
  grape: [
    {
      disease: "Grape Black Rot",
      confidence: 93.4,
      status: "diseased",
      plant: "Grape",
      severity: "severe",
      cause: "Caused by the fungus Guignardia bidwellii. Overwinters in mummified berries and infected canes. Spreads via rain splash during warm, wet weather (60-90F). Young tissue is most vulnerable.",
      symptoms: [
        "Small reddish-brown circular spots on leaves with dark borders",
        "Tiny black pycnidia (fungal fruiting bodies) visible within leaf spots",
        "Berries turning brown then shriveling into hard black mummified fruit",
        "Shoot tips and tendrils developing elongated dark lesions",
        "Significant yield loss as entire grape clusters become mummified",
      ],
      steps: [
        "Remove all mummified fruit from vines and ground -- these are the primary infection source",
        "Prune out infected canes during dormant season (winter)",
        "Apply mancozeb fungicide starting when new shoots are 6-10 inches long",
        "Continue fungicide applications every 10-14 days through bloom and fruit set",
        "Switch to myclobutanil or captan after bloom for continued protection",
        "Open the canopy by removing excess shoots to improve airflow and spray penetration",
      ],
      prevention: [
        "Remove all mummified berries before spring",
        "Maintain open vine canopy for good airflow",
        "Start preventive fungicide program early in season",
        "Choose resistant grape varieties when possible",
      ],
      recommendation: "Prune affected areas. Apply mancozeb fungicide. Remove mummified fruit from the vine and ground.",
    },
    {
      disease: "Grape Leaf Blight (Isariopsis)",
      confidence: 91.8,
      status: "diseased",
      plant: "Grape",
      severity: "moderate",
      cause: "Caused by the fungus Pseudocercospora vitis (formerly Isariopsis). Favored by warm, humid conditions. Primarily affects leaves, causing progressive defoliation that weakens vines over time.",
      symptoms: [
        "Irregular dark brown to black spots on the upper leaf surface",
        "Grayish-white fungal growth on the underside of spots",
        "Spots may merge, causing large areas of dead leaf tissue",
        "Severe cases cause premature leaf drop, weakening the vine",
        "Reduced fruit quality due to sun-exposed clusters after defoliation",
      ],
      steps: [
        "Remove all severely infected leaves and dispose away from the vineyard",
        "Apply copper-based fungicide (Bordeaux mixture) to remaining foliage",
        "Improve vine spacing and prune for better air circulation through the canopy",
        "Apply a follow-up spray of mancozeb 10-14 days after the initial treatment",
        "Rake and destroy all fallen leaves under and around the vines",
        "Reduce overhead sprinkler use -- switch to drip irrigation if possible",
      ],
      prevention: [
        "Prune vines for open canopy structure",
        "Apply dormant-season lime sulfur spray",
        "Remove all fallen leaves in autumn",
        "Avoid excessive nitrogen fertilization",
      ],
      recommendation: "Improve air circulation by pruning. Apply copper-based sprays. Remove fallen leaves to reduce reinfection.",
    },
  ],
  corn: [
    {
      disease: "Corn Common Rust",
      confidence: 91.2,
      status: "diseased",
      plant: "Corn",
      severity: "moderate",
      cause: "Caused by the fungus Puccinia sorghi. Spores are wind-blown, often arriving from southern regions. Favored by cool temperatures (60-77F) and high humidity. Dew on leaves provides ideal infection conditions.",
      symptoms: [
        "Small, elongated reddish-brown to cinnamon-colored pustules on both leaf surfaces",
        "Pustules break open releasing powdery rust-colored spores when rubbed",
        "Pustules scattered randomly across the leaf blade",
        "In severe cases, leaves turn yellow and dry out prematurely",
        "Ear size and kernel fill can be reduced in heavy infections",
      ],
      steps: [
        "Apply foliar fungicide (strobilurin-based such as azoxystrobin) at first sign of pustules",
        "Repeat fungicide application in 14 days if conditions remain favorable (cool and humid)",
        "Scout remaining fields and neighboring plots for spread",
        "Ensure plants have adequate potassium nutrition to help resist infection",
        "After harvest, remove or shred corn residue to reduce overwintering fungal spores",
        "Plan to plant rust-resistant corn hybrids in the next planting season",
      ],
      prevention: [
        "Plant rust-resistant corn hybrids",
        "Avoid late planting which exposes plants during peak spore arrival",
        "Monitor weather conditions for extended cool, humid periods",
        "Maintain balanced soil fertility",
      ],
      recommendation: "Apply foliar fungicide at first sign. Plant resistant hybrids next season. Monitor humidity levels.",
    },
    {
      disease: "Corn Northern Leaf Blight",
      confidence: 89.6,
      status: "diseased",
      plant: "Corn",
      severity: "moderate",
      cause: "Caused by the fungus Exserohilum turcicum. Thrives in moderate temperatures (64-80F) with extended dew periods. Spores overwinter in crop debris. No-till fields with corn-on-corn rotation are at highest risk.",
      symptoms: [
        "Long, cigar-shaped gray-green to tan lesions (1-6 inches) on leaves",
        "Lesions may merge, blighting large areas of the leaf",
        "Lower leaves are affected first, then disease moves upward",
        "In severe cases, most of the leaf area is killed, reducing photosynthesis dramatically",
        "Stalks may weaken, leading to lodging before harvest",
      ],
      steps: [
        "Apply strobilurin or triazole fungicide if disease appears before or during tasseling",
        "Focus sprays on the upper canopy where most photosynthesis occurs",
        "Scout fields every 3-5 days to monitor disease progression",
        "If more than 50% of ear leaf is affected before grain fill, expect significant yield loss",
        "After harvest, chop and incorporate corn residue to speed decomposition of fungal material",
        "Rotate to a non-corn crop (soybeans, wheat) for the next season",
      ],
      prevention: [
        "Practice crop rotation -- avoid corn-on-corn planting",
        "Choose hybrids with Ht gene resistance",
        "Manage crop residue after harvest",
        "Avoid planting in poorly drained fields",
      ],
      recommendation: "Apply strobilurin fungicide. Rotate crops to break disease cycle. Use resistant corn varieties.",
    },
  ],
  apple: [
    {
      disease: "Apple Scab",
      confidence: 94.8,
      status: "diseased",
      plant: "Apple",
      severity: "moderate",
      cause: "Caused by the fungus Venturia inaequalis. Overwinters in fallen infected leaves. Spores are released during spring rains and infect emerging leaves and fruit. Wet, cool springs (60-75F) accelerate disease.",
      symptoms: [
        "Olive-green to dark brown velvety spots on upper leaf surfaces",
        "Leaves may become distorted, curled, or yellowed around spots",
        "Dark, scabby rough-textured lesions on fruit skin",
        "Severely infected fruit may crack, become deformed, or drop prematurely",
        "Heavy defoliation in wet years weakens the tree for following season",
      ],
      steps: [
        "Apply captan or myclobutanil fungicide at green tip stage and continue through petal fall",
        "Spray every 7-10 days during wet spring weather",
        "Rake and destroy all fallen leaves under the tree in autumn -- this is critical",
        "Prune interior branches to open the canopy for better airflow and faster leaf drying",
        "Thin fruit clusters to reduce humidity around developing apples",
        "Apply urea spray (5%) to fallen leaves in autumn to speed decomposition",
      ],
      prevention: [
        "Plant scab-resistant varieties (Liberty, Enterprise, GoldRush)",
        "Rake and destroy fallen leaves every autumn",
        "Prune trees annually for open canopy",
        "Apply dormant-season lime sulfur spray",
      ],
      recommendation: "Apply captan or myclobutanil fungicide. Rake and destroy fallen leaves. Prune for better air circulation.",
    },
    {
      disease: "Apple Cedar Rust",
      confidence: 92.1,
      status: "diseased",
      plant: "Apple",
      severity: "mild",
      cause: "Caused by the fungus Gymnosporangium juniperi-virginianae. Requires two hosts -- apple and eastern red cedar (juniper). Galls on cedars release spores in spring rain that infect apple trees up to a mile away.",
      symptoms: [
        "Bright yellow-orange spots on upper leaf surfaces in late spring",
        "Small tube-like structures (aecia) protruding from the undersides of spots",
        "Spots may develop a red border as they mature",
        "Fruit showing similar orange spots with raised, tube-like growths",
        "Rarely causes defoliation but reduces tree vigor over time",
      ],
      steps: [
        "Apply myclobutanil or triadimefon fungicide at pink bud stage before bloom",
        "Continue applications every 10-14 days through 2 weeks after petal fall",
        "If practical, remove eastern red cedar trees within a quarter mile of the orchard",
        "On cedar trees, prune and destroy galls (brown swellings) before they produce orange gelatinous horns in spring",
        "Collect and destroy fallen infected apple leaves",
        "Strengthen tree health with balanced fertilization and proper watering",
      ],
      prevention: [
        "Remove eastern red cedars near the orchard if possible",
        "Plant cedar rust-resistant apple varieties (Freedom, Liberty)",
        "Start fungicide program before bloom each spring",
        "Scout cedars in winter for galls and remove them",
      ],
      recommendation: "Remove nearby cedar trees if possible. Apply fungicide in spring. Choose resistant apple varieties.",
    },
  ],
  pepper: [
    {
      disease: "Pepper Bacterial Spot",
      confidence: 90.5,
      status: "diseased",
      plant: "Pepper",
      severity: "moderate",
      cause: "Caused by Xanthomonas bacteria species. Spreads through contaminated seed, transplants, and rain splash. Warm temperatures (75-86F) combined with frequent rain or overhead irrigation create ideal conditions.",
      symptoms: [
        "Small, water-soaked dark green spots on leaves that turn brown and papery",
        "Spots may have a yellow halo surrounding them",
        "Raised, scab-like bumps on fruit that start water-soaked then become brown and rough",
        "Severe leaf spotting causes premature defoliation",
        "Sunscald on exposed fruit after leaf loss",
      ],
      steps: [
        "Apply copper-based bactericide (copper hydroxide) mixed with mancozeb for better adherence",
        "Spray every 5-7 days during wet conditions",
        "Switch to drip irrigation immediately -- stop all overhead watering",
        "Remove severely infected plants to prevent further spread to healthy neighbors",
        "Avoid working in the field when plants are wet to minimize physical transmission",
        "Disinfect all tools with 10% bleach solution between plants",
      ],
      prevention: [
        "Use only certified disease-free seed and transplants",
        "Avoid overhead irrigation entirely",
        "Practice 2-3 year crop rotation away from peppers and tomatoes",
        "Space plants adequately for airflow",
      ],
      recommendation: "Apply copper-based bactericide. Avoid overhead irrigation. Use disease-free seeds and transplants.",
    },
    {
      disease: "Healthy Pepper Leaf",
      confidence: 97.8,
      status: "healthy",
      plant: "Pepper",
      severity: "none",
      cause: "No disease detected. The leaf appears healthy with normal coloration, texture, and growth pattern for the pepper variety.",
      symptoms: [
        "Rich, uniform dark green leaf color",
        "Smooth leaf surface with no spots or blemishes",
        "Firm, upright plant structure",
        "Normal flowering and fruit development",
      ],
      steps: [
        "Continue consistent watering -- peppers prefer even moisture",
        "Maintain regular feeding with calcium-rich fertilizer to prevent blossom end rot",
        "Monitor for common pests like aphids and pepper weevils",
        "Support heavy-bearing branches with stakes to prevent breakage",
      ],
      prevention: [
        "Continue weekly scouting for pests and diseases",
        "Maintain adequate calcium in the soil",
        "Keep garden free of weeds and debris",
        "Apply organic mulch to regulate soil moisture",
      ],
      recommendation: "No action needed. Continue regular pest monitoring and balanced fertilization.",
    },
  ],
  rice: [
    {
      disease: "Rice Blast",
      confidence: 93.9,
      status: "diseased",
      plant: "Rice",
      severity: "severe",
      cause: "Caused by the fungus Magnaporthe oryzae (Pyricularia oryzae). One of the most destructive rice diseases worldwide. Favored by prolonged leaf wetness, high nitrogen, and moderate temperatures (77-82F). Spores spread by wind.",
      symptoms: [
        "Diamond or elliptical gray-white spots with dark brown borders on leaves",
        "Spots may merge, killing large sections of the leaf",
        "Node blast: dark brown/black lesions at stem nodes causing breakage",
        "Neck blast: the panicle base turns dark brown, causing grains to become unfilled (white heads)",
        "Severe neck blast can destroy 50-100% of grain yield",
      ],
      steps: [
        "Apply tricyclazole fungicide immediately at first sign of leaf spots",
        "Follow up with a second application at booting/heading stage to prevent neck blast",
        "Drain excess standing water from the field temporarily to reduce humidity at canopy level",
        "Reduce nitrogen application rates -- split nitrogen into smaller, more frequent doses",
        "Avoid late nitrogen top-dressing which produces succulent tissue vulnerable to blast",
        "If neck blast is severe, harvest remaining healthy panicles as early as possible",
      ],
      prevention: [
        "Plant blast-resistant rice varieties suited to your region",
        "Avoid excessive nitrogen fertilization -- follow soil test recommendations",
        "Maintain balanced water management -- avoid prolonged deep flooding",
        "Ensure proper field drainage and plant spacing",
      ],
      recommendation: "Apply tricyclazole fungicide. Avoid excessive nitrogen fertilization. Maintain proper water management.",
    },
    {
      disease: "Rice Brown Spot",
      confidence: 90.3,
      status: "diseased",
      plant: "Rice",
      severity: "moderate",
      cause: "Caused by the fungus Bipolaris oryzae (Cochliobolus miyabeanus). Associated with poor soil fertility, especially potassium and silicon deficiency. Seed-borne pathogen that thrives in nutrient-stressed crops.",
      symptoms: [
        "Small oval brown spots on leaves with gray or white centers",
        "Spots surrounded by a dark brown to reddish-brown margin",
        "Similar spots may appear on leaf sheaths and hulls of grains",
        "Grain discoloration and reduced milling quality",
        "Seedling blight if seed is heavily infected",
      ],
      steps: [
        "Apply mancozeb or propiconazole fungicide to protect remaining healthy tissue",
        "Immediately address soil fertility -- apply potassium fertilizer (muriate of potash) as a side-dress",
        "Add silicon-based amendments (rice hull ash, calcium silicate) to improve plant resistance",
        "Improve water management to reduce plant stress",
        "For seed production, treat seed with fungicide (carbendazim) before next planting",
        "Monitor grain quality at harvest and separate discolored grains during processing",
      ],
      prevention: [
        "Maintain proper soil fertility, especially potassium and silicon",
        "Use certified, treated seed free of brown spot fungus",
        "Avoid water stress during critical growth stages",
        "Incorporate rice straw residue to improve soil organic matter",
      ],
      recommendation: "Improve soil fertility with potassium. Apply mancozeb fungicide. Use resistant varieties for next planting.",
    },
  ],
  brinjal: [
    {
      disease: "Brinjal Little Leaf Disease",
      confidence: 93.1,
      status: "diseased",
      plant: "Brinjal",
      severity: "severe",
      cause: "Caused by phytoplasma pathogens transmitted by the leafhopper insect (Hishimonus phycitis). The pathogen lives in the phloem of the plant and disrupts hormone balance, causing abnormal growth. No cure once a plant is infected.",
      symptoms: [
        "Leaves become abnormally small and narrow (little leaf symptom)",
        "Excessive bushy growth with shortened internodes (witches broom appearance)",
        "Flowers become green and leaf-like (phyllody) and produce no fruit",
        "Plants appear stunted and pale green compared to healthy neighbors",
        "Complete yield loss on affected plants as they produce no usable fruit",
      ],
      steps: [
        "Immediately uproot and destroy all infected plants -- bag and burn or dispose far from the field",
        "Spray remaining healthy plants with imidacloprid or thiamethoxam insecticide to kill leafhopper vectors",
        "Install yellow sticky traps around the field to monitor and reduce leafhopper populations",
        "Remove all weed hosts (especially nightshade family weeds) from around the field",
        "For severely affected fields, consider replanting with resistant varieties after clearing all diseased material",
        "Inspect new transplants carefully before planting -- reject any showing abnormal growth",
      ],
      prevention: [
        "Use disease-free nursery transplants from certified sources",
        "Control leafhopper populations with systemic insecticides early in the season",
        "Remove weeds that serve as alternate hosts for phytoplasma",
        "Use nylon mesh barriers on nurseries to prevent leafhopper access",
      ],
      recommendation: "Remove and destroy infected plants. Control leafhopper vectors with insecticides. Use resistant varieties for next planting.",
    },
    {
      disease: "Brinjal Cercospora Leaf Spot",
      confidence: 90.8,
      status: "diseased",
      plant: "Brinjal",
      severity: "moderate",
      cause: "Caused by the fungus Cercospora melongenae. Favored by warm, humid weather with frequent rainfall. Spores spread by wind and rain splash. Overcrowded planting and poor air circulation increase disease severity.",
      symptoms: [
        "Small circular light brown spots with dark reddish-brown margins on leaves",
        "Spots gradually enlarge and may develop concentric rings",
        "Heavily spotted leaves turn yellow and fall prematurely",
        "Lower and older leaves are affected first, then progresses upward",
        "Defoliation weakens plants and reduces fruit size and yield",
      ],
      steps: [
        "Apply mancozeb or chlorothalonil fungicide to all foliage, covering both upper and lower leaf surfaces",
        "Repeat fungicide spray every 10-14 days during humid weather",
        "Remove and destroy all severely infected lower leaves to reduce spore load",
        "Increase plant spacing by thinning overcrowded areas for better air movement",
        "Mulch around plants to prevent soil splash which carries spores to lower leaves",
        "Improve irrigation -- use drip system and avoid wetting the foliage",
      ],
      prevention: [
        "Space plants at least 60-75 cm apart in rows",
        "Apply preventive fungicide during monsoon season",
        "Remove all crop debris after harvest",
        "Practice 2-year crop rotation with non-solanaceous crops",
      ],
      recommendation: "Apply mancozeb or chlorothalonil fungicide. Improve spacing between plants for air circulation. Remove infected leaves promptly.",
    },
    {
      disease: "Brinjal Phomopsis Blight",
      confidence: 91.5,
      status: "diseased",
      plant: "Brinjal",
      severity: "moderate",
      cause: "Caused by the fungus Phomopsis vexans. Seed-borne disease that can also survive in soil and infected crop debris. Warm, wet conditions accelerate disease spread. Fruit infection causes major post-harvest losses.",
      symptoms: [
        "Circular gray to brown spots on leaves with dark margins",
        "Stem cankers appearing as dark sunken areas near the base",
        "Fruit showing soft, pale brown rotting patches that eventually cover the entire fruit",
        "Tiny black pycnidia (fungal fruiting dots) visible within older lesions",
        "Seedling damping-off in nursery beds with dark stem lesions at soil line",
      ],
      steps: [
        "Apply carbendazim or thiophanate-methyl fungicide at the first sign of leaf or stem lesions",
        "Remove and destroy all infected fruit immediately -- do not leave them on the ground",
        "Spray the entire plant thoroughly including stems and fruit with fungicide every 10 days",
        "Ensure seed treatment with carbendazim or thiram before planting next season",
        "Avoid injuring plants during cultivation as wounds serve as entry points for the fungus",
        "Improve field drainage to reduce soil moisture around the plant base",
      ],
      prevention: [
        "Treat seeds with fungicide (thiram or carbendazim) before sowing",
        "Practice 3-year crop rotation with non-solanaceous crops",
        "Use raised beds for better drainage",
        "Remove and destroy all crop residue after the growing season",
      ],
      recommendation: "Apply carbendazim fungicide. Use disease-free seeds. Practice crop rotation with non-solanaceous crops.",
    },
    {
      disease: "Healthy Brinjal Leaf",
      confidence: 97.6,
      status: "healthy",
      plant: "Brinjal",
      severity: "none",
      cause: "No disease detected. The leaf shows normal healthy characteristics with proper color, structure, and growth pattern for the brinjal variety.",
      symptoms: [
        "Deep green to purplish-green leaf coloration (variety-dependent)",
        "Smooth leaf surface without any spots or blemishes",
        "Firm, upright stems with good branching",
        "Normal flowering with healthy fruit setting",
      ],
      steps: [
        "Continue regular watering -- brinjal needs consistent moisture especially during fruiting",
        "Maintain balanced fertilization with NPK and micronutrients",
        "Monitor weekly for shoot and fruit borer -- the most common brinjal pest",
        "Support heavy fruit-bearing branches with stakes if needed",
      ],
      prevention: [
        "Continue weekly pest and disease scouting",
        "Install pheromone traps for shoot and fruit borer monitoring",
        "Maintain clean cultivation with proper weeding",
        "Ensure adequate drainage to prevent waterlogging",
      ],
      recommendation: "No action needed. Continue regular pest monitoring. Maintain balanced fertilization and proper irrigation.",
    },
  ],
  cotton: [
    {
      disease: "Cotton Leaf Curl Virus",
      confidence: 92.4,
      status: "diseased",
      plant: "Cotton",
      severity: "severe",
      cause: "Caused by Cotton Leaf Curl Virus (CLCuV), a begomovirus transmitted by the whitefly Bemisia tabaci. Once infected, there is no cure. The virus disrupts normal leaf development and drastically reduces yield. Spreads rapidly in whitefly-infested fields.",
      symptoms: [
        "Leaves curling upward and inward with thickened, leathery texture",
        "Dark green vein swelling (vein thickening) on the underside of leaves",
        "Small leaf-like outgrowths (enations) on the underside of leaves along veins",
        "Stunted plant growth with shortened internodes",
        "Severe reduction in boll formation and fiber quality",
      ],
      steps: [
        "Immediately uproot and destroy severely infected plants to reduce virus inoculum in the field",
        "Apply systemic insecticide (imidacloprid or acetamiprid) to control whitefly populations on remaining plants",
        "Install yellow sticky traps (8-10 per acre) to monitor and mass-trap whiteflies",
        "Spray neem-based insecticide as an additional whitefly deterrent between chemical applications",
        "Remove all weed hosts (especially those from the Malvaceae family) from field borders",
        "If infection is detected early (less than 10% plants), rogue out infected plants and intensify whitefly control",
      ],
      prevention: [
        "Plant CLCuV-resistant cotton varieties recommended for your region",
        "Control whitefly populations from the seedling stage onward",
        "Avoid late sowing which coincides with peak whitefly activity",
        "Maintain clean field borders free of alternate host weeds",
      ],
      recommendation: "Remove and destroy infected plants. Control whitefly populations. Use resistant cotton varieties.",
    },
    {
      disease: "Cotton Bacterial Blight",
      confidence: 89.7,
      status: "diseased",
      plant: "Cotton",
      severity: "moderate",
      cause: "Caused by the bacterium Xanthomonas citri pv. malvacearum. Seed-borne and spread by rain splash and wind-driven rain. Warm, humid conditions (77-95F) with frequent rain episodes accelerate spread. Enters through stomata and wounds.",
      symptoms: [
        "Small angular water-soaked spots on leaves limited by veins",
        "Spots turn brown to black and may merge into larger dead areas",
        "Dark brown to black elongated lesions on stems and branches",
        "Boll rot with sunken dark lesions that damage fiber quality",
        "Black arm symptom: dark, girdling lesions on main stem and branches",
      ],
      steps: [
        "Apply copper hydroxide or streptomycin-based bactericide spray to all foliage",
        "Spray every 7-10 days during wet, rainy conditions",
        "Avoid field operations when plants are wet -- bacterial spread is highest during wet conditions",
        "Remove and destroy severely infected branches and plant parts",
        "Improve field drainage to reduce standing water and high humidity at canopy level",
        "Ensure acid-delinted seed treatment with bactericide (streptocycline + copper) for next planting",
      ],
      prevention: [
        "Use certified acid-delinted seed treated with bactericide",
        "Plant resistant cotton varieties recommended by your agricultural extension",
        "Avoid monoculture -- rotate with non-host crops like cereals",
        "Destroy all crop residue and volunteer cotton plants after harvest",
      ],
      recommendation: "Apply copper-based bactericide. Use certified disease-free seeds. Avoid working in wet fields.",
    },
  ],
}

export function DetectionSection() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [progress, setProgress] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [selectedPlant, setSelectedPlant] = useState<PlantKey | null>(null)
  const [isPlantDropdownOpen, setIsPlantDropdownOpen] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { t } = useLanguage()

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return
    setSelectedFile(file)
    setResult(null)
    const reader = new FileReader()
    reader.onload = (e) => setPreview(e.target?.result as string)
    reader.readAsDataURL(file)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      const file = e.dataTransfer.files[0]
      if (file) handleFile(file)
    },
    [handleFile]
  )

  const handleAnalyze = useCallback(async () => {
    if (!selectedFile || !selectedPlant) return
    setIsAnalyzing(true)
    setProgress(0)

    const steps = [15, 35, 55, 75, 90, 100]
    for (const step of steps) {
      await new Promise((r) => setTimeout(r, 300 + Math.random() * 200))
      setProgress(step)
    }

    await new Promise((r) => setTimeout(r, 400))
    const results = DISEASE_DATABASE[selectedPlant]
    setResult(results[Math.floor(Math.random() * results.length)])
    setIsAnalyzing(false)
  }, [selectedFile, selectedPlant])

  const handleReset = useCallback(() => {
    setSelectedFile(null)
    setPreview(null)
    setResult(null)
    setProgress(0)
    setSelectedPlant(null)
    setIsPlantDropdownOpen(false)
  }, [])

  const getProcessingLabel = () => {
    if (progress < 30) return t("detect.preprocessing")
    if (progress < 60) return t("detect.inference")
    if (progress < 90) return t("detect.classifying")
    return t("detect.finalizing")
  }

  return (
    <section id="detect" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            {t("detect.subtitle")}
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold text-foreground font-serif md:text-5xl">
            {t("detect.title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            {t("detect.description")}
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl">
          <Card className="border-border/50 bg-card/50">
            <CardContent className="pt-6">
              {!preview ? (
                <div
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-16 transition-all ${
                    isDragging
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50 hover:bg-secondary/30"
                  }`}
                  role="button"
                  tabIndex={0}
                  aria-label="Upload a leaf image for analysis"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") fileInputRef.current?.click()
                  }}
                >
                  <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/10">
                    <Upload className="size-7 text-primary" />
                  </div>
                  <p className="mt-4 text-lg font-medium text-foreground">
                    {t("detect.dropHere")}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t("detect.browseHint")}
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) handleFile(file)
                    }}
                  />
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="relative overflow-hidden rounded-xl">
                    <div className="relative aspect-video w-full">
                      <Image
                        src={preview}
                        alt="Selected leaf image for disease analysis"
                        fill
                        className="object-contain"
                      />
                    </div>
                    {!isAnalyzing && !result && (
                      <button
                        onClick={handleReset}
                        className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-background/80 text-muted-foreground backdrop-blur-sm transition-colors hover:text-foreground"
                        aria-label="Remove image"
                      >
                        <X className="size-4" />
                      </button>
                    )}
                  </div>

                  {/* Plant Type Selector */}
                  {!isAnalyzing && !result && (
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-medium text-foreground">{t("detect.selectPlant")}</p>
                        <p className="text-xs text-muted-foreground">{t("detect.selectPlantHint")}</p>
                      </div>
                      <div className="relative">
                        <button
                          onClick={() => setIsPlantDropdownOpen(!isPlantDropdownOpen)}
                          className="flex w-full items-center justify-between rounded-lg border border-border bg-secondary/40 px-4 py-3 text-sm transition-colors hover:bg-secondary/60"
                          type="button"
                        >
                          <span className={selectedPlant ? "text-foreground" : "text-muted-foreground"}>
                            {selectedPlant
                              ? t(`detect.plant.${selectedPlant}`)
                              : t("detect.selectPlant")}
                          </span>
                          <ChevronDown className={`size-4 text-muted-foreground transition-transform ${isPlantDropdownOpen ? "rotate-180" : ""}`} />
                        </button>
                        {isPlantDropdownOpen && (
                          <div className="absolute left-0 right-0 top-full z-20 mt-1 overflow-hidden rounded-lg border border-border bg-card shadow-lg">
                            <div className="grid grid-cols-2 gap-0.5 p-1.5">
                              {PLANT_OPTIONS.map((plant) => (
                                <button
                                  key={plant}
                                  onClick={() => {
                                    setSelectedPlant(plant)
                                    setIsPlantDropdownOpen(false)
                                  }}
                                  className={`flex items-center gap-2.5 rounded-md px-3 py-2.5 text-sm transition-colors ${
                                    selectedPlant === plant
                                      ? "bg-primary/15 text-primary"
                                      : "text-foreground hover:bg-secondary/60"
                                  }`}
                                  type="button"
                                >
                                  <Leaf className="size-3.5 shrink-0" />
                                  {t(`detect.plant.${plant}`)}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {isAnalyzing && (
                    <div className="space-y-4 rounded-xl border border-border/50 bg-secondary/30 p-6">
                      <div className="flex items-center gap-3">
                        <Loader2 className="size-5 animate-spin text-primary" />
                        <span className="text-sm font-medium text-foreground">
                          {getProcessingLabel()}
                        </span>
                      </div>
                      <Progress value={progress} className="h-2" />
                      <p className="text-xs text-muted-foreground">
                        {t("detect.processing")}
                      </p>
                    </div>
                  )}

                  {result && (
                    <div className="space-y-4">
                      {/* Header: Disease Name, Status, Severity */}
                      <div className={`rounded-xl border p-6 ${
                        result.status === "healthy"
                          ? "border-primary/30 bg-primary/5"
                          : "border-destructive/30 bg-destructive/5"
                      }`}>
                        <div className="flex items-start gap-4">
                          <div className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${
                            result.status === "healthy"
                              ? "bg-primary/20 text-primary"
                              : "bg-destructive/20 text-destructive"
                          }`}>
                            {result.status === "healthy" ? (
                              <CheckCircle className="size-6" />
                            ) : (
                              <AlertTriangle className="size-6" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-xl font-bold text-foreground font-serif">
                                {result.disease}
                              </h3>
                              <Badge variant={result.status === "healthy" ? "default" : "destructive"}>
                                {result.status === "healthy" ? t("detect.healthy") : t("detect.diseaseDetected")}
                              </Badge>
                              <Badge
                                variant="outline"
                                className={
                                  result.severity === "none" ? "border-primary/40 text-primary" :
                                  result.severity === "mild" ? "border-yellow-500/40 text-yellow-400" :
                                  result.severity === "moderate" ? "border-orange-500/40 text-orange-400" :
                                  "border-red-500/40 text-red-400"
                                }
                              >
                                {t("detect.severity")}: {t(`detect.severity.${result.severity}`)}
                              </Badge>
                            </div>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {t("detect.plant")}: {result.plant}
                            </p>

                            <div className="mt-4">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">{t("detect.confidence")}</span>
                                <span className="font-mono font-bold text-foreground">
                                  {result.confidence}%
                                </span>
                              </div>
                              <Progress value={result.confidence} className="mt-2 h-2.5" />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Cause */}
                      <div className="rounded-xl border border-border/50 bg-card/80 p-5">
                        <div className="flex items-center gap-2.5 text-foreground">
                          <div className="flex size-8 items-center justify-center rounded-lg bg-secondary">
                            <Eye className="size-4 text-primary" />
                          </div>
                          <h4 className="text-sm font-semibold uppercase tracking-wider">{t("detect.cause")}</h4>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          {result.cause}
                        </p>
                      </div>

                      {/* Symptoms */}
                      <div className="rounded-xl border border-border/50 bg-card/80 p-5">
                        <div className="flex items-center gap-2.5 text-foreground">
                          <div className="flex size-8 items-center justify-center rounded-lg bg-secondary">
                            <AlertTriangle className="size-4 text-orange-400" />
                          </div>
                          <h4 className="text-sm font-semibold uppercase tracking-wider">{t("detect.symptoms")}</h4>
                        </div>
                        <ul className="mt-3 space-y-2">
                          {result.symptoms.map((symptom, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                              <span className="mt-1.5 block size-1.5 shrink-0 rounded-full bg-orange-400/70" />
                              {symptom}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Action Steps */}
                      <div className="rounded-xl border border-border/50 bg-card/80 p-5">
                        <div className="flex items-center gap-2.5 text-foreground">
                          <div className="flex size-8 items-center justify-center rounded-lg bg-secondary">
                            <Wrench className="size-4 text-blue-400" />
                          </div>
                          <h4 className="text-sm font-semibold uppercase tracking-wider">{t("detect.actionSteps")}</h4>
                        </div>
                        <ol className="mt-3 space-y-3">
                          {result.steps.map((step, i) => (
                            <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                                {i + 1}
                              </span>
                              <span className="pt-0.5">{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      {/* Future Prevention */}
                      <div className="rounded-xl border border-border/50 bg-card/80 p-5">
                        <div className="flex items-center gap-2.5 text-foreground">
                          <div className="flex size-8 items-center justify-center rounded-lg bg-secondary">
                            <ShieldCheck className="size-4 text-emerald-400" />
                          </div>
                          <h4 className="text-sm font-semibold uppercase tracking-wider">{t("detect.prevention")}</h4>
                        </div>
                        <ul className="mt-3 space-y-2">
                          {result.prevention.map((item, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                              <span className="mt-1.5 block size-1.5 shrink-0 rounded-full bg-emerald-400/70" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Demo Note */}
                      <div className="flex items-start gap-2 rounded-lg border border-border/40 bg-muted/30 p-3">
                        <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
                        <p className="text-xs leading-relaxed text-muted-foreground">
                          <span className="font-medium text-foreground/70">{t("detect.demo")}:</span>{" "}
                          {t("detect.demoNote")}
                        </p>
                      </div>

                      {/* Farmer Contact Form */}
                      <FarmerContactForm
                        leafImageName={selectedFile?.name}
                        diagnosisResult={result.disease}
                        plantName={result.plant}
                      />
                    </div>
                  )}

                  <div className="flex gap-3">
                    {!isAnalyzing && !result && (
                      <Button
                        onClick={handleAnalyze}
                        className="flex-1"
                        size="lg"
                        disabled={!selectedPlant}
                      >
                        <Leaf className="size-4" />
                        {t("detect.runDetection")}
                      </Button>
                    )}
                    {result && (
                      <Button onClick={handleReset} variant="outline" className="flex-1" size="lg">
                        {t("detect.analyzeAnother")}
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
