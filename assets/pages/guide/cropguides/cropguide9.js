"use client"

import { useState } from "react"
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Animated,
  Modal,
} from "react-native"
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons"
import { useNavigation } from "@react-navigation/native"

// Translation data for Weed Management Guide
const TRANSLATIONS = {
  en: {
    headerTitle: "Weed Management Strategies",
    progressTitle: "Your Progress",
    complete: "Complete",
    nextUp: "Next Up:",
    tapToContinue: "Tap to continue",
    steps: [
      { title: "Why Weed Management Matters", icon: "warning-outline", iconLibrary: "Ionicons" },
      { title: "Types of Weed Control", icon: "options-outline", iconLibrary: "Ionicons" },
      { title: "Sustainable Strategies in Action", icon: "leaf-outline", iconLibrary: "Ionicons" },
      { title: "How Weeds Affect Soil and Crops", icon: "trending-down-outline", iconLibrary: "Ionicons" },
      { title: "Impact Assessment", icon: "search-outline", iconLibrary: "Ionicons" },
      { title: "Beginner Action Plan", icon: "checkmark-circle-outline", iconLibrary: "Ionicons" },
    ],
    weedControlMethods: {
      cultural: {
        name: "Cultural Control",
        role: "Prevents weed dominance through farming practices",
        examples: ["Crop rotation", "Dense planting", "Proper spacing", "Timing"],
        description:
          "Cultural methods use farming practices to suppress weeds naturally. Crop rotation breaks weed cycles, while dense planting smothers emerging weeds by reducing available space and light.",
        benefits: ["Sustainable long-term", "Low cost", "Improves soil health"],
      },
      mechanical: {
        name: "Mechanical Control",
        role: "Cost-effective, eco-safe weed removal",
        examples: ["Hoeing", "Mulching", "Solarization", "Tarping"],
        description:
          "Mechanical methods physically remove or suppress weeds. Mulching reduces seed germination by 70–90%, while solarization uses heat to kill seeds and emerging weeds.",
        benefits: ["Environmentally safe", "No chemical residue", "Cost-effective"],
      },
      biological: {
        name: "Biological Control",
        role: "Long-term, low-input natural suppression",
        examples: ["Ducks in rice paddies", "Allelopathic plants", "Natural predators", "Beneficial insects"],
        description:
          "Biological control uses living organisms to suppress weeds. Ducks eat aquatic weeds, while allelopathic plants release chemicals that inhibit weed growth without harming crops.",
        benefits: ["Sustainable", "Self-regulating", "Low maintenance"],
      },
      chemical: {
        name: "Chemical Control",
        role: "Quick control with management considerations",
        examples: ["Pre-emergence herbicides", "Post-emergence herbicides", "Selective herbicides", "Contact sprays"],
        description:
          "Chemical herbicides provide rapid weed control but must be applied carefully to avoid resistance buildup and environmental impact. Always follow recommended rates and timing.",
        benefits: ["Fast acting", "Effective coverage", "Predictable results"],
      },
      technological: {
        name: "Technological Control",
        role: "High precision, lower input use",
        examples: ["AI robots", "Precision sprayers", "Thermal cameras", "Drone monitoring"],
        description:
          "Advanced technologies enable targeted weed control. AI robots identify and remove specific weeds, while precision sprayers reduce herbicide use by 30–50% compared to traditional methods.",
        benefits: ["Reduced chemical input", "Precise targeting", "Data-driven"],
      },
    },
    stepContent: {
      introduction: {
        title: "Why Weed Management Matters",
        subtitle: "Weeds = Lost Yields & Higher Costs",
        description:
          "Weeds compete with crops for water, nutrients, and sunlight, reducing yields by 20–80% if left unmanaged. Effective weed management protects your harvest and soil health.",
        benefits: [
          "Weeds reduce crop yields by 20–80% if unmanaged—competing for critical resources",
          "A 2025 study showed season-long weed suppression via mulching improved yield by 29–42%",
          "Herbicide use can be reduced by 60% through integrated strategies",
          "Uncontrolled weeds harbor pests like aphids and beetles",
          "Early control prevents herbicide resistance and soil degradation",
        ],
        evidenceTitle: "Scientific Evidence (2025)",
        evidenceText:
          "Brockmueller et al., 2025 (Agronomy Journal, Wiley) found that organic corn with season-long weed suppression via mulching and intercropping improved yield by 29–42% while reducing herbicide use by 60%.",
        sources:
          "Source: Brockmueller et al., 2025 – Agronomy Journal (Wiley) | Hanif et al., 2025 – Agris FAO Database",
        button: "Learn About Weed Control Methods!",
      },
      methods: {
        title: "Types of Weed Control",
        subtitle: "5 Proven Approaches to Weed Suppression",
        description:
          "Effective weed management uses five main strategies: Cultural, Mechanical, Biological, Chemical, and Technological. The most sustainable approach combines multiple methods—called Integrated Weed Management (IWM).",
        tipTitle: "Key Tip:",
        tipText:
          "Combining methods—Integrated Weed Management (IWM)—is the most sustainable strategy. Using one method alone often leads to resistance or incomplete control.",
        button: "Explore Sustainable Strategies!",
      },
      strategies: {
        title: "Sustainable Strategies in Action",
        subtitle: "Proven Methods with Real Impact",
        mulching: {
          title: "Mulching",
          impact: "70–90% weed suppression, moisture retention",
          examples: "Straw, plastic sheets, biochar mulch",
          description:
            "Mulch blocks sunlight, preventing seed germination and reducing weeds by 70–90% while retaining soil moisture.",
        },
        intercropping: {
          title: "Intercropping",
          impact: "Ground cover, allelopathy reduces weed growth",
          examples: "Maize + cowpea, Tomato + marigold",
          description:
            "Growing different crops together provides ground cover and allelopathic effects that naturally suppress weeds.",
        },
        coverCropping: {
          title: "Cover Cropping",
          impact: "Chokes weeds, adds biomass",
          examples: "Mustard, clover, rye",
          description:
            "Off-season cover crops smother weed seeds, prevent erosion, and add valuable organic matter to soil.",
        },
        tarping: {
          title: "Tarping (Solarization)",
          impact: "Non-chemical weed kill",
          examples: "Silage tarps on fallow beds",
          description:
            "Using tarps traps heat under plastic, killing weed seeds and roots while preparing beds for planting.",
        },
        nanoherbicides: {
          title: "Nanoherbicides",
          impact: "Higher efficiency, less residue",
          examples: "Targeted delivery to root zone",
          description:
            "Advanced formulations deliver herbicides directly to weed roots, reducing overall chemical use by 40%.",
        },
        source:
          "Source: Strauser et al., 2025 – ProQuest: Sustainable Weed Control in Veg Systems | Hanif et al., 2025 – Agris FAO Database",
      },
      impacts: {
        title: "How Weeds Affect Soil and Crops",
        subtitle: "Understanding the Full Consequence",
        description:
          "Uncontrolled weeds cause cascading damage to yields, soil quality, and crop health. Early intervention prevents long-term farm degradation.",
        yieldLoss: [
          "Lower crop yields by 50–80% in cereals and legumes",
          "Reduce crop quality and harvest uniformity",
          "Extend harvest time and increase labor costs",
        ],
        soilImpact: [
          "Lead to herbicide resistance if over-applied",
          "Harbor pests like aphids and beetles that damage crops",
          "Compete for soil nutrients, depleting fertility",
          "Increase soil compaction from repeated cultivation",
        ],
        evidence: [
          "Weed-free periods must extend beyond early growth stages to prevent yield loss",
          "Multi-year weed management programs show 40% better long-term yields",
          "Pest populations increase 2–3x in fields with high weed pressure",
        ],
        evidenceTitle: "Research Impact",
        evidenceText:
          "Studies show that without effective weed management, yield losses compound year after year. Early-season control is critical—delaying intervention past the critical weed-free period can reduce final yield by 30–50%.",
        source: "Source: Springer – Weed Adaptation and Crop Timing (2025)",
        button: "Learn Impact Assessment Tips!",
      },
      assessment: {
        title: "Impact Assessment",
        subtitle: "Monitor & Identify Weed Pressure Early",
        mistakes: [
          { title: "Weed Patch Detection", description: "Identify areas with early weed emergence before they spread" },
          { title: "Dominant Species", description: "Track which weed species are most prevalent in your field" },
          {
            title: "Seed Head Formation",
            description: "Monitor for flowering—prevents seed dispersal if caught early",
          },
          { title: "Crop Damage Patterns", description: "Look for stunting or yellowing caused by weed competition" },
          { title: "Pest Harboring", description: "Scout for pest populations increased by heavy weed growth" },
        ],
        tipTitle: "Monitoring Tip:",
        tipText:
          "Keep a weed diary—photograph problem areas monthly and track which weeds appear first. This data helps you time control methods perfectly.",
        button: "Ready for Your Action Plan!",
      },
      actionPlan: {
        title: "Beginner Action Plan",
        subtitle: "Simple, Effective Starter Steps",
        steps: [
          {
            title: "Mulch heavily after planting",
            description: "Suppress 70–90% of weeds with straw, plastic, or organic mulch",
          },
          {
            title: "Intercrop with ground-cover species",
            description: "Use maize + cowpea or tomato + marigold for natural suppression",
          },
          {
            title: "Hand-weed before the flowering stage",
            description: "Remove weeds by hand before they set seed to prevent future generations",
          },
          {
            title: "Try cover crops in offseason",
            description: "Plant mustard, clover, or rye to choke weeds and build soil",
          },
          {
            title: "If needed, use low-toxicity herbicide",
            description: "Consider clove oil or vinegar-based alternatives before synthetic chemicals",
          },
          {
            title: "Keep a weed diary to track recurring issues",
            description: "Record what works and what doesn't to refine your strategy each year",
          },
        ],
        tipTitle: "Golden Rule:",
        tipText:
          "Early-season suppression reduces year-round seed spread. Focus resources on the first 4–6 weeks after planting—this is when intervention is most effective.",
        button: "I'm Ready to Manage Weeds!",
      },
    },
    modal: {
      examples: "Examples:",
      benefits: "Characteristics:",
      completionTitle: "Guide Complete!",
      completionText:
        "You've mastered weed management strategies. With mulching, intercropping, and early monitoring, you'll protect yields, conserve soil, and reduce chemical dependency for years to come!",
      completionButton: "Great Job!",
    },
  },
  tl: {
    headerTitle: "Estratehiya sa Pamamahala ng Damuhan",
    progressTitle: "Inyong Progreso",
    complete: "Tapos na",
    nextUp: "Susunod:",
    tapToContinue: "Pindutin para magpatuloy",
    steps: [
      { title: "Bakit Mahalaga ang Weed Management", icon: "warning-outline", iconLibrary: "Ionicons" },
      { title: "Mga Uri ng Weed Control", icon: "options-outline", iconLibrary: "Ionicons" },
      { title: "Sustainable Strategies sa Aksyon", icon: "leaf-outline", iconLibrary: "Ionicons" },
      { title: "Paano Nakakasama ang Damuhan sa Inyong Ani", icon: "trending-down-outline", iconLibrary: "Ionicons" },
      { title: "Pagsusuri ng Epekto", icon: "search-outline", iconLibrary: "Ionicons" },
      { title: "Plano para sa Nagsisimula", icon: "checkmark-circle-outline", iconLibrary: "Ionicons" },
    ],
    weedControlMethods: {
      cultural: {
        name: "Cultural Control",
        role: "Pumipigil sa weed dominance sa pamamagitan ng farming practices",
        examples: ["Crop rotation", "Dense planting", "Proper spacing", "Tamang timing"],
        description:
          "Ang cultural methods ay gumagamit ng farming practices upang natural na masupress ang damuhan. Ang crop rotation ay humihinto sa weed cycles, habang ang dense planting ay sumisibol ng umuusbong na damuhan.",
        benefits: ["Sustainable long-term", "Mababang gastos", "Pinapabuti ang kalusugan ng lupa"],
      },
      mechanical: {
        name: "Mechanical Control",
        role: "Cost-effective, eco-safe na pag-aalis ng damuhan",
        examples: ["Hoeing", "Mulching", "Solarization", "Tarping"],
        description:
          "Ang mechanical methods ay pisikal na nag-aalis o sumasaklaw sa damuhan. Ang mulching ay binabawasan ang seed germination ng 70–90%, habang ang solarization ay gumagamit ng init upang patayin ang mga binhi.",
        benefits: ["Kapaligiran na ligtas", "Walang residue", "Cost-effective"],
      },
      biological: {
        name: "Biological Control",
        role: "Long-term, low-input natural suppression",
        examples: ["Ducks sa rice paddies", "Allelopathic plants", "Natural predators", "Beneficial insects"],
        description:
          "Ang biological control ay gumagamit ng buhay na organismo upang masupress ang damuhan. Ang mga itik ay kumakain ng aquatic weeds, habang ang allelopathic plants ay naglalabas ng chemicals na inhibit weed growth.",
        benefits: ["Sustainable", "Self-regulating", "Low maintenance"],
      },
      chemical: {
        name: "Chemical Control",
        role: "Mabilis na kontrol na may management considerations",
        examples: ["Pre-emergence herbicides", "Post-emergence herbicides", "Selective herbicides", "Contact sprays"],
        description:
          "Ang chemical herbicides ay nagbibigay ng mabilis na weed control ngunit dapat gamitin nang maingat upang maiwasan ang resistance buildup at environmental impact.",
        benefits: ["Mabilis na kumilos", "Epektibong coverage", "Predictable results"],
      },
      technological: {
        name: "Technological Control",
        role: "High precision, mas mababang input use",
        examples: ["AI robots", "Precision sprayers", "Thermal cameras", "Drone monitoring"],
        description:
          "Ang advanced technologies ay nagbibigay-daan ng targeted weed control. Ang AI robots ay tumutukoy at nag-aalis ng specific weeds, habang ang precision sprayers ay binabawasan ang herbicide use ng 30–50%.",
        benefits: ["Nabawasan ang chemical input", "Precise targeting", "Data-driven"],
      },
    },
    stepContent: {
      introduction: {
        title: "Bakit Mahalaga ang Weed Management",
        subtitle: "Damuhan = Nawasak na Ani at Mas Mataas na Gastos",
        description:
          "Ang damuhan ay nakikipagkumpitensya sa mga pananim para sa tubig, nutrients, at liwanag, na nagbabawas ng ani ng 20–80% kung walang management.",
        benefits: [
          "Ang damuhan ay nagbabawas ng ani ng 20–80% kung walang management",
          "Ang isang 2025 study ay nagpakita na ang season-long weed suppression sa pamamagitan ng mulching ay nagpataas ng ani ng 29–42%",
          "Ang herbicide use ay maaaring bawasan ng 60% sa pamamagitan ng integrated strategies",
          "Ang uncontrolled weeds ay nagsisilbing tahanan ng mga peste tulad ng aphids at beetles",
          "Ang early control ay pumipigil sa herbicide resistance at soil degradation",
        ],
        evidenceTitle: "Siyentipikong Katunayan (2025)",
        evidenceText:
          "Ang Brockmueller et al., 2025 (Agronomy Journal, Wiley) ay nahanap na ang organic corn na may season-long weed suppression ay nagpataas ng ani ng 29–42%.",
        sources:
          "Pinagmulan: Brockmueller et al., 2025 – Agronomy Journal (Wiley) | Hanif et al., 2025 – Agris FAO Database",
        button: "Alamin ang Mga Paraan ng Weed Control!",
      },
      methods: {
        title: "Mga Uri ng Weed Control",
        subtitle: "5 Proven Approaches sa Weed Suppression",
        description:
          "Ang effective weed management ay gumagamit ng limang pangunahing estratehiya: Cultural, Mechanical, Biological, Chemical, at Technological.",
        tipTitle: "Key Tip:",
        tipText:
          "Ang pagsasama ng mga paraan—Integrated Weed Management (IWM)—ay ang pinaka-sustainable na estratehiya.",
        button: "Tuklasin ang Sustainable Strategies!",
      },
      strategies: {
        title: "Sustainable Strategies sa Aksyon",
        subtitle: "Proven Methods na May Real Impact",
        mulching: {
          title: "Mulching",
          impact: "70–90% weed suppression, moisture retention",
          examples: "Straw, plastic sheets, biochar mulch",
          description:
            "Ang mulch ay pumipigil sa liwanag, na pumipigil sa seed germination at bumabawas ng damuhan ng 70–90%.",
        },
        intercropping: {
          title: "Intercropping",
          impact: "Ground cover, allelopathy bumabawas ng weed growth",
          examples: "Maize + cowpea, Tomato + marigold",
          description:
            "Ang pagtatanim ng iba't ibang pananim ay nagbibigay ng ground cover at natural na weed suppression.",
        },
        coverCropping: {
          title: "Cover Cropping",
          impact: "Chokes weeds, nagdadagdag ng biomass",
          examples: "Mustard, clover, rye",
          description: "Ang off-season cover crops ay sumasaklaw sa weed seeds at nagdadagdag ng organic matter.",
        },
        tarping: {
          title: "Tarping (Solarization)",
          impact: "Non-chemical na pag-alis ng damuhan",
          examples: "Silage tarps sa fallow beds",
          description:
            "Ang paggamit ng tarps ay nagtutulak ng init sa ilalim ng plastic, na pumapatayin ang weed seeds.",
        },
        nanoherbicides: {
          title: "Nanoherbicides",
          impact: "Mas mataas na efficiency, mas kaunting residue",
          examples: "Targeted delivery sa root zone",
          description: "Ang advanced formulations ay naghahatid ng herbicides direkta sa weed roots.",
        },
        source:
          "Pinagmulan: Strauser et al., 2025 – ProQuest: Sustainable Weed Control in Veg Systems | Hanif et al., 2025 – Agris FAO Database",
      },
      impacts: {
        title: "Paano Nakakasama ang Damuhan sa Inyong Ani",
        subtitle: "Pag-unawa sa Buong Konsekwensya",
        description:
          "Ang uncontrolled weeds ay nagiging dahilan ng cascading damage sa ani, kalidad ng lupa, at kalusugan ng pananim.",
        yieldLoss: [
          "Bumabawas ang ani ng 50–80% sa cereals at legumes",
          "Bumabawas ang kalidad at harvest uniformity",
          "Pinapahaba ang harvest time at labor costs",
        ],
        soilImpact: [
          "Nagiging dahilan ng herbicide resistance kung over-applied",
          "Tahanan ng pests tulad ng aphids at beetles",
          "Nakikipagkumpitensya para sa soil nutrients",
          "Pinapataas ang soil compaction",
        ],
        evidence: [
          "Ang weed-free periods ay dapat lumampas sa early growth stages upang maiwasan ang yield loss",
          "Ang multi-year weed management programs ay nagpapakita ng 40% better long-term yields",
          "Ang pest populations ay tumaas ng 2–3x sa fields na may high weed pressure",
        ],
        evidenceTitle: "Research Impact",
        evidenceText:
          "Ang mga pag-aaral ay nagpapakita na nang walang effective weed management, ang yield losses ay lumalaki taun-taon.",
        source: "Pinagmulan: Springer – Weed Adaptation and Crop Timing (2025)",
        button: "Alamin ang Impact Assessment Tips!",
      },
      assessment: {
        title: "Pagsusuri ng Epekto",
        subtitle: "Subaybayan at Tukuyin ang Weed Pressure Maaga",
        mistakes: [
          { title: "Weed Patch Detection", description: "Tukuyin ang mga lugar na may early weed emergence" },
          { title: "Dominant Species", description: "I-track kung aling weed species ang pinaka-prevalent" },
          { title: "Seed Head Formation", description: "Subaybayan ang flowering upang maiwasan ang seed dispersal" },
          { title: "Crop Damage Patterns", description: "Hanapin ang stunting o yellowing mula sa weed competition" },
          { title: "Pest Harboring", description: "Alamin ang pest populations na tataas sa heavy weed growth" },
        ],
        tipTitle: "Monitoring Tip:",
        tipText: "Magpanatili ng weed diary—kumuha ng monthly photos at i-track kung aling weeds ang lumilitaw una.",
        button: "Handa para sa Inyong Action Plan!",
      },
      actionPlan: {
        title: "Plano para sa Nagsisimula",
        subtitle: "Simpleng, Epektibong Starter Steps",
        steps: [
          {
            title: "Mulch heavily after planting",
            description: "Magsuppress ng 70–90% ng damuhan gamit ang straw, plastic, o organic mulch",
          },
          {
            title: "Intercrop with ground-cover species",
            description: "Gumamit ng maize + cowpea para sa natural suppression",
          },
          {
            title: "Hand-weed before the flowering stage",
            description: "Aalisin ang damuhan bago sila mag-flowering upang maiwasan ang future generations",
          },
          {
            title: "Try cover crops in offseason",
            description: "Magtanim ng mustard, clover, o rye upang suklian ang damuhan",
          },
          {
            title: "If needed, use low-toxicity herbicide",
            description: "Isaalang-alang ang clove oil o vinegar-based alternatives",
          },
          {
            title: "Keep a weed diary to track recurring issues",
            description: "I-record kung ano ang gumagana at kung ano ang hindi upang i-refine ang inyong strategy",
          },
        ],
        tipTitle: "Golden Rule:",
        tipText:
          "Ang early-season suppression ay bumabawas ng year-round seed spread. Tumuon sa unang 4–6 linggo pagkatapos ng pagtanim.",
        button: "Handa na Akong Pamahalaan ang Damuhan!",
      },
    },
    modal: {
      examples: "Mga Halimbawa:",
      benefits: "Mga Katangian:",
      completionTitle: "Tapos na ang Gabay!",
      completionText:
        "Natutunan ninyo na ang weed management strategies. Sa mulching, intercropping, at early monitoring, makakaligtaan ninyo ang damuhan sa mga susunod na taon!",
      completionButton: "Magaling!",
    },
  },
}

// Weed Control Methods for visual styling
const WEED_CONTROL_TYPES = {
  cultural: { color: "#16A34A", bgColor: "#DCFCE7", icon: "refresh-outline", iconLibrary: "Ionicons" },
  mechanical: { color: "#0369A1", bgColor: "#E0F2FE", icon: "construct-outline", iconLibrary: "Ionicons" },
  biological: { color: "#7C3AED", bgColor: "#F3E8FF", icon: "bug-outline", iconLibrary: "Ionicons" },
  chemical: { color: "#DC2626", bgColor: "#FEF2F2", icon: "flask-outline", iconLibrary: "Ionicons" },
  technological: { color: "#D97706", bgColor: "#FEF3C7", icon: "hardware-chip-outline", iconLibrary: "Ionicons" },
}

// Language Toggle Component
const LanguageToggle = ({ currentLanguage, onLanguageChange }) => (
  <View style={styles.languageToggle}>
    <TouchableOpacity
      style={[styles.languageButton, currentLanguage === "en" && styles.activeLanguageButton]}
      onPress={() => onLanguageChange("en")}
    >
      <Text style={[styles.languageButtonText, currentLanguage === "en" && styles.activeLanguageButtonText]}>EN</Text>
    </TouchableOpacity>
    <TouchableOpacity
      style={[styles.languageButton, currentLanguage === "tl" && styles.activeLanguageButton]}
      onPress={() => onLanguageChange("tl")}
    >
      <Text style={[styles.languageButtonText, currentLanguage === "tl" && styles.activeLanguageButtonText]}>TL</Text>
    </TouchableOpacity>
  </View>
)

// Reusable Components
const ProgressBar = ({ progress, completedSteps, totalSteps, t }) => (
  <View style={styles.progressContainer}>
    <View style={styles.progressHeader}>
      <Text style={styles.progressTitle}>{t.progressTitle}</Text>
      <View style={styles.progressBadge}>
        <Text style={styles.progressBadgeText}>
          {completedSteps}/{totalSteps} {t.complete}
        </Text>
      </View>
    </View>
    <View style={styles.progressBar}>
      <Animated.View style={[styles.progressFill, { width: `${progress}%` }]} />
    </View>
  </View>
)

const StepNavigation = ({ steps, currentStep, completedSteps, onStepPress }) => (
  <View style={styles.stepNavigation}>
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {steps.map((step, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.stepTab,
            currentStep === index && styles.activeStepTab,
            completedSteps.includes(index) && styles.completedStepTab,
          ]}
          onPress={() => onStepPress(index)}
        >
          {completedSteps.includes(index) && (
            <Ionicons name="checkmark-circle" size={16} color="#16A34A" style={{ marginRight: 4 }} />
          )}
          <Text
            style={[
              styles.stepTabText,
              currentStep === index && styles.activeStepTabText,
              completedSteps.includes(index) && styles.completedStepTabText,
            ]}
          >
            {step.title}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  </View>
)

// Weed Control Method Card
const WeedControlCard = ({ methodKey, method, onPress, t, interactive = false }) => {
  const IconComponent = method.iconLibrary === "MaterialCommunityIcons" ? MaterialCommunityIcons : Ionicons
  return (
    <TouchableOpacity
      style={[styles.weedControlCard, { backgroundColor: method.bgColor }]}
      onPress={interactive ? () => onPress(methodKey) : undefined}
      activeOpacity={interactive ? 0.7 : 1}
      disabled={!interactive}
    >
      <IconComponent name={method.icon} size={36} color="#1F2937" style={{ marginRight: 16 }} />
      <View style={styles.weedControlInfo}>
        <Text style={styles.weedControlName}>{t.weedControlMethods[methodKey].name}</Text>
        <View style={[styles.weedControlBadge, { backgroundColor: method.color }]}>
          <Text style={styles.weedControlBadgeText}>{t.weedControlMethods[methodKey].role}</Text>
        </View>
        <Text style={styles.weedControlExamples}>
          {t.modal.examples} {t.weedControlMethods[methodKey].examples.join(", ")}
        </Text>
      </View>
      {interactive && <Ionicons name="chevron-forward" size={20} color={method.color} />}
    </TouchableOpacity>
  )
}

const CompleteButton = ({ onPress, children, isLoading = false }) => (
  <TouchableOpacity style={styles.completeButton} onPress={onPress} disabled={isLoading} activeOpacity={0.8}>
    <Text style={styles.completeButtonText}>{children}</Text>
    <Ionicons name="chevron-forward" size={20} color="#fff" />
  </TouchableOpacity>
)

// Main Component
export default function WeedManagementGuide() {
  const navigation = useNavigation()
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState([])
  const [selectedMethod, setSelectedMethod] = useState(null)
  const [showMethodModal, setShowMethodModal] = useState(false)
  const [showCompletionModal, setShowCompletionModal] = useState(false)
  const [progressAnim] = useState(new Animated.Value(0))
  const [isNavigating, setIsNavigating] = useState(false)
  const [language, setLanguage] = useState("en")

  const t = TRANSLATIONS[language]

  const handleStepComplete = (stepIndex) => {
    if (!completedSteps.includes(stepIndex)) {
      const newCompletedSteps = [...completedSteps, stepIndex]
      setCompletedSteps(newCompletedSteps)

      Animated.timing(progressAnim, {
        toValue: (newCompletedSteps.length / t.steps.length) * 100,
        duration: 600,
        useNativeDriver: false,
      }).start()

      setIsNavigating(true)
      setTimeout(() => {
        if (stepIndex < t.steps.length - 1) {
          setCurrentStep(stepIndex + 1)
        } else {
          setShowCompletionModal(true)
        }
        setIsNavigating(false)
      }, 800)
    }
  }

  const handleMethodPress = (methodKey) => {
    setSelectedMethod({
      ...WEED_CONTROL_TYPES[methodKey],
      ...t.weedControlMethods[methodKey],
      key: methodKey,
    })
    setShowMethodModal(true)
  }

  const renderIntroductionStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.introduction.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.introduction.subtitle}</Text>
      <Text style={styles.description}>{t.stepContent.introduction.description}</Text>

      <View style={styles.benefitsCard}>
        {t.stepContent.introduction.benefits.map((benefit, index) => (
          <View key={index} style={styles.benefitItem}>
            <Ionicons name="warning-outline" size={18} color="#DC2626" />
            <Text style={styles.benefitText}>{benefit}</Text>
          </View>
        ))}
      </View>

      <View style={styles.evidenceCard}>
        <Text style={styles.evidenceTitle}>{t.stepContent.introduction.evidenceTitle}</Text>
        <Text style={styles.evidenceText}>{t.stepContent.introduction.evidenceText}</Text>
        <Text style={styles.sources}>{t.stepContent.introduction.sources}</Text>
      </View>

      <CompleteButton onPress={() => handleStepComplete(0)} isLoading={isNavigating}>
        {t.stepContent.introduction.button}
      </CompleteButton>
    </View>
  )

  const renderMethodsStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.methods.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.methods.subtitle}</Text>
      <Text style={styles.description}>{t.stepContent.methods.description}</Text>

      <View style={styles.weedControlContainer}>
        {Object.entries(WEED_CONTROL_TYPES).map(([key, method]) => (
          <WeedControlCard
            key={key}
            methodKey={key}
            method={method}
            onPress={handleMethodPress}
            t={t}
            interactive={true}
          />
        ))}
      </View>

      <View style={styles.tipCard}>
        <Ionicons name="bulb-outline" size={24} color="#B45309" />
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>{t.stepContent.methods.tipTitle}</Text>
          <Text style={styles.tipText}>{t.stepContent.methods.tipText}</Text>
        </View>
      </View>

      <CompleteButton onPress={() => handleStepComplete(1)} isLoading={isNavigating}>
        {t.stepContent.methods.button}
      </CompleteButton>
    </View>
  )

  const renderStrategiesStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.strategies.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.strategies.subtitle}</Text>

      {[
        { key: "mulching", data: t.stepContent.strategies.mulching },
        { key: "intercropping", data: t.stepContent.strategies.intercropping },
        { key: "coverCropping", data: t.stepContent.strategies.coverCropping },
        { key: "tarping", data: t.stepContent.strategies.tarping },
        { key: "nanoherbicides", data: t.stepContent.strategies.nanoherbicides },
      ].map((strategy, index) => (
        <View key={index} style={styles.strategyCard}>
          <Text style={styles.strategyTitle}>{strategy.data.title}</Text>
          <View style={styles.strategyBadge}>
            <Text style={styles.strategyBadgeText}>{strategy.data.impact}</Text>
          </View>
          <Text style={styles.strategyDescription}>{strategy.data.description}</Text>
          <Text style={styles.strategyExamples}>
            <Text style={styles.strategyLabel}>Examples: </Text>
            {strategy.data.examples}
          </Text>
        </View>
      ))}

      <Text style={styles.sources}>{t.stepContent.strategies.source}</Text>

      <CompleteButton onPress={() => handleStepComplete(2)} isLoading={isNavigating}>
        Learn How Weeds Affect Crops!
      </CompleteButton>
    </View>
  )

  const renderImpactsStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.impacts.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.impacts.subtitle}</Text>
      <Text style={styles.description}>{t.stepContent.impacts.description}</Text>

      <Text style={styles.sectionTitle}>Yield Loss Impact</Text>
      <View style={styles.benefitsCard}>
        {t.stepContent.impacts.yieldLoss.map((item, index) => (
          <View key={index} style={styles.benefitItem}>
            <Ionicons name="trending-down-outline" size={18} color="#DC2626" />
            <Text style={styles.benefitText}>{item}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Soil & Pest Impact</Text>
      <View style={styles.benefitsCard}>
        {t.stepContent.impacts.soilImpact.map((item, index) => (
          <View key={index} style={styles.benefitItem}>
            <Ionicons name="alert-circle-outline" size={18} color="#DC2626" />
            <Text style={styles.benefitText}>{item}</Text>
          </View>
        ))}
      </View>

      <View style={styles.evidenceCard}>
        <Text style={styles.evidenceTitle}>{t.stepContent.impacts.evidenceTitle}</Text>
        <Text style={styles.evidenceText}>{t.stepContent.impacts.evidenceText}</Text>
        <Text style={styles.sources}>{t.stepContent.impacts.source}</Text>
      </View>

      <CompleteButton onPress={() => handleStepComplete(3)} isLoading={isNavigating}>
        Learn Assessment Tips!
      </CompleteButton>
    </View>
  )

  const renderAssessmentStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.assessment.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.assessment.subtitle}</Text>

      <View style={styles.mistakesContainer}>
        {t.stepContent.assessment.mistakes.map((item, index) => (
          <View key={index} style={styles.mistakeItem}>
            <Ionicons name="search-outline" size={20} color="#0369A1" />
            <View style={styles.mistakeContent}>
              <Text style={styles.mistakeTitle}>{item.title}</Text>
              <Text style={styles.mistakeDescription}>{item.description}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.tipCard}>
        <Ionicons name="clipboard-outline" size={24} color="#B45309" />
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>{t.stepContent.assessment.tipTitle}</Text>
          <Text style={styles.tipText}>{t.stepContent.assessment.tipText}</Text>
        </View>
      </View>

      <CompleteButton onPress={() => handleStepComplete(4)} isLoading={isNavigating}>
        {t.stepContent.assessment.button}
      </CompleteButton>
    </View>
  )

  const renderActionPlanStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.actionPlan.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.actionPlan.subtitle}</Text>

      <View style={styles.actionStepsContainer}>
        {t.stepContent.actionPlan.steps.map((step, index) => (
          <View key={index} style={styles.actionStepCard}>
            <View style={styles.stepNumberBadge}>
              <Text style={styles.stepNumber}>{index + 1}</Text>
            </View>
            <View style={styles.actionStepContent}>
              <Text style={styles.actionStepTitle}>{step.title}</Text>
              <Text style={styles.actionStepDescription}>{step.description}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.tipCard}>
        <Ionicons name="star-outline" size={24} color="#B45309" />
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>{t.stepContent.actionPlan.tipTitle}</Text>
          <Text style={styles.tipText}>{t.stepContent.actionPlan.tipText}</Text>
        </View>
      </View>

      <CompleteButton onPress={() => handleStepComplete(5)} isLoading={isNavigating}>
        {t.stepContent.actionPlan.button}
      </CompleteButton>
    </View>
  )

  const renderStepContent = () => {
    const steps = [
      renderIntroductionStep,
      renderMethodsStep,
      renderStrategiesStep,
      renderImpactsStep,
      renderAssessmentStep,
      renderActionPlanStep,
    ]
    return steps[currentStep]?.() || null
  }

  const progress = (completedSteps.length / t.steps.length) * 100

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7FEF4" />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t.headerTitle}</Text>
        <LanguageToggle currentLanguage={language} onLanguageChange={setLanguage} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <ProgressBar progress={progress} completedSteps={completedSteps.length} totalSteps={t.steps.length} t={t} />
        <StepNavigation
          steps={t.steps}
          currentStep={currentStep}
          completedSteps={completedSteps}
          onStepPress={setCurrentStep}
        />
        {renderStepContent()}
      </ScrollView>

      {/* Method Modal */}
      <Modal
        visible={showMethodModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowMethodModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedMethod && (
              <>
                <View style={styles.modalHeader}>
                  <View style={styles.modalTitleContainer}>
                    {selectedMethod.iconLibrary === "MaterialCommunityIcons" ? (
                      <MaterialCommunityIcons
                        name={selectedMethod.icon}
                        size={28}
                        color="#16A34A"
                        style={{ marginRight: 12 }}
                      />
                    ) : (
                      <Ionicons name={selectedMethod.icon} size={28} color="#16A34A" style={{ marginRight: 12 }} />
                    )}
                    <Text style={styles.modalTitle}>{selectedMethod.name}</Text>
                  </View>
                  <TouchableOpacity onPress={() => setShowMethodModal(false)} style={styles.modalCloseButton}>
                    <Ionicons name="close" size={24} color="#6B7280" />
                  </TouchableOpacity>
                </View>

                <View style={[styles.modalBadge, { backgroundColor: selectedMethod.color }]}>
                  <Text style={styles.modalBadgeText}>{selectedMethod.role}</Text>
                </View>

                <Text style={styles.modalDescription}>{selectedMethod.description}</Text>

                <Text style={styles.modalSectionTitle}>{t.modal.examples}</Text>
                <Text style={styles.modalExamples}>{selectedMethod.examples.join(", ")}</Text>

                <Text style={styles.modalSectionTitle}>{t.modal.benefits}</Text>
                {selectedMethod.benefits.map((benefit, index) => (
                  <View key={index} style={styles.modalBenefitItem}>
                    <Ionicons name="checkmark-circle" size={16} color="#16A34A" />
                    <Text style={styles.modalBenefitText}>{benefit}</Text>
                  </View>
                ))}
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* Completion Modal */}
      <Modal
        visible={showCompletionModal}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setShowCompletionModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.completionModal}>
            <View style={styles.completionIconContainer}>
              <Ionicons name="checkmark-circle-outline" size={48} color="#16A34A" />
            </View>
            <Text style={styles.completionTitle}>{t.modal.completionTitle}</Text>
            <Text style={styles.completionText}>{t.modal.completionText}</Text>
            <TouchableOpacity
              style={styles.completionButton}
              onPress={() => setShowCompletionModal(false)}
              activeOpacity={0.8}
            >
              <Text style={styles.completionButtonText}>{t.modal.completionButton}</Text>
              <Ionicons name="checkmark" size={20} color="#fff" style={{ marginLeft: 8 }} />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E3FFCE" },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingTop: 20, paddingBottom: 16, backgroundColor: "#E3FFCE" },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#15803D", flex: 1, textAlign: "center", marginHorizontal: 16 },
  backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#15803D", justifyContent: "center", alignItems: "center" },
  languageToggle: { flexDirection: "row", backgroundColor: "#fff", borderRadius: 20, paddingVertical: 4, paddingHorizontal: 6, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 4, alignItems: "center", borderWidth: 1, borderColor: "#E5E7EB" },
  languageButton: { flexDirection: "row", alignItems: "center", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 16, minWidth: 45, justifyContent: "center" },
  activeLanguageButton: { backgroundColor: "#15803D" },
  languageButtonText: { fontSize: 12, fontWeight: "600", color: "#6B7280" },
  activeLanguageButtonText: { color: "#fff" },
  scrollView: { flex: 1 },
  progressContainer: { margin: 16, backgroundColor: "#fff", borderRadius: 12, padding: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2 },
  progressHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  progressTitle: { fontSize: 18, fontWeight: "700", color: "#16A34A" },
  progressBadge: { backgroundColor: "#F3F4F6", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  progressBadgeText: { fontSize: 12, color: "#6B7280", fontWeight: "600" },
  progressBar: { height: 10, backgroundColor: "#E5E7EB", borderRadius: 5, overflow: "hidden" },
  progressFill: { height: "100%", backgroundColor: "#16A34A", borderRadius: 5 },
  stepNavigation: { paddingHorizontal: 16, marginBottom: 16 },
  stepTab: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12, marginRight: 12, borderRadius: 24, backgroundColor: "#fff", borderWidth: 2, borderColor: "#E5E7EB", minWidth: 140 },
  activeStepTab: { backgroundColor: "#16A34A", borderColor: "#16A34A" },
  completedStepTab: { backgroundColor: "#DCFCE7", borderColor: "#16A34A" },
  stepTabText: { fontSize: 11, fontWeight: "600", color: "#6B7280", textAlign: "center" },
  activeStepTabText: { color: "#fff" },
  completedStepTabText: { color: "#16A34A" },
  stepContainer: { margin: 16, backgroundColor: "#fff", borderRadius: 12, padding: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2 },
  stepTitle: { fontSize: 24, fontWeight: "800", color: "#16A34A", marginBottom: 8 },
  stepSubtitle: { fontSize: 18, fontWeight: "600", color: "#374151", marginBottom: 16 },
  description: { fontSize: 16, color: "#6B7280", lineHeight: 24, marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#374151", marginBottom: 12, marginTop: 8 },
  benefitsCard: { backgroundColor: "#F0FDF4", padding: 20, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: "#DCFCE7" },
  benefitItem: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  benefitText: { fontSize: 15, color: "#16A34A", marginLeft: 12, fontWeight: "500", flex: 1 },
  evidenceCard: { backgroundColor: "#EBF8FF", padding: 20, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: "#BEE3F8" },
  evidenceTitle: { fontSize: 18, fontWeight: "700", color: "#0369A1", marginBottom: 12 },
  evidenceText: { fontSize: 15, color: "#0369A1", marginBottom: 12, lineHeight: 22 },
  sources: { fontSize: 13, color: "#6B7280", fontStyle: "italic", marginBottom: 12 },
  weedControlContainer: { marginBottom: 24 },
  weedControlCard: { flexDirection: "row", alignItems: "center", padding: 20, borderRadius: 12, marginBottom: 16, borderWidth: 1, borderColor: "#E5E7EB" },
  weedControlInfo: { flex: 1 },
  weedControlName: { fontSize: 18, fontWeight: "700", color: "#374151", marginBottom: 8 },
  weedControlBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, alignSelf: "flex-start", marginBottom: 8 },
  weedControlBadgeText: { fontSize: 12, color: "#fff", fontWeight: "600" },
  weedControlExamples: { fontSize: 14, color: "#6B7280", lineHeight: 20 },
  strategyCard: { backgroundColor: "#F9FAFB", padding: 16, borderRadius: 12, marginBottom: 16, borderWidth: 1, borderColor: "#E5E7EB" },
  strategyTitle: { fontSize: 17, fontWeight: "700", color: "#16A34A", marginBottom: 8 },
  strategyBadge: { backgroundColor: "#16A34A", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, alignSelf: "flex-start", marginBottom: 12 },
  strategyBadgeText: { fontSize: 12, color: "#fff", fontWeight: "600" },
  strategyDescription: { fontSize: 15, color: "#6B7280", lineHeight: 22, marginBottom: 8 },
  strategyExamples: { fontSize: 14, color: "#6B7280", lineHeight: 20 },
  strategyLabel: { fontWeight: "600", color: "#374151" },
  tipCard: { flexDirection: "row", alignItems: "flex-start", backgroundColor: "#FFFBEB", padding: 20, borderRadius: 12, borderWidth: 1, borderColor: "#FDE68A", marginBottom: 24 },
  tipContent: { flex: 1, marginLeft: 12 },
  tipTitle: { fontSize: 16, fontWeight: "700", color: "#B45309", marginBottom: 8 },
  tipText: { fontSize: 15, color: "#B45309", lineHeight: 22, fontStyle: "italic", marginBottom: 8 },
  mistakesContainer: { marginBottom: 24 },
  mistakeItem: { flexDirection: "row", alignItems: "flex-start", marginBottom: 20, backgroundColor: "#F0F9FF", padding: 16, borderRadius: 12, borderWidth: 1, borderColor: "#BEE3F8" },
  mistakeContent: { flex: 1, marginLeft: 12 },
  mistakeTitle: { fontSize: 16, fontWeight: "700", color: "#0369A1", marginBottom: 4 },
  mistakeDescription: { fontSize: 14, color: "#6B7280", lineHeight: 20 },
  actionStepsContainer: { marginBottom: 24 },
  actionStepCard: { flexDirection: "row", alignItems: "flex-start", borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 12, padding: 20, marginBottom: 16, backgroundColor: "#fff" },
  stepNumberBadge: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#16A34A", justifyContent: "center", alignItems: "center", marginRight: 16 },
  stepNumber: { fontSize: 16, fontWeight: "700", color: "#fff" },
  actionStepContent: { flex: 1 },
  actionStepTitle: { fontSize: 17, fontWeight: "700", color: "#374151", marginBottom: 8 },
  actionStepDescription: { fontSize: 15, color: "#6B7280", lineHeight: 22 },
  completeButton: { backgroundColor: "#16A34A", flexDirection: "row", alignItems: "center", justifyContent: "center", paddingVertical: 16, paddingHorizontal: 24, borderRadius: 12, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  completeButtonText: { fontSize: 17, fontWeight: "700", color: "#fff", marginRight: 8 },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0, 0, 0, 0.6)", justifyContent: "center", alignItems: "center", padding: 20 },
  modalContent: { backgroundColor: "#fff", borderRadius: 16, padding: 24, width: "100%", maxHeight: "80%", shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 12, elevation: 8 },
  modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  modalTitleContainer: { flexDirection: "row", alignItems: "center", flex: 1 },
  modalTitle: { fontSize: 20, fontWeight: "700", color: "#16A34A" },
  modalCloseButton: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#F3F4F6", justifyContent: "center", alignItems: "center" },
  modalBadge: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12, alignSelf: "flex-start", marginBottom: 20 },
  modalBadgeText: { fontSize: 14, color: "#fff", fontWeight: "700" },
  modalDescription: { fontSize: 15, color: "#6B7280", lineHeight: 22, marginBottom: 20 },
  modalSectionTitle: { fontSize: 17, fontWeight: "700", color: "#374151", marginBottom: 12, marginTop: 8 },
  modalExamples: { fontSize: 15, color: "#6B7280", marginBottom: 20, lineHeight: 22 },
  modalBenefitItem: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  modalBenefitText: { fontSize: 15, color: "#374151", marginLeft: 12, flex: 1, lineHeight: 22 },
  completionModal: { backgroundColor: "#fff", borderRadius: 16, padding: 32, alignItems: "center", width: "90%", shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 12, elevation: 8 },
  completionIconContainer: { width: 80, height: 80, borderRadius: 40, backgroundColor: "#DCFCE7", justifyContent: "center", alignItems: "center", marginBottom: 20 },
  completionTitle: { fontSize: 26, fontWeight: "800", color: "#16A34A", marginBottom: 16, textAlign: "center" },
  completionText: { fontSize: 16, color: "#16A34A", textAlign: "center", lineHeight: 24, marginBottom: 24 },
  completionButton: { backgroundColor: "#16A34A", paddingHorizontal: 32, paddingVertical: 16, borderRadius: 12, flexDirection: "row", alignItems: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  completionButtonText: { fontSize: 17, fontWeight: "700", color: "#fff" }
});

