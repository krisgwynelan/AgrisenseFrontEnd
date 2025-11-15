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
import { Ionicons } from "@expo/vector-icons"
import { useNavigation } from "@react-navigation/native"


// Updated Translation data with the new provided content
const TRANSLATIONS = {
  en: {
    headerTitle: "Companion Planting Techniques",
    progressTitle: "Your Progress",
    complete: "Complete",
    nextUp: "Next Up:",
    tapToContinue: "Tap to continue →",
    steps: [
      { title: "Understanding the Benefits" },
      { title: "Proven Pairings and Crop Partnerships" },
      { title: "Companion Planting Table" },
      { title: "Seasonal Implementation Strategy" },
      { title: "Monitoring, Adaptation, and Measurement" },
      { title: "Beginner Action Steps" },
    ],
    companionPairs: {
      threeSisters: {
        name: "Corn + Mungbean",
        plants: ["Corn", "Mungbean"],
        benefits: "Shade + Nitrogen fixation",
        description:
          "Corn provides partial shade for mungbean; mungbean fixes nitrogen, enriching the soil. Common in upland farms in Bukidnon and Davao del Norte.",
        tips: [
          "Plant corn first, then mungbean 2 weeks later",
          "Ensure spacing for sunlight and airflow",
          "Harvest mungbean before corn matures",
        ],
      },
      ricePeanut: {
        name: "Rice + Peanut",
        plants: ["Rice", "Peanut"],
        benefits: "Soil fertility + Pest reduction",
        description:
          "Peanut improves soil fertility during rice fallow periods, reduces pest incidence, and increases overall yield. Practiced in North Cotabato and Maguindanao.",
        tips: [
          "Plant peanut after rice harvest",
          "Use short-duration peanut varieties",
          "Rotate annually to prevent disease",
        ],
      },
      tomatoEggplant: {
        name: "Tomato + Eggplant",
        plants: ["Tomato", "Eggplant"],
        benefits: "Space efficiency + Pest control",
        description:
          "Tomato + Eggplant maximizes space and shares pollinators; interplanting garlic or onions reduces fruit borer attacks. Common in backyard gardens and small farms in Davao and Bukidnon.",
        tips: [
          "Alternate rows of tomato and eggplant",
          "Plant garlic/onion as border or inter-row",
          "Harvest garlic early to free space",
        ],
      },
      cabbageOkra: {
        name: "Cabbage + Okra",
        plants: ["Cabbage", "Okra"],
        benefits: "Shade + Wind protection",
        description:
          "Okra provides partial shade for cabbage seedlings, reducing wind stress. Observed in South Cotabato and Davao del Sur.",
        tips: [
          "Plant okra 2–3 weeks before cabbage",
          "Space okra to allow filtered light",
          "Use okra pods early to reduce shading",
        ],
      },
      ampalayaPeanut: {
        name: "Ampalaya (Bitter Gourd) + Peanut",
        plants: ["Ampalaya", "Peanut"],
        benefits: "Nitrogen boost + Vertical support",
        description:
          "Peanut improves nitrogen availability, while ampalaya vines climb supports. Practiced in Mindanao smallholder farms.",
        tips: [
          "Set up trellis before planting ampalaya",
          "Sow peanut between trellis rows",
          "Harvest peanut before ampalaya spreads",
        ],
      },
      leafyGarlic: {
        name: "Leafy Vegetables (Lettuce, Kangkong) + Garlic/Onion",
        plants: ["Lettuce", "Kangkong", "Garlic", "Onion"],
        benefits: "Repels aphids + Leaf miners",
        description:
          "Garlic or onion repels aphids and leaf miners, improving leafy vegetable growth. Applied in urban gardens and small farms throughout Mindanao.",
        tips: [
          "Plant garlic/onion every 3–4 rows of greens",
          "Use green onions for faster effect",
          "Replant garlic bulbs seasonally",
        ],
      },
    },
    stepContent: {
      whyUse: {
        title: "Understanding the Benefits",
        subtitle: "Why Practice Companion Planting?",
        description:
          "Companion planting provides multiple advantages, including pest control, attraction of beneficial insects, soil health enhancement, and structural support with microclimate regulation.",
        benefits: [
          "Pest Control – Disrupts pest activity, masks crop scents, and allows for trap crops.",
          "Attraction of Beneficial Insects – Encourages pollinators and natural predators to support crop health.",
          "Soil Health – Enhances nitrogen fixation, improves nutrient cycling, and conserves soil moisture.",
          "Structural Support and Microclimate Regulation – Provides shade, supports climbing plants, and moderates field temperature.",
        ],
        sources:
          "References: Organic pest and disease management strategies. In Principles of organic horticulture for sustainable farming (pp. 157–188). Golden Leaf Publisher.",
        button: "Explore Proven Pairings",
      },
      pairings: {
        title: "Proven Pairings and Crop Partnerships",
        subtitle: "Effective Strategies in the Philippines",
        description:
          "The following examples illustrate effective companion planting strategies in the Philippines:",
        tip: "Tip: Incorporate herbs and flowering plants near crops to disrupt pest activity and support pollinator populations.",
        button: "View Companion Table",
      },
      planningTable: {
        title: "Companion Planting Table",
        subtitle: "Key Pairings and Benefits",
        description: "Use this table to plan effective companion combinations:",
        tableTitle: "Companion Planting Guide",
        pairs: [
          { pairing: "Corn–Beans–Squash", benefit: "Structural support + Nitrogen fixation + Weed suppression" },
          { pairing: "Tomatoes + Basil", benefit: "Pest resistance + Improved flavor + Pollinator attraction" },
          { pairing: "Carrots + Onions", benefit: "Pest masking + Complementary root depth" },
          { pairing: "Cabbage + Dill", benefit: "Attracts predatory insects" },
          { pairing: "Cucumbers + Radishes", benefit: "Trap pests + Improve soil structure" },
          { pairing: "Marigolds + Vegetables", benefit: "Repel nematodes/pests + Attract beneficial insects" },
        ],
        sources:
          "References: MasterClass. (2021). Complete companion planting guide. https://www.masterclass.com/articles/complete-companion-planting-guide",
        button: "Plan Seasonal Strategy",
      },
      seasonal: {
        title: "Seasonal Implementation Strategy",
        subtitle: "Multi-Year Rotation for Sustainability",
        description:
          "A multi-year companion planting rotation enhances pest control, balances nutrients, and promotes biodiversity:",
        tableTitle: "4-Year Companion Rotation Plan",
        years: [
          { year: 1, planting: "Corn with Mungbean and Squash (Three Sisters)", function: "" },
          { year: 2, planting: "Tomato with Balanoi and Ahito", function: "" },
          { year: 3, planting: "Carrot and Onion beds with Lettuce and Cabbage interplanted with Dill", function: "" },
          { year: 4, planting: "Cucumber with trap Radish and Chives along the borders", function: "" },
        ],
        button: "Learn Monitoring Practices",
      },
      monitoring: {
        title: "Monitoring, Adaptation, and Measurement",
        subtitle: "Track and Optimize Your System",
        aspects: [
          {
            title: "Track pest damage and incidence across companion plant pairings",
            description: "Identify which combinations reduce pest pressure most effectively",
            icon: "bug-outline",
          },
          {
            title: "Observe beneficial insect activity",
            description: "Monitor ladybugs, lacewings, and other natural predators",
            icon: "flower-outline",
          },
          {
            title: "Measure yield and quality improvements",
            description: "Note flavor enhancement (e.g., tomato–basil) and overall productivity",
            icon: "analytics-outline",
          },
          {
            title: "Rotate plant families annually",
            description: "Prevent allelopathic effects and reduce pest buildup",
            icon: "refresh-outline",
          },
        ],
        button: "Beginner Action Steps",
      },
      beginnerSteps: {
        title: "Beginner Action Steps",
        subtitle: "Start Your Companion Planting Journey",
        steps: [
          {
            title: "Create a garden map with crop groupings and companion pairings",
            description: "Visualize layout and rotation zones",
          },
          {
            title: "Select 3–5 companion plant combinations",
            description: "Choose based on local climate, soil, and seed availability",
          },
          {
            title: "Include pollinator-friendly flowers and herbs in each bed",
            description: "Add marigolds, dill, basil, or nasturtiums",
          },
          {
            title: "Record seasonal outcomes and observations",
            description: "Track pest levels, yield, and plant health",
          },
          {
            title: "Adjust pairings in subsequent seasons based on results",
            description: "Refine your system using real-world data",
          },
        ],
        button: "I'm Ready to Plant!",
      },
    },
    modal: {
      plants: "Plants:",
      benefits: "Benefits:",
      tips: "Tips:",
      completionTitle: "Guide Complete!",
      completionText:
        "You've mastered companion planting! Your farm will be more resilient, productive, and sustainable.",
      completionButton: "Well Done!",
    },
  },
  tl: {
    headerTitle: "Mga Teknik sa Companion Planting",
    progressTitle: "Inyong Progreso",
    complete: "Tapos na",
    nextUp: "Susunod:",
    tapToContinue: "Pindutin para magpatuloy →",
    steps: [
      { title: "Pag-unawa sa mga Benepisyo" },
      { title: "Napatunayang mga Pairing at Pakikipagtulungan sa Pananim" },
      { title: "Talahanayan ng Companion Planting" },
      { title: "Estratehiya sa Pagpapatupad sa Panahon" },
      { title: "Pagmamanman, Pag-aangkop, at Pagsukat" },
      { title: "Mga Hakbang para sa Baguhan" },
    ],
    companionPairs: {
      threeSisters: {
        name: "Mais + Munggo",
        plants: ["Mais", "Munggo"],
        benefits: "Lilim + Nitrogen fixation",
        description:
          "Ang mais ay nagbibigay ng bahagyang lilim para sa munggo; ang munggo ay nagfi-fix ng nitrogen. Karaniwan sa Bukidnon at Davao del Norte.",
        tips: [
          "Itanim muna ang mais, munggo pagkatapos ng 2 linggo",
          "Siguraduhing may espasyo para sa araw",
          "Anihin ang munggo bago matanda ang mais",
        ],
      },
      ricePeanut: {
        name: "Palay + Mani",
        plants: ["Palay", "Mani"],
        benefits: "Pagpapabuti ng lupa + Pagbawas ng peste",
        description:
          "Pinapabuti ng mani ang fertility ng lupa sa panahon ng fallow ng palay, binabawasan ang peste. Ginagawa sa North Cotabato at Maguindanao.",
        tips: [
          "Itanim ang mani pagkatapos ng ani ng palay",
          "Gumamit ng maikling uri ng mani",
          "I-rotate taun-taon",
        ],
      },
      tomatoEggplant: {
        name: "Kamatis + Talong",
        plants: ["Kamatis", "Talong"],
        benefits: "Paggamit ng espasyo + Pest control",
        description:
          "Pinakikinabangan ang espasyo at pollinators; ang bawang o sibuyas ay nagtataboy ng fruit borer. Karaniwan sa Davao at Bukidnon.",
        tips: [
          "Mag-alternate ng rows ng kamatis at talong",
          "Itanim ang bawang bilang border",
          "Anihin ang bawang nang maaga",
        ],
      },
      cabbageOkra: {
        name: "Repolyo + Okra",
        plants: ["Repolyo", "Okra"],
        benefits: "Lilim + Proteksyon sa hangin",
        description:
          "Ang okra ay nagbibigay ng bahagyang lilim sa mga seedling ng repolyo. Nakikita sa South Cotabato at Davao del Sur.",
        tips: [
          "Itanim ang okra 2–3 linggo bago ang repolyo",
          "Maglagay ng espasyo para sa liwanag",
          "Gamitin ang okra nang maaga",
        ],
      },
      ampalayaPeanut: {
        name: "Ampalaya + Mani",
        plants: ["Ampalaya", "Mani"],
        benefits: "Nitrogen + Vertical support",
        description:
          "Pinapahusay ng mani ang nitrogen, habang umaakyat ang ampalaya sa trellis. Ginagawa sa maliliit na bukirin sa Mindanao.",
        tips: [
          "Maglagay ng trellis bago magtanim",
          "Itanim ang mani sa pagitan ng trellis",
          "Anihin ang mani bago kumalat ang ampalaya",
        ],
      },
      leafyGarlic: {
        name: "Mga Gulay na Madahon (Lettuce, Kangkong) + Bawang/Sibuyas",
        plants: ["Lettuce", "Kangkong", "Bawang", "Sibuyas"],
        benefits: "Nagtataboy ng aphids + Leaf miners",
        description:
          "Ang bawang o sibuyas ay nagtataboy ng aphids at leaf miners. Ginagamit sa urban gardens sa buong Mindanao.",
        tips: [
          "Itanim ang bawang tuwing 3–4 na hanay",
          "Gumamit ng green onions para sa mabilis na epekto",
          "Itanim ulit ang bawang bawat season",
        ],
      },
    },
    stepContent: {
      whyUse: {
        title: "Pag-unawa sa mga Benepisyo",
        subtitle: "Bakit Gumamit ng Companion Planting?",
        description:
          "Nagbibigay ng maraming benepisyo ang companion planting, kabilang ang pest control, pag-akit ng beneficial insects, pagpapahusay ng lupa, at structural support.",
        benefits: [
          "Pest Control – Nabubuwag ang aktibidad ng peste, natatakpan ang amoy ng pananim, at may trap crops.",
          "Attraction of Beneficial Insects – Umaakit ng pollinators at natural predators.",
          "Soil Health – Pinapahusay ang nitrogen fixation, nutrient cycling, at moisture conservation.",
          "Structural Support at Microclimate – Nagbibigay ng lilim, suporta sa umaakyat, at temperatura moderation.",
        ],
        sources:
          "Sanggunian: Organic pest and disease management strategies. Golden Leaf Publisher.",
        button: "Tuklasin ang mga Pairing",
      },
      pairings: {
        title: "Napatunayang mga Pairing at Pakikipagtulungan sa Pananim",
        subtitle: "Mga Epektibong Estratihiya sa Pilipinas",
        description:
          "Ipinapakita ng mga sumusunod na halimbawa ang epektibong companion planting sa Pilipinas:",
        tip: "Tip: Maglagay ng herbs at bulaklak malapit sa pananim upang maabala ang peste at suportahan ang pollinators.",
        button: "Tingnan ang Talahanayan",
      },
      planningTable: {
        title: "Talahanayan ng Companion Planting",
        subtitle: "Mga Pangunahing Pairing at Benepisyo",
        description: "Gamitin ito para magplano ng epektibong kombinasyon:",
        tableTitle: "Gabay sa Companion Planting",
        pairs: [
          { pairing: "Mais–Munggo–Kalabasa", benefit: "Suporta + Nitrogen fixation + Pagsupil sa damo" },
          { pairing: "Kamatis + Balanoy", benefit: "Pest resistance + Pinahusay na lasa + Pollinator" },
          { pairing: "Karot + Sibuyas", benefit: "Pest masking + Root depth" },
          { pairing: "Repolyo + Dill", benefit: "Umaakit ng predatory insects" },
          { pairing: "Pipino + Labanos", benefit: "Trap pests + Soil structure" },
          { pairing: "Marigolds/Nasturtiums + Gulay", benefit: "Nematode/pest control + Beneficial insects" },
        ],
        sources:
          "Sanggunian: MasterClass (2021), Van Beek’s (n.d.), Real Simple (n.d.)",
        button: "Magplano ng Seasonal Strategy",
      },
      seasonal: {
        title: "Estratehiya sa Pagpapatupad sa Panahon",
        subtitle: "Multi-Taong Rotation para sa Sustainability",
        description:
          "Pinapahusay ng multi-year rotation ang pest control, balanse ng nutrients, at biodiversity:",
        tableTitle: "4-Taong Plano sa Rotation",
        years: [
          { year: 1, planting: "Mais na may Munggo at Kalabasa (Three Sisters)", function: "" },
          { year: 2, planting: "Kamatis na may Balanoi at Ahito", function: "" },
          { year: 3, planting: "Karot at Sibuyas na may Lettuce at Repolyo kasama ang Dill", function: "" },
          { year: 4, planting: "Pipino na may trap Radish at Chives sa gilid", function: "" },
        ],
        button: "Matuto ng Monitoring",
      },
      monitoring: {
        title: "Pagmamanman, Pag-aangkop, at Pagsukat",
        subtitle: "Subaybayan at I-optimize ang Sistema",
        aspects: [
          {
            title: "Subaybayan ang pinsala ng peste sa bawat pairing",
            description: "Alamin kung aling kombinasyon ang pinakaepektibo",
            icon: "bug-outline",
          },
          {
            title: "Obserbahan ang aktibidad ng beneficial insects",
            description: "Tingnan ang ladybugs, lacewings, at iba pa",
            icon: "flower-outline",
          },
          {
            title: "Sukatin ang ani at kalidad",
            description: "Tandaan ang flavor enhancement at productivity",
            icon: "analytics-outline",
          },
          {
            title: "I-rotate ang plant families taun-taon",
            description: "Maiwasan ang allelopathy at pest buildup",
            icon: "refresh-outline",
          },
        ],
        button: "Mga Hakbang para sa Baguhan",
      },
      beginnerSteps: {
        title: "Mga Hakbang para sa Baguhan",
        subtitle: "Simulan ang Inyong Paglalakbay",
        steps: [
          {
            title: "Gumawa ng mapa ng hardin na may crop groupings",
            description: "Ipakita ang layout at rotation zones",
          },
          {
            title: "Pumili ng 3–5 companion combinations",
            description: "Base sa klima, lupa, at binhi",
          },
          {
            title: "Maglagay ng herbs o bulaklak sa bawat bed",
            description: "Marigolds, dill, basil, o nasturtiums",
          },
          {
            title: "Itala ang mga resulta bawat season",
            description: "Peste, ani, at kalusugan ng halaman",
          },
          {
            title: "Ayusin ang pairings base sa resulta",
            description: "Gamitin ang data mula sa nakaraan",
          },
        ],
        button: "Handa na Akong Magtanim!",
      },
    },
    modal: {
      plants: "Mga Halaman:",
      benefits: "Mga Benepisyo:",
      tips: "Mga Tip:",
      completionTitle: "Tapos na ang Gabay!",
      completionText:
        "Natutunan ninyo na ang companion planting! Mas matibay at produktibo ang inyong bukirin.",
      completionButton: "Napakagaling!",
    },
  },
}


// Companion group colors and emojis (updated to match new pairings)
const COMPANION_GROUPS = {
  threeSisters: { color: "#16A34A", BgColor: "#DCFCE7", emoji: "🌽" },
  ricePeanut: { color: "#CA8A04", BgColor: "#FEF3C7", emoji: "🌾" },
  tomatoEggplant: { color: "#DC2626", BgColor: "#FEE2E2", emoji: "🍅" },
  cabbageOkra: { color: "#059669", BgColor: "#A7F3D0", emoji: "🥬" },
  ampalayaPeanut: { color: "#7C3AED", BgColor: "#EDE9FE", emoji: "🥒" },
  leafyGarlic: { color: "#EA580C", BgColor: "#FED7AA", emoji: "🥗" },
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


// Reusable Components (unchanged)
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


const CompanionPairCard = ({ pairKey, pair, onPress, t, interactive = false }) => (
  <TouchableOpacity
    style={[styles.companionCard, { backgroundColor: pair.BgColor }]}
    onPress={interactive ? () => onPress(pairKey) : undefined}
    activeOpacity={interactive ? 0.7 : 1}
    disabled={!interactive}
  >
    <Text style={styles.companionEmoji}>{pair.emoji}</Text>
    <View style={styles.companionInfo}>
      <Text style={styles.companionName}>{t.companionPairs[pairKey].name}</Text>
      <View style={[styles.companionBadge, { backgroundColor: pair.color }]}>
        <Text style={styles.companionBadgeText}>{t.companionPairs[pairKey].benefits}</Text>
      </View>
      <Text style={styles.companionPlants}>
        {t.modal.plants} {t.companionPairs[pairKey].plants.join(", ")}
      </Text>
    </View>
    {interactive && <Ionicons name="chevron-forward" size={20} color={pair.color} />}
  </TouchableOpacity>
)


const CompleteButton = ({ onPress, children, isLoading = false }) => (
  <TouchableOpacity style={styles.completeButton} onPress={onPress} disabled={isLoading} activeOpacity={0.8}>
    <Text style={styles.completeButtonText}>{children}</Text>
    <Ionicons name="chevron-forward" size={20} color="#fff" />
  </TouchableOpacity>
)


// Main Component (updated step titles and content)
export default function CompanionPlantingGuide() {
  const navigation = useNavigation()
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState([])
  const [selectedPair, setSelectedPair] = useState(null)
  const [showPairModal, setShowPairModal] = useState(false)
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


  const handlePairPress = (pairKey) => {
    setSelectedPair({
      ...COMPANION_GROUPS[pairKey],
      ...t.companionPairs[pairKey],
      key: pairKey,
    })
    setShowPairModal(true)
  }


  const renderWhyUseStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.whyUse.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.whyUse.subtitle}</Text>
      <Text style={styles.description}>{t.stepContent.whyUse.description}</Text>


      <View style={styles.benefitsCard}>
        {t.stepContent.whyUse.benefits.map((benefit, index) => (
          <View key={index} style={styles.benefitItem}>
            <Ionicons name="checkmark-circle" size={18} color="#16A34A" />
            <Text style={styles.benefitText}>{benefit}</Text>
          </View>
        ))}
      </View>


      <View style={styles.sourcesCard}>
        <Text style={styles.sources}>{t.stepContent.whyUse.sources}</Text>
      </View>


      <CompleteButton onPress={() => handleStepComplete(0)} isLoading={isNavigating}>
        {t.stepContent.whyUse.button}
      </CompleteButton>
    </View>
  )


  const renderPairingsStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.pairings.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.pairings.subtitle}</Text>
      <Text style={styles.description}>{t.stepContent.pairings.description}</Text>


      <View style={styles.companionsContainer}>
        {Object.entries(COMPANION_GROUPS).map(([key, pair]) => (
          <CompanionPairCard key={key} pairKey={key} pair={pair} onPress={handlePairPress} t={t} interactive={true} />
        ))}
      </View>


      <View style={styles.tipCard}>
        <Ionicons name="bulb-outline" size={24} color="#D97706" />
        <Text style={styles.tipText}>{t.stepContent.pairings.tip}</Text>
      </View>


      <CompleteButton onPress={() => handleStepComplete(1)} isLoading={isNavigating}>
        {t.stepContent.pairings.button}
      </CompleteButton>
    </View>
  )


  const renderPlanningTableStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.planningTable.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.planningTable.subtitle}</Text>
      <Text style={styles.description}>{t.stepContent.planningTable.description}</Text>


      <Text style={styles.tableTitle}>{t.stepContent.planningTable.tableTitle}</Text>


      <View style={styles.seasonalTable}>
        {t.stepContent.planningTable.pairs.map((item, index) => (
          <View key={index} style={styles.seasonalRow}>
            <View style={styles.yearCell}>
              <Text style={styles.yearText}>{item.pairing}</Text>
            </View>
            <View style={styles.plantingCell}>
              <Text style={styles.plantingText}>{item.benefit}</Text>
            </View>
          </View>
        ))}
      </View>


      <View style={styles.sourcesCard}>
        <Text style={styles.sources}>{t.stepContent.planningTable.sources}</Text>
      </View>


      <CompleteButton onPress={() => handleStepComplete(2)} isLoading={isNavigating}>
        {t.stepContent.planningTable.button}
      </CompleteButton>
    </View>
  )


  const renderSeasonalStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.seasonal.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.seasonal.subtitle}</Text>
      <Text style={styles.description}>{t.stepContent.seasonal.description}</Text>


      <Text style={styles.tableTitle}>{t.stepContent.seasonal.tableTitle}</Text>


      <View style={styles.seasonalTable}>
        {t.stepContent.seasonal.years.map((yearData, index) => (
          <View key={index} style={styles.seasonalRow}>
            <View style={styles.yearCell}>
              <Text style={styles.yearText}>Year {yearData.year}</Text>
            </View>
            <View style={styles.plantingCell}>
              <Text style={styles.plantingText}>{yearData.planting}</Text>
            </View>
          </View>
        ))}
      </View>


      <CompleteButton onPress={() => handleStepComplete(3)} isLoading={isNavigating}>
        {t.stepContent.seasonal.button}
      </CompleteButton>
    </View>
  )


  const renderMonitoringStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.monitoring.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.monitoring.subtitle}</Text>


      <View style={styles.monitoringGrid}>
        {t.stepContent.monitoring.aspects.map((aspect, index) => (
          <View key={index} style={styles.monitoringItem}>
            <View style={styles.monitoringIconContainer}>
              <Ionicons name={aspect.icon} size={24} color="#16A34A" />
            </View>
            <View style={styles.monitoringContent}>
              <Text style={styles.monitoringTitle}>{aspect.title}</Text>
              <Text style={styles.monitoringDescription}>{aspect.description}</Text>
            </View>
          </View>
        ))}
      </View>


      <CompleteButton onPress={() => handleStepComplete(4)} isLoading={isNavigating}>
        {t.stepContent.monitoring.button}
      </CompleteButton>
    </View>
  )


  const renderBeginnerStepsStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.beginnerSteps.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.beginnerSteps.subtitle}</Text>


      <View style={styles.actionStepsContainer}>
        {t.stepContent.beginnerSteps.steps.map((step, index) => (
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


      <CompleteButton onPress={() => handleStepComplete(5)} isLoading={isNavigating}>
        {t.stepContent.beginnerSteps.button}
      </CompleteButton>
    </View>
  )


  const renderStepContent = () => {
    const steps = [
      renderWhyUseStep,
      renderPairingsStep,
      renderPlanningTableStep,
      renderSeasonalStep,
      renderMonitoringStep,
      renderBeginnerStepsStep,
    ]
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


      {/* Pair Modal */}
      <Modal visible={showPairModal} animationType="slide" transparent={true} onRequestClose={() => setShowPairModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedPair && (
              <>
                <View style={styles.modalHeader}>
                  <View style={styles.modalTitleContainer}>
                    <Text style={styles.modalEmoji}>{selectedPair.emoji}</Text>
                    <Text style={styles.modalTitle}>{selectedPair.name}</Text>
                  </View>
                  <TouchableOpacity onPress={() => setShowPairModal(false)} style={styles.modalCloseButton}>
                    <Ionicons name="close" size={24} color="#6B7280" />
                  </TouchableOpacity>
                </View>
                <View style={[styles.modalBadge, { backgroundColor: selectedPair.color }]}>
                  <Text style={styles.modalBadgeText}>{selectedPair.benefits}</Text>
                </View>
                <Text style={styles.modalDescription}>{selectedPair.description}</Text>
                <Text style={styles.modalSectionTitle}>{t.modal.plants}</Text>
                <Text style={styles.modalPlants}>{selectedPair.plants.join(", ")}</Text>
                <Text style={styles.modalSectionTitle}>{t.modal.tips}</Text>
                {selectedPair.tips.map((tip, index) => (
                  <View key={index} style={styles.modalTipItem}>
                    <Ionicons name="bulb-outline" size={16} color="#D97706" />
                    <Text style={styles.modalTipText}>{tip}</Text>
                  </View>
                ))}
              </>
            )}
          </View>
        </View>
      </Modal>


      {/* Completion Modal */}
      <Modal visible={showCompletionModal} animationType="fade" transparent={true} onRequestClose={() => setShowCompletionModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.completionModal}>
            <View style={styles.completionIconContainer}>
              <Ionicons name="flower-outline" size={48} color="#16A34A" />
            </View>
            <Text style={styles.completionTitle}>{t.modal.completionTitle}</Text>
            <Text style={styles.completionText}>{t.modal.completionText}</Text>
            <TouchableOpacity style={styles.completionButton} onPress={() => setShowCompletionModal(false)}>
              <Text style={styles.completionButtonText}>{t.modal.completionButton}</Text>
              <Ionicons name="checkmark" size={20} color="#fff" style={{ marginLeft: 8 }} />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  )
}


// Styles (unchanged, only BgColor corrected in COMPANION_GROUPS usage)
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
  tableTitle: { fontSize: 18, fontWeight: "700", color: "#374151", marginBottom: 16, textAlign: "center" },
  benefitsCard: { backgroundColor: "#F0FDF4", padding: 20, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: "#DCFCE7" },
  benefitItem: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  benefitText: { fontSize: 15, color: "#16A34A", marginLeft: 12, fontWeight: "500", flex: 1 },
  sourcesCard: { backgroundColor: "#EFF6FF", padding: 16, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: "#DBEAFE" },
  sources: { fontSize: 13, color: "#1E40AF", fontStyle: "italic", textAlign: "center" },
  companionsContainer: { marginBottom: 24 },
  companionCard: { flexDirection: "row", alignItems: "center", padding: 20, borderRadius: 12, marginBottom: 16, borderWidth: 1, borderColor: "#E5E7EB" },
  companionEmoji: { fontSize: 36, marginRight: 16 },
  companionInfo: { flex: 1 },
  companionName: { fontSize: 18, fontWeight: "700", color: "#374151", marginBottom: 8 },
  companionBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, alignSelf: "flex-start", marginBottom: 8 },
  companionBadgeText: { fontSize: 12, color: "#fff", fontWeight: "600" },
  companionPlants: { fontSize: 14, color: "#6B7280", lineHeight: 20 },
  tipCard: { flexDirection: "row", alignItems: "center", backgroundColor: "#FFFBEB", padding: 20, borderRadius: 12, borderWidth: 1, borderColor: "#FDE68A", marginBottom: 24 },
  tipText: { fontSize: 15, color: "#D97706", lineHeight: 22, marginLeft: 12, flex: 1, fontStyle: "italic" },
  seasonalTable: { marginBottom: 24 },
  seasonalRow: { flexDirection: "row", marginBottom: 12, backgroundColor: "#F9FAFB", borderRadius: 8, borderWidth: 1, borderColor: "#E5E7EB", overflow: "hidden" },
  yearCell: { backgroundColor: "#16A34A", padding: 16, justifyContent: "center", alignItems: "center", minWidth: 80 },
  yearText: { fontSize: 14, fontWeight: "700", color: "#fff", textAlign: "center" },
  plantingCell: { flex: 1, padding: 16, justifyContent: "center", borderLeftWidth: 1, borderLeftColor: "#E5E7EB" },
  plantingText: { fontSize: 14, color: "#374151", fontWeight: "500" },
  monitoringGrid: { marginBottom: 24 },
  monitoringItem: { flexDirection: "row", alignItems: "flex-start", marginBottom: 20, backgroundColor: "#F9FAFB", padding: 16, borderRadius: 12, borderWidth: 1, borderColor: "#E5E7EB" },
  monitoringIconContainer: { width: 48, height: 48, borderRadius: 24, backgroundColor: "#DCFCE7", justifyContent: "center", alignItems: "center", marginRight: 16 },
  monitoringContent: { flex: 1 },
  monitoringTitle: { fontSize: 16, fontWeight: "700", color: "#374151", marginBottom: 8 },
  monitoringDescription: { fontSize: 14, color: "#6B7280", lineHeight: 20 },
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
  modalEmoji: { fontSize: 28, marginRight: 12 },
  modalTitle: { fontSize: 20, fontWeight: "700", color: "#16A34A" },
  modalCloseButton: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#F3F4F6", justifyContent: "center", alignItems: "center" },
  modalBadge: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12, alignSelf: "flex-start", marginBottom: 20 },
  modalBadgeText: { fontSize: 14, color: "#fff", fontWeight: "700" },
  modalDescription: { fontSize: 15, color: "#6B7280", lineHeight: 22, marginBottom: 20 },
  modalSectionTitle: { fontSize: 17, fontWeight: "700", color: "#374151", marginBottom: 12, marginTop: 8 },
  modalPlants: { fontSize: 15, color: "#6B7280", marginBottom: 20, lineHeight: 22 },
  modalTipItem: { flexDirection: "row", alignItems: "flex-start", marginBottom: 12 },
  modalTipText: { fontSize: 15, color: "#374151", marginLeft: 12, flex: 1, lineHeight: 22 },
  completionModal: { backgroundColor: "#fff", borderRadius: 16, padding: 32, alignItems: "center", width: "90%", shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 12, elevation: 8 },
  completionIconContainer: { width: 80, height: 80, borderRadius: 40, backgroundColor: "#DCFCE7", justifyContent: "center", alignItems: "center", marginBottom: 20 },
  completionTitle: { fontSize: 26, fontWeight: "800", color: "#16A34A", marginBottom: 16, textAlign: "center" },
  completionText: { fontSize: 16, color: "#16A34A", textAlign: "center", lineHeight: 24, marginBottom: 24 },
  completionButton: { backgroundColor: "#16A34A", paddingHorizontal: 32, paddingVertical: 16, borderRadius: 12, flexDirection: "row", alignItems: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  completionButtonText: { fontSize: 17, fontWeight: "700", color: "#fff" },
});

