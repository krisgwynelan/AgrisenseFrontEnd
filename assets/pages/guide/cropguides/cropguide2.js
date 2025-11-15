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


// Updated Translation Data with Your Latest 2025 Research
const TRANSLATIONS = {
  en: {
    headerTitle: "Organic Pest & Disease Management",
    progressTitle: "Your Progress",
    complete: "Complete",
    nextUp: "Next Up:",
    tapToContinue: "Tap to continue",
    steps: [
      { title: "Understanding Natural and Integrated Methods", icon: "stats-chart-outline" },
      { title: "Key Components & Techniques", icon: "shield-checkmark-outline" },
      { title: "Implementation & Monitoring", icon: "document-text-outline" },
      { title: "Beginner's Action Steps", icon: "rocket-outline" },
    ],
    strategies: {
      biological: {
        name: "Biological Control",
        examples: ["Ladybugs", "Trichogramma wasps", "Metarhizium anisopliae"],
        effect: "Reduces pest populations by 50–70%",
        description:
          "Introduces natural predators and entomopathogens to suppress pest populations sustainably.",
        benefits: ["Long-term control", "Safe for ecosystem", "Self-regulating"],
      },
      cultural: {
        name: "Cultural Practices",
        examples: ["Crop rotation", "Intercropping", "Timely planting", "Field sanitation"],
        effect: "Disrupts disease cycles by 30–60%",
        description:
          "Alters farming practices to disrupt pest and pathogen life cycles while enhancing soil health.",
        benefits: ["Prevents buildup", "Improves soil fertility", "Reduces disease pressure"],
      },
      mechanical: {
        name: "Mechanical Methods",
        examples: ["Mulching", "Handpicking", "Soil solarization", "Light traps"],
        effect: "Complements biological and organic methods",
        description:
          "Uses physical barriers and manual removal to protect crops without chemical inputs.",
        benefits: ["Immediate effect", "No residues", "Targeted action"],
      },
      biopesticides: {
        name: "Biopesticides",
        examples: ["Neem", "Pyrethrum", "Madre de Cacao", "Makabuhay (Tinospora rumphii)", "Citronella oil"],
        effect: "Provides eco-friendly pest suppression",
        description:
          "Plant-derived or microbial agents that control pests with minimal environmental impact.",
        benefits: ["Biodegradable", "Low toxicity", "Selective targeting"],
      },
      trapPush: {
        name: "Push–Pull & Trap Crops",
        examples: ["Desmodium in maize", "Napier grass along field borders"],
        effect: "Repels stemborers, suppresses weeds",
        description:
          "Uses repellent (push) and attractant (pull) plants to divert pests from main crops.",
        benefits: ["Natural control", "Enhances biodiversity", "Weed suppression"],
      },
      nonPesticidal: {
        name: "Non-Pesticidal Management",
        examples: ["Garlic/onion sprays", "Pheromone traps", "Fermented plant juice (FPJ)"],
        effect: "Promotes sustainable pest control",
        description:
          "Uses homemade botanical repellents and monitoring tools for chemical-free management.",
        benefits: ["Zero chemicals", "Farmer-friendly", "Cost-effective"],
      },
    },
    stepContent: {
      understanding: {
        title: "Understanding Natural and Integrated Methods",
        subtitle: "Benefits of Organic Farming in the Philippines",
        description:
          "Organic pest and disease management reduces chemical dependency and improves farm resilience through natural and integrated strategies.",
        benefits: [
          "20–50% decrease in pest-related problems (PMC)",
          "30–60% reduction in disease occurrences (INNSpub)",
          "50–80% decreased synthetic pesticide use (HHRA)",
          "Up to 17% higher yields in organic rice (IJASEIT)",
        ],
        sources: [
          "References:",
          "PMC. Organic pest control efficacy in diversified systems.",
          "INNSpub. Crop rotation and pathogen suppression studies.",
          "HHRA. Pesticide reduction in organic transitions.",
          "IJASEIT. Organic vs. conventional rice yield comparison in the Philippines.",
        ],
        button: "Explore Key Techniques",
      },
      strategies: {
        title: "Key Components and Techniques",
        subtitle: "Core Strategies for Effective Management",
        description: "Integrated Pest Management (IPM) emphasizes prevention, observation, and targeted suppression of pests and diseases.",
        source: [
          "Reference:",
          "Raupp, M. J. (2022). Organic insect management in arboriculture: Theory, practices and pesticides. TCI Magazine.",
        ],
        button: "Ready to Implement",
      },
      implementation: {
        title: "Implementation and Monitoring",
        subtitle: "Steps to Begin + Modern Innovations",
        steps: [
          {
            title: "Understand Local Pests",
            description: "Learn the life cycles of common pests and select resistant crop varieties.",
            icon: "book-outline",
          },
          {
            title: "Set Up Monitoring Tools",
            description: "Utilize traps, crop scouts, or IoT devices for early detection.",
            icon: "eye-outline",
          },
          {
            title: "Implement Crop Strategies",
            description: "Rotate or intercrop repellent or trap plants (e.g., marigolds, Desmodium).",
            icon: "leaf-outline",
          },
          {
            title: "Use Biopesticides Judiciously",
            description: "Apply natural pest control agents only when necessary.",
            icon: "water-outline",
          },
          {
            title: "Track Results",
            description: "Monitor pest levels, crop yields, and soil health annually.",
            icon: "analytics-outline",
          },
        ],
        innovation: "IoT-enabled devices such as light traps and ozone sterilizers facilitate real-time monitoring of pest and disease activity.",
        source: [
          "References:",
          "Rai, G. (2025). Organic pest and disease management strategies. In Principles of organic horticulture for sustainable farming (pp. 157–188). Golden Leaf Publisher.",
          "Wang, C., et al. (2024). IoT-based system of prevention and control for crop diseases and insect pests. Frontiers in Plant Science, 15.",
          "Push–pull agricultural pest management. (n.d.). Wikipedia.",
        ],
        button: "Show Beginner Plan",
      },
      beginnerPlan: {
        title: "Action Plan for Beginners",
        subtitle: "Practical Steps to Start Today",
        steps: [
          {
            title: "Identify common pests and diseases in your area",
            description: "Learn local threats and their symptoms",
          },
          {
            title: "Select 2–3 natural predators or biopesticides",
            description: "Choose proven, accessible options",
          },
          {
            title: "Include trap or repellent plants in your crop layout",
            description: "Use marigolds, Desmodium, or Napier grass",
          },
          {
            title: "Monitor crops weekly for signs of pests or disease",
            description: "Early detection prevents outbreaks",
          },
          {
            title: "Rotate or intercrop annually to maintain soil and crop health",
            description: "Break pest cycles through diversity",
          },
          {
            title: "Consider low-tech IoT tools for real-time monitoring if resources allow",
            description: "Use affordable sensors or smart traps",
          },
        ],
        principle: "Guiding Principle: “Prevention is better than cure — work with nature, not against it.”",
        button: "I'm Ready to Start!",
      },
    },
    modal: {
      examples: "Examples:",
      benefits: "Benefits:",
      effect: "Effectiveness:",
      completionTitle: "Guide Complete!",
      completionText:
        "You've mastered organic pest and disease management. Your farm is now more resilient, sustainable, and productive!",
      completionButton: "Excellent!",
    },
  },
  tl: {
    headerTitle: "Pamamahala ng Organikong Peste at Sakit",
    progressTitle: "Inyong Progreso",
    complete: "Tapos na",
    nextUp: "Susunod:",
    tapToContinue: "Pindutin para magpatuloy",
    steps: [
      { title: "Pag-unawa sa Likas at Pinagsamang Paraan", icon: "stats-chart-outline" },
      { title: "Mga Pangunahing Komponente at Teknik", icon: "shield-checkmark-outline" },
      { title: "Pagpapatupad at Pagsubaybay", icon: "document-text-outline" },
      { title: "Plano ng Aksyon para sa Nagsisimula", icon: "rocket-outline" },
    ],
    strategies: {
      biological: {
        name: "Biological Control",
        examples: ["Ladybugs", "Trichogramma wasps", "Metarhizium anisopliae"],
        effect: "Binabawasan ang peste ng 50–70%",
        description:
          "Gumagamit ng natural na mandaragit at entomopathogen para kontrolin ang peste nang matagal.",
        benefits: ["Pangmatagalan", "Ligtas sa kalikasan", "Self-regulating"],
      },
      cultural: {
        name: "Cultural Practices",
        examples: ["Pag-ikot ng pananim", "Intercropping", "Tamang oras ng pagtatanim", "Kaligtasan sa bukid"],
        effect: "Pinuputol ang cycle ng sakit ng 30–60%",
        description:
          "Binabago ang gawi sa pagsasaka para hadlangan ang peste at sakit habang pinapabuti ang lupa.",
        benefits: ["Pumipigil sa pagdami", "Pinapabuti ang lupa", "Binabawasan ang sakit"],
      },
      mechanical: {
        name: "Mechanical Methods",
        examples: ["Mulching", "Handpicking", "Soil solarization", "Light traps"],
        effect: "Tumutulong sa biological at organic na paraan",
        description:
          "Gumagamit ng pisikal na paraan para protektahan ang pananim nang walang kemikal.",
        benefits: ["Agaran", "Walang residue", "Tumpak"],
      },
      biopesticides: {
        name: "Biopesticides",
        examples: ["Neem", "Pyrethrum", "Madre de Cacao", "Makabuhay (Tinospora rumphii)", "Citronella oil"],
        effect: "Ligtas sa kapaligiran na pagsupil sa peste",
        description:
          "Mga ahente mula sa halaman o mikrobyo na may kaunting epekto sa kapaligiran.",
        benefits: ["Nabubulok", "Mababang toxicity", "Piling target"],
      },
      trapPush: {
        name: "Push–Pull at Trap Crops",
        examples: ["Desmodium sa mais", "Napier grass sa gilid ng bukid"],
        effect: "Tumatakot sa stemborers, pinipigilan ang damo",
        description:
          "Gumagamit ng panlaban (push) at pang-akit (pull) na halaman para ilayo ang peste.",
        benefits: ["Natural na kontrol", "Pinapabuti ang biodiversity", "Pinipigilan ang damo"],
      },
      nonPesticidal: {
        name: "Non-Pesticidal Management",
        examples: ["Garlic/onion sprays", "Pheromone traps", "Fermented plant juice (FPJ)"],
        effect: "Nagpo-promote ng sustainable na kontrol",
        description:
          "Gumagamit ng homemade repellents at monitoring tools nang walang pestisidyo.",
        benefits: ["Walang kemikal", "Madali sa magsasaka", "Matipid"],
      },
    },
    stepContent: {
      understanding: {
        title: "Pag-unawa sa Likas at Pinagsamang Paraan",
        subtitle: "Mga Benepisyo ng Organic Farming sa Pilipinas",
        description:
          "Ang pamamahala ng peste at sakit sa organikong paraan ay binabawasan ang kemikal at pinapataas ang katatagan ng bukid.",
        benefits: [
          "20–50% na pagbaba sa problema sa peste (PMC)",
          "30–60% na pagbawas sa sakit (INNSpub)",
          "50–80% na nabawas na synthetic pesticide (HHRA)",
          "Hanggang 17% na mas mataas na ani sa organikong palay (IJASEIT)",
        ],
        sources: [
          "Mga Sanggunian:",
          "PMC. Epektibong organikong pest control.",
          "INNSpub. Pag-aaral sa crop rotation at sakit.",
          "HHRA. Pagbawas ng pestisidyo sa organikong pagsasaka.",
          "IJASEIT. Paghahambing ng ani ng organiko at conventional na palay sa Pilipinas.",
        ],
        button: "Tuklasin ang Mga Teknik",
      },
      strategies: {
        title: "Mga Pangunahing Komponente at Teknik",
        subtitle: "Mga Core na Estratihiya",
        description: "Binibigyang-diin ng IPM ang pag-iwas, pagsubaybay, at targeted suppression.",
        source: [
          "Sanggunian:",
          "Raupp, M. J. (2022). Organic insect management in arboriculture: Theory, practices and pesticides. TCI Magazine.",
        ],
        button: "Handa na Magpatupad",
      },
      implementation: {
        title: "Pagpapatupad at Pagsubaybay",
        subtitle: "Mga Hakbang + Makabagong Teknolohiya",
        steps: [
          {
            title: "Unawain ang Lokal na Peste",
            description: "Alamin ang life cycle ng peste at pumili ng resistant varieties.",
            icon: "book-outline",
          },
          {
            title: "Maglagay ng Monitoring Tools",
            description: "Gumamit ng traps, scouts, o IoT devices para sa maagang pagtukoy.",
            icon: "eye-outline",
          },
          {
            title: "Magpatupad ng Crop Strategies",
            description: "Mag-rotate o mag-intercrop ng repellent o trap plants (hal. marigolds, Desmodium).",
            icon: "leaf-outline",
          },
          {
            title: "Gamitin ang Biopesticides nang Maingat",
            description: "Ilapat lamang kapag kinakailangan.",
            icon: "water-outline",
          },
          {
            title: "Subaybayan ang Resulta",
            description: "Itala ang antas ng peste, ani, at kalusugan ng lupa taun-taon.",
            icon: "analytics-outline",
          },
        ],
        innovation: "Ang mga IoT device tulad ng light traps at ozone sterilizers ay nagbibigay-daan sa real-time monitoring ng aktibidad ng peste at sakit.",
        source: [
          "Mga Sanggunian:",
          "Rai, G. (2025). Organic pest and disease management strategies. In Principles of organic horticulture for sustainable farming (pp. 157–188). Golden Leaf Publisher.",
          "Wang, C., et al. (2024). IoT-based system of prevention and control for crop diseases and insect pests. Frontiers in Plant Science, 15.",
          "Push–pull agricultural pest management. (n.d.). Wikipedia.",
        ],
        button: "Ipakita ang Plano para sa Nagsisimula",
      },
      beginnerPlan: {
        title: "Plano ng Aksyon para sa Nagsisimula",
        subtitle: "Praktikal na Hakbang Simula Ngayon",
        steps: [
          {
            title: "Kilalanin ang karaniwang peste at sakit sa lugar",
            description: "Alamin ang lokal na banta at kanilang sintomas",
          },
          {
            title: "Pumili ng 2–3 natural predators o biopesticides",
            description: "Pumili ng napatunayan at madaling makuha",
          },
          {
            title: "Isama ang trap o repellent plants sa layout ng pananim",
            description: "Gumamit ng marigolds, Desmodium, o Napier grass",
          },
          {
            title: "Subaybayan ang pananim lingguhan",
            description: "Maagang pagtukoy ay pumipigil sa outbreak",
          },
          {
            title: "Mag-rotate o intercrop taun-taon",
            description: "Putulin ang cycle ng peste sa pamamagitan ng diversity",
          },
          {
            title: "Gumamit ng low-tech IoT tools kung kaya",
            description: "Gumamit ng abot-kayang sensors o smart traps",
          },
        ],
        principle: "Patnubay: “Mas mabuti ang pag-iwas kaysa gamot — makipagtulungan sa kalikasan, hindi laban dito.”",
        button: "Handa na Akong Magsimula!",
      },
    },
    modal: {
      examples: "Mga Halimbawa:",
      benefits: "Mga Benepisyo:",
      effect: "Epektibidad:",
      completionTitle: "Tapos na ang Gabay!",
      completionText:
        "Natutunan ninyo ang pamamahala ng organikong peste at sakit. Mas matibay, sustainable, at produktibo na ang inyong bukid!",
      completionButton: "Napakahusay!",
    },
  },
}


// Strategy Colors (unchanged)
const STRATEGY_GROUPS = {
  biological: { color: "#16A34A", bgColor: "#DCFCE7", icon: "ladybug" },
  cultural: { color: "#059669", bgColor: "#A7F3D0", icon: "recycle" },
  mechanical: { color: "#DC2626", bgColor: "#FEE2E2", icon: "wrench" },
  biopesticides: { color: "#7C3AED", bgColor: "#EDE9FE", icon: "flower-pollen" },
  trapPush: { color: "#EA580C", bgColor: "#FED7AA", icon: "bee-flower" },
  nonPesticidal: { color: "#0891B2", bgColor: "#CFFAFE", icon: "target" },
}


// Language Toggle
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


// Progress Bar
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


// Step Navigation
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


// Strategy Card
const StrategyCard = ({ strategyKey, strategy, onPress, t, interactive = false }) => (
  <TouchableOpacity
    style={[styles.strategyCard, { backgroundColor: strategy.bgColor }]}
    onPress={interactive ? () => onPress(strategyKey) : undefined}
    activeOpacity={interactive ? 0.7 : 1}
    disabled={!interactive}
  >
    <MaterialCommunityIcons name={strategy.icon} size={36} color="#374151" style={{ marginRight: 16 }} />
    <View style={styles.strategyInfo}>
      <Text style={styles.strategyName}>{t.strategies[strategyKey].name}</Text>
      <View style={[styles.strategyBadge, { backgroundColor: strategy.color }]}>
        <Text style={styles.strategyBadgeText}>{t.strategies[strategyKey].effect}</Text>
      </View>
      <Text style={styles.strategyExamples}>
        {t.modal.examples} {t.strategies[strategyKey].examples.join(", ")}
      </Text>
    </View>
    {interactive && <Ionicons name="chevron-forward" size={20} color={strategy.color} />}
  </TouchableOpacity>
)


// Complete Button
const CompleteButton = ({ onPress, children, isLoading = false }) => (
  <TouchableOpacity style={styles.completeButton} onPress={onPress} disabled={isLoading} activeOpacity={0.8}>
    <Text style={styles.completeButtonText}>{children}</Text>
    <Ionicons name="chevron-forward" size={20} color="#fff" />
  </TouchableOpacity>
)


// Main Component
export default function PestManagementGuide() {
  const navigation = useNavigation()
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState([])
  const [selectedStrategy, setSelectedStrategy] = useState(null)
  const [showStrategyModal, setShowStrategyModal] = useState(false)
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


  const handleStrategyPress = (strategyKey) => {
    setSelectedStrategy({
      ...STRATEGY_GROUPS[strategyKey],
      ...t.strategies[strategyKey],
      key: strategyKey,
    })
    setShowStrategyModal(true)
  }


  const renderUnderstandingStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.understanding.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.understanding.subtitle}</Text>
      <Text style={styles.description}>{t.stepContent.understanding.description}</Text>


      <View style={styles.benefitsCard}>
        {t.stepContent.understanding.benefits.map((benefit, index) => (
          <View key={index} style={styles.benefitItem}>
            <Ionicons name="checkmark-circle" size={18} color="#16A34A" />
            <Text style={styles.benefitText}>{benefit}</Text>
          </View>
        ))}
      </View>


      <View style={styles.sourcesCard}>
        {t.stepContent.understanding.sources.map((line, i) => (
          <Text key={i} style={styles.sourceLine}>
            {line}
          </Text>
        ))}
      </View>


      <CompleteButton onPress={() => handleStepComplete(0)} isLoading={isNavigating}>
        {t.stepContent.understanding.button}
      </CompleteButton>
    </View>
  )


  const renderStrategiesStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.strategies.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.strategies.subtitle}</Text>
      <Text style={styles.description}>{t.stepContent.strategies.description}</Text>


      <View style={styles.strategiesContainer}>
        {Object.entries(STRATEGY_GROUPS).map(([key, strategy]) => (
          <StrategyCard
            key={key}
            strategyKey={key}
            strategy={strategy}
            onPress={handleStrategyPress}
            t={t}
            interactive={true}
          />
        ))}
      </View>


      <View style={styles.sourcesCard}>
        {t.stepContent.strategies.source.map((line, i) => (
          <Text key={i} style={styles.sourceLine}>
            {line}
          </Text>
        ))}
      </View>


      <CompleteButton onPress={() => handleStepComplete(1)} isLoading={isNavigating}>
        {t.stepContent.strategies.button}
      </CompleteButton>
    </View>
  )


  const renderImplementationStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.implementation.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.implementation.subtitle}</Text>


      <View style={styles.implementationSteps}>
        {t.stepContent.implementation.steps.map((step, index) => (
          <View key={index} style={styles.implementationItem}>
            <View style={styles.implementationIconContainer}>
              <Ionicons name={step.icon} size={24} color="#16A34A" />
            </View>
            <View style={styles.implementationContent}>
              <Text style={styles.implementationTitle}>{step.title}</Text>
              <Text style={styles.implementationDescription}>{step.description}</Text>
            </View>
          </View>
        ))}
      </View>


      <Text style={styles.innovationText}>{t.stepContent.implementation.innovation}</Text>


      <View style={styles.sourcesCard}>
        {t.stepContent.implementation.source.map((line, i) => (
          <Text key={i} style={styles.sourceLine}>
            {line}
          </Text>
        ))}
      </View>


      <CompleteButton onPress={() => handleStepComplete(2)} isLoading={isNavigating}>
        {t.stepContent.implementation.button}
      </CompleteButton>
    </View>
  )


  const renderBeginnerPlanStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.beginnerPlan.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.beginnerPlan.subtitle}</Text>


      <View style={styles.actionStepsContainer}>
        {t.stepContent.beginnerPlan.steps.map((step, index) => (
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


      <View style={styles.principleCard}>
        <Text style={styles.principleText}>{t.stepContent.beginnerPlan.principle}</Text>
      </View>


      <CompleteButton onPress={() => handleStepComplete(3)} isLoading={isNavigating}>
        {t.stepContent.beginnerPlan.button}
      </CompleteButton>
    </View>
  )


  const renderStepContent = () => {
    const steps = [renderUnderstandingStep, renderStrategiesStep, renderImplementationStep, renderBeginnerPlanStep]
    return steps[currentStep]?.() || null
  }


  const progress = (completedSteps.length / t.steps.length) * 100


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F0FDF4" />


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


      {/* Strategy Modal */}
      <Modal
        visible={showStrategyModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowStrategyModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedStrategy && (
              <>
                <View style={styles.modalHeader}>
                  <View style={styles.modalTitleContainer}>
                    <MaterialCommunityIcons name={selectedStrategy.icon} size={28} color="#16A34A" style={{ marginRight: 12 }} />
                    <Text style={styles.modalTitle}>{selectedStrategy.name}</Text>
                  </View>
                  <TouchableOpacity onPress={() => setShowStrategyModal(false)} style={styles.modalCloseButton}>
                    <Ionicons name="close" size={24} color="#6B7280" />
                  </TouchableOpacity>
                </View>
                <View style={[styles.modalBadge, { backgroundColor: selectedStrategy.color }]}>
                  <Text style={styles.modalBadgeText}>{selectedStrategy.effect}</Text>
                </View>
                <Text style={styles.modalDescription}>{selectedStrategy.description}</Text>
                <Text style={styles.modalSectionTitle}>{t.modal.examples}</Text>
                <Text style={styles.modalExamples}>{selectedStrategy.examples.join(", ")}</Text>
                <Text style={styles.modalSectionTitle}>{t.modal.benefits}</Text>
                {selectedStrategy.benefits.map((benefit, index) => (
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
              <Ionicons name="shield-checkmark-outline" size={48} color="#16A34A" />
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


// Styles (unchanged)
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E3FFCE" },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingTop: 20, paddingBottom: 16, backgroundColor: "#E3FFCE" },
  headerTitle: { fontSize: 16, fontWeight: "700", color: "#4A6B3E", flex: 1, textAlign: "center", marginHorizontal: 16 },
  backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#4A6B3E", justifyContent: "center", alignItems: "center" },
  languageToggle: { flexDirection: "row", backgroundColor: "#fff", borderRadius: 20, paddingVertical: 4, paddingHorizontal: 6, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 4, alignItems: "center", borderWidth: 1, borderColor: "#E5E7EB" },
  languageButton: { flexDirection: "row", alignItems: "center", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 16, minWidth: 45, justifyContent: "center" },
  activeLanguageButton: { backgroundColor: "#4A6B3E" },
  languageButtonText: { fontSize: 12, fontWeight: "600", color: "#6B7280", marginLeft: 2 },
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
  stepTab: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12, marginRight: 12, borderRadius: 24, backgroundColor: "#fff", borderWidth: 2, borderColor: "#E5E7EB", minWidth: 160 },
  activeStepTab: { backgroundColor: "#16A34A", borderColor: "#16A34A" },
  completedStepTab: { backgroundColor: "#DCFCE7", borderColor: "#16A34A" },
  stepTabText: { fontSize: 11, fontWeight: "600", color: "#6B7280", textAlign: "center" },
  activeStepTabText: { color: "#fff" },
  completedStepTabText: { color: "#16A34A" },
  stepContainer: { margin: 16, backgroundColor: "#fff", borderRadius: 12, padding: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2 },
  stepTitle: { fontSize: 24, fontWeight: "800", color: "#16A34A", marginBottom: 8 },
  stepSubtitle: { fontSize: 18, fontWeight: "600", color: "#374151", marginBottom: 16 },
  description: { fontSize: 16, color: "#6B7280", lineHeight: 24, marginBottom: 20 },
  benefitsCard: { backgroundColor: "#F0FDF4", padding: 20, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: "#DCFCE7" },
  benefitItem: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  benefitText: { fontSize: 15, color: "#16A34A", marginLeft: 12, fontWeight: "500", flex: 1 },
  sourcesCard: { backgroundColor: "#EFF6FF", padding: 16, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: "#DBEAFE" },
  sourceLine: { fontSize: 13, color: "#1E40AF", lineHeight: 20, fontStyle: "italic" },
  strategiesContainer: { marginBottom: 24 },
  strategyCard: { flexDirection: "row", alignItems: "center", padding: 20, borderRadius: 12, marginBottom: 16, borderWidth: 1, borderColor: "#E5E7EB" },
  strategyInfo: { flex: 1 },
  strategyName: { fontSize: 18, fontWeight: "700", color: "#374151", marginBottom: 8 },
  strategyBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, alignSelf: "flex-start", marginBottom: 8 },
  strategyBadgeText: { fontSize: 12, color: "#fff", fontWeight: "600" },
  strategyExamples: { fontSize: 14, color: "#6B7280", lineHeight: 20 },
  implementationSteps: { marginBottom: 24 },
  implementationItem: { flexDirection: "row", alignItems: "flex-start", marginBottom: 20, backgroundColor: "#F9FAFB", padding: 16, borderRadius: 12, borderWidth: 1, borderColor: "#E5E7EB" },
  implementationIconContainer: { width: 48, height: 48, borderRadius: 24, backgroundColor: "#DCFCE7", justifyContent: "center", alignItems: "center", marginRight: 16 },
  implementationContent: { flex: 1 },
  implementationTitle: { fontSize: 16, fontWeight: "700", color: "#374151", marginBottom: 8 },
  implementationDescription: { fontSize: 14, color: "#6B7280", lineHeight: 20 },
  innovationText: { fontSize: 15, color: "#374151", lineHeight: 22, marginBottom: 16, fontStyle: "italic" },
  actionStepsContainer: { marginBottom: 24 },
  actionStepCard: { flexDirection: "row", alignItems: "flex-start", borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 12, padding: 20, marginBottom: 16, backgroundColor: "#fff" },
  stepNumberBadge: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#16A34A", justifyContent: "center", alignItems: "center", marginRight: 16 },
  stepNumber: { fontSize: 16, fontWeight: "700", color: "#fff" },
  actionStepContent: { flex: 1 },
  actionStepTitle: { fontSize: 17, fontWeight: "700", color: "#374151", marginBottom: 8 },
  actionStepDescription: { fontSize: 15, color: "#6B7280", lineHeight: 22 },
  principleCard: { backgroundColor: "#F0FDF4", padding: 20, borderRadius: 12, marginBottom: 24, borderWidth: 1, borderColor: "#DCFCE7", alignItems: "center" },
  principleText: { fontSize: 15, fontStyle: "italic", color: "#16A34A", textAlign: "center", lineHeight: 22, fontWeight: "500" },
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
  completionButtonText: { fontSize: 17, fontWeight: "700", color: "#fff" },
})

