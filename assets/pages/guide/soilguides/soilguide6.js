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


// Translation data for Crop Rotation Guide
const TRANSLATIONS = {
  en: {
    headerTitle: "Crop Rotation Guide",
    progressTitle: "Your Progress",
    complete: "Complete",
    nextUp: "Next Up:",
    tapToContinue: "Tap to continue",
    steps: [
      { title: "Understand the Power of Rotation", icon: "refresh-outline", iconLibrary: "Ionicons" },
      { title: "How Rotation Suppresses Pests and Diseases", icon: "bug-outline", iconLibrary: "Ionicons" },
      { title: "Rebalancing Soil Nutrients Through Crop Grouping", icon: "leaf-outline", iconLibrary: "Ionicons" },
      { title: "Sample 3- to 4-Year Rotation Plan", icon: "calendar-outline", iconLibrary: "Ionicons" },
      { title: "Monitor and Adapt Each Season", icon: "eye-outline", iconLibrary: "Ionicons" },
      { title: "Beginner’s Action Steps", icon: "checkmark-circle-outline", iconLibrary: "Ionicons" },
    ],
    cropGroups: {
      legumes: {
        name: "Legumes",
        examples: ["Mungbean", "Peanuts"],
        soilImpact: "Fix nitrogen in the soil",
        description: "Legumes add nitrogen back into the soil through symbiotic bacteria.",
        benefits: ["Replenishes nitrogen", "Improves soil fertility", "Reduces fertilizer need"],
      },
      leafy: {
        name: "Leafy Crops",
        examples: ["Kangkong", "Alugbati"],
        soilImpact: "Consume large amounts of nitrogen",
        description: "Leafy crops are heavy nitrogen feeders.",
        benefits: ["Rapid growth", "High yields", "Uses available nitrogen"],
      },
      root: {
        name: "Root Crops",
        examples: ["Cassava", "Ube"],
        soilImpact: "Moderate nutrient use",
        description: "Root crops have moderate nutrient demands and help break soil compaction.",
        benefits: ["Breaks soil crust", "Moderate nutrient draw", "Improves drainage"],
      },
      fruiting: {
        name: "Fruiting Crops",
        examples: ["Rambutan", "Mangoes"],
        soilImpact: "Require more phosphorus/potassium",
        description: "Fruiting crops need higher levels of P and K for flowering and fruit set.",
        benefits: ["High-value produce", "Uses P & K", "Diversifies income"],
      },
      cereals: {
        name: "Cereal Crops",
        examples: ["Corn", "Rice"],
        soilImpact: "Often follow legumes effectively",
        description: "Cereals benefit from the nitrogen fixed by previous legume crops.",
        benefits: ["Utilizes residual nitrogen", "Stable staple", "Good rotation follower"],
      },
    },
    stepContent: {
      rotationPower: {
        title: "Understand the Power of Rotation",
        subtitle: "Breaking Pest Cycles and Restoring Soil Balance",
        description:
          "Crop rotation is the practice of cultivating different crops in a specific sequence on the same land over multiple seasons or years. This method prevents soil fatigue and disrupts pest and disease buildup.",
        benefits: [
          "Breaks pest and disease life cycles",
          "Reduces dependence on chemical pesticides",
          "Balances soil nutrients naturally",
          "Enhances soil microbial health and structure",
          "Improves crop yield and farm resilience",
        ],
        sources:
          "Rani, M., & Megha Latha, K. (2024). Chapter 8: Crop rotation and polyculture strategies. In Integrated Pest Management: Sustainable Approaches (pp. 123-145). ResearchGate.\n\nAl-Musawi, Z. K. (2025). Utilizing different crop rotation systems for agricultural sustainability. MDPI Agronomy, 15(8), 1966.",
        button: "Got It! Let's Rotate",
      },
      pestSuppression: {
        title: "How Rotation Suppresses Pests and Diseases",
        subtitle: "Disrupts Pest Lifecycles",
        description:
          "Rotating crops removes the food source and breeding ground for pests and pathogens that depend on specific plants.",
        examples: [
          "Rotating away from tomato or pepper disrupts the life cycle of root-knot nematodes",
          "Reduces fungal diseases such as wilt, blight, and rust that accumulate in continuous monocropping",
        ],
        weedPressure: "Different crops provide varying levels of shade and competition, which can suppress dominant weeds.",
        research: "Three-year rotations can reduce pest pressure by 60–80% compared to continuous monocropping.",
        source:
          "Hausmann, J., Müller, A., & Schmidt, M. (2024). Effects of regional crop rotations on autumn insect pests in winter oilseed rape. Agricultural Systems, 200, 103–112.",
        button: "Next: Nutrient Balance",
      },
      nutrientGrouping: {
        title: "Rebalancing Soil Nutrients Through Crop Grouping",
        subtitle: "Different crops utilize and replenish soil nutrients in varying ways",
        description:
          "Crop rotation prevents nutrient depletion and overuse.",
        tipTitle: "Tip:",
        tipText: "“Legumes → Leaves → Fruits → Roots → Legumes again”",
        button: "See Sample Rotation Plan",
      },
      rotationPlan: {
        title: "Sample 3- to 4-Year Rotation Plan",
        subtitle: "4-Plot Rotation Example",
        tableHeader: ["Year", "Plot A", "Plot B", "Plot C", "Plot D"],
        tableData: [
          ["1", "Legumes", "Leafy Crops", "Fruiting Crops", "Root Crops"],
          ["2", "Leafy Crops", "Fruiting Crops", "Root Crops", "Legumes"],
          ["3", "Fruiting", "Root Crops", "Legumes", "Leafy Crops"],
          ["4", "Root Crops", "Legumes", "Leafy Crops", "Fruiting Crops"],
        ],
        benefits: [
          "Prevents nutrient exhaustion",
          "Breaks pest cycles",
          "Stabilizes yields over time",
        ],
        support:
          "Rusdiansyah, A., Malano, S. N., Isnaini, F., & Dewi, R. S. (2023). Optimization model of crop planning considering crop rotation with adjacency plots and nutrient cycling. Agriculture and Natural Resources, 57(4), 569–578.",
        button: "Monitor & Adapt",
      },
      monitorAdapt: {
        title: "Monitor and Adapt Each Season",
        subtitle: "Track Soil and Crop Health",
        observe: [
          "Observe plant performance: yellowing, stunted growth, pest outbreaks",
          "Test N-P-K levels annually",
          "Adjust crop sequence if issues persist",
        ],
        adapt: [
          "Include legume rotations in wet seasons",
          "Avoid planting the same crop family on the same plot for 2–3 years",
        ],
        farmerTipTitle: "Farmer Tip:",
        farmerTipText: '"No single crop should rule the land. Rotate to confuse pests and feed the soil."',
        button: "Beginner Steps",
      },
      firstSteps: {
        title: "Beginner’s Action Steps",
        subtitle: "Start Rotating Today",
        steps: [
          { title: "Divide land into 3–5 plots", description: "Create manageable sections" },
          { title: "Group crops based on nutrient requirements and pest patterns", description: "Use the crop group table" },
          { title: "Design a 3- to 4-year rotation plan", description: "Follow the sample layout" },
          { title: "Include fallow periods or cover crops where possible", description: "Restores soil health" },
          { title: "Maintain a field journal to monitor results", description: "Track yields, pests, soil tests" },
          { title: "Seek local advice on suitable pre-crops for your climate", description: "Consult agri-extension workers" },
        ],
        supportTools: [
          "Consult agri-extension workers for guidance",
          "Use free apps to track planting schedules and crop groupings",
        ],
        button: "I'm Ready to Rotate!",
      },
    },
    modal: {
      examples: "Examples:",
      benefits: "Benefits:",
      completionTitle: "Guide Complete!",
      completionText: "You've mastered crop rotation. Your soil and yields will thank you!",
      completionButton: "Great Job!",
    },
  },
  tl: {
    headerTitle: "Gabay sa Crop Rotation",
    progressTitle: "Inyong Progreso",
    complete: "Tapos na",
    nextUp: "Susunod:",
    tapToContinue: "Pindutin para magpatuloy",
    steps: [
      { title: "Unawain ang Lakas ng Rotation", icon: "refresh-outline", iconLibrary: "Ionicons" },
      { title: "Paano Pinipigilan ng Rotation ang mga Peste at Sakit", icon: "bug-outline", iconLibrary: "Ionicons" },
      { title: "Pagbabalanse ng Sustansya sa Lupa sa Pamamagitan ng Pag-uuri ng Pananim", icon: "leaf-outline", iconLibrary: "Ionicons" },
      { title: "Halimbawa ng 3- hanggang 4-Taong Plano sa Rotation", icon: "calendar-outline", iconLibrary: "Ionicons" },
      { title: "Subaybayan at I-adjust Bawat Panahon", icon: "eye-outline", iconLibrary: "Ionicons" },
      { title: "Mga Hakbang para sa Nagsisimula", icon: "checkmark-circle-outline", iconLibrary: "Ionicons" },
    ],
    cropGroups: {
      legumes: {
        name: "Mga Legume",
        examples: ["Munggo", "Mani"],
        soilImpact: "Nagdaragdag ng nitrogen sa lupa",
        description: "Ang mga legume ay nagdaragdag ng nitrogen sa lupa sa pamamagitan ng symbiotic bacteria.",
        benefits: ["Nagdadagdag ng nitrogen", "Pinapabuti ang fertility ng lupa", "Binabawasan ang pangangailangan sa pataba"],
      },
      leafy: {
        name: "Mga Madahong Pananim",
        examples: ["Kangkong", "Alugbati"],
        soilImpact: "Malaking konsumo ng nitrogen",
        description: "Ang mga madahong pananim ay malalakas na kumakain ng nitrogen.",
        benefits: ["Mabilis na paglaki", "Mataas na ani", "Gumagamit ng available na nitrogen"],
      },
      root: {
        name: "Mga Ugat na Pananim",
        examples: ["Kamoteng kahoy", "Ube"],
        soilImpact: "Katamtamang paggamit ng sustansya",
        description: "Ang mga ugat na pananim ay may katamtamang pangangailangan sa sustansya at tumutulong sa paghiwa-hiwalay ng lupa.",
        benefits: ["Pinaghihiwalay ang crust ng lupa", "Katamtamang paggamit ng sustansya", "Pinapabuti ang drainage"],
      },
      fruiting: {
        name: "Mga Pananim na Namumunga",
        examples: ["Rambutan", "Mangga"],
        soilImpact: "Nangangailangan ng mas maraming posporus/potasyum",
        description: "Ang mga namumungang pananim ay nangangailangan ng mas mataas na P at K para sa pamumukadkad at pagbubunga.",
        benefits: ["Mataas na halaga ng ani", "Gumagamit ng P & K", "Nagbibigay ng iba't ibang kita"],
      },
      cereals: {
        name: "Mga Pananim na Cereal",
        examples: ["Mais", "Palay"],
        soilImpact: "Madaling sumunod sa mga legume",
        description: "Ang mga cereal ay nakikinabang sa nitrogen na naipon ng mga nakaraang legume.",
        benefits: ["Gumagamit ng natirang nitrogen", "Matatag na staple", "Magandang sumunod sa rotation"],
      },
    },
    stepContent: {
      rotationPower: {
        title: "Unawain ang Lakas ng Rotation",
        subtitle: "Paghiwa-hiwalay ng Siklo ng Peste at Pagpapanumbalik ng Balanse ng Lupa",
        description:
          "Ang crop rotation ay ang pagsasaka ng iba't ibang pananim sa isang partikular na sunud-sunod sa parehong lupa sa loob ng maraming panahon o taon. Pinipigilan nito ang pagkapagod ng lupa at pinuputol ang pagdami ng peste at sakit.",
        benefits: [
          "Pinuputol ang siklo ng buhay ng peste at sakit",
          "Binabawasan ang pag-asa sa kemikal na pestisidyo",
          "Natural na nagbabalanse ng sustansya sa lupa",
          "Pinapahusay ang kalusugan ng mikrobyo at istraktura ng lupa",
          "Pinapataas ang ani at katatagan ng bukid",
        ],
        sources:
          "Rani, M., & Megha Latha, K. (2024). Chapter 8: Crop rotation and polyculture strategies. In Integrated Pest Management: Sustainable Approaches (pp. 123-145). ResearchGate.\n\nAl-Musawi, Z. K. (2025). Utilizing different crop rotation systems for agricultural sustainability. MDPI Agronomy, 15(8), 1966.",
        button: "Nakuha Ko! Simulan ang Rotation",
      },
      pestSuppression: {
        title: "Paano Pinipigilan ng Rotation ang mga Peste at Sakit",
        subtitle: "Pinuputol ang Siklo ng Peste",
        description:
          "Ang pag-ikot ng pananim ay inaalis ang pinagkukunan ng pagkain at lugar ng pagpaparami ng mga peste at pathogen na umaasa sa partikular na halaman.",
        examples: [
          "Ang pag-ikot mula sa kamatis o sili ay pinuputol ang siklo ng buhay ng root-knot nematodes",
          "Binabawasan ang mga sakit na fungal tulad ng wilt, blight, at rust na naipon sa patuloy na monocropping",
        ],
        weedPressure: "Iba't ibang pananim ay nagbibigay ng iba't ibang antas ng lilim at kompetisyon, na pumipigil sa mga nangingibabaw na damo.",
        research: "Ang tatlong taong rotation ay maaaring magpababa ng presyon ng peste ng 60–80% kumpara sa patuloy na monocropping.",
        source:
          "Hausmann, J., Müller, A., & Schmidt, M. (2024). Effects of regional crop rotations on autumn insect pests in winter oilseed rape. Agricultural Systems, 200, 103–112.",
        button: "Susunod: Balanse ng Sustansya",
      },
      nutrientGrouping: {
        title: "Pagbabalanse ng Sustansya sa Lupa sa Pamamagitan ng Pag-uuri ng Pananim",
        subtitle: "Iba't ibang pananim ay gumagamit at nagdadagdag ng sustansya sa iba't ibang paraan",
        description:
          "Pinipigilan ng crop rotation ang pagkaubos at sobrang paggamit ng sustansya.",
        tipTitle: "Tip:",
        tipText: "“Mga Legume → Dahon → Prutas → Ugat → Mga Legume muli”",
        button: "Tingnan ang Halimbawa ng Plano sa Rotation",
      },
      rotationPlan: {
        title: "Halimbawa ng 3- hanggang 4-Taong Plano sa Rotation",
        subtitle: "Halimbawa ng 4-Plot Rotation",
        tableHeader: ["Taon", "Plot A", "Plot B", "Plot C", "Plot D"],
        tableData: [
          ["1", "Mga Legume", "Mga Madahong Pananim", "Mga Namumungang Pananim", "Mga Ugat na Pananim"],
          ["2", "Mga Madahong Pananim", "Mga Namumungang Pananim", "Mga Ugat na Pananim", "Mga Legume"],
          ["3", "Mga Namumunga", "Mga Ugat na Pananim", "Mga Legume", "Mga Madahong Pananim"],
          ["4", "Mga Ugat na Pananim", "Mga Legume", "Mga Madahong Pananim", "Mga Namumungang Pananim"],
        ],
        benefits: [
          "Pinipigilan ang pagkaubos ng sustansya",
          "Pinuputol ang siklo ng peste",
          "Pinapatatag ang ani sa paglipas ng panahon",
        ],
        support:
          "Rusdiansyah, A., Malano, S. N., Isnaini, F., & Dewi, R. S. (2023). Optimization model of crop planning considering crop rotation with adjacency plots and nutrient cycling. Agriculture and Natural Resources, 57(4), 569–578.",
        button: "Subaybayan at I-adjust",
      },
      monitorAdapt: {
        title: "Subaybayan at I-adjust Bawat Panahon",
        subtitle: "Subaybayan ang Kalusugan ng Lupa at Pananim",
        observe: [
          "Obserbahan ang performance ng halaman: pagdilaw, stunted growth, pagsabog ng peste",
          "I-test ang antas ng N-P-K taun-taon",
          "I-adjust ang sunud-sunod ng pananim kung may patuloy na isyu",
        ],
        adapt: [
          "Isama ang mga legume sa mga basa na panahon",
          "Iwasan ang pagtatanim ng parehong pamilya ng pananim sa parehong plot sa loob ng 2–3 taon",
        ],
        farmerTipTitle: "Tip ng Magsasaka:",
        farmerTipText: '"Walang iisang pananim ang dapat mamuno sa lupa. I-rotate upang malito ang mga peste at pakainin ang lupa."',
        button: "Mga Hakbang para sa Nagsisimula",
      },
      firstSteps: {
        title: "Mga Hakbang para sa Nagsisimula",
        subtitle: "Simulan ang Rotation Ngayon",
        steps: [
          { title: "Hatiin ang lupa sa 3–5 na plot", description: "Gumawa ng madaling pamahalaan na mga seksyon" },
          { title: "I-grupo ang mga pananim batay sa pangangailangan sa sustansya at pattern ng peste", description: "Gamitin ang talahanayan ng grupo ng pananim" },
          { title: "Gumawa ng 3- hanggang 4-taong plano sa rotation", description: "Sundin ang halimbawa ng layout" },
          { title: "Isama ang mga panahon ng fallow o cover crops kung posible", description: "Nagpapapanumbalik ng kalusugan ng lupa" },
          { title: "Panatilihin ang field journal para subaybayan ang resulta", description: "Itala ang ani, peste, pagsusuri ng lupa" },
          { title: "Humiling ng payo sa lokal tungkol sa angkop na pre-crop para sa iyong klima", description: "Kumonsulta sa agri-extension workers" },
        ],
        supportTools: [
          "Kumonsulta sa agri-extension workers para sa gabay",
          "Gumamit ng libreng apps para subaybayan ang iskedyul ng pagtatanim at pag-uuri ng pananim",
        ],
        button: "Handa na Akong Mag-Rotate!",
      },
    },
    modal: {
      examples: "Mga Halimbawa:",
      benefits: "Mga Benepisyo:",
      completionTitle: "Tapos na ang Gabay!",
      completionText: "Natutunan ninyo na ang crop rotation. Magpapasalamat ang inyong lupa at ani!",
      completionButton: "Magaling!",
    },
  },
}


// Crop Group visual styling (replaces compost ingredients)
const CROP_GROUPS = {
  legumes: { color: "#2F855A", bgColor: "#E6FFFA", icon: "leaf-outline", iconLibrary: "Ionicons" },
  leafy: { color: "#16A34A", bgColor: "#F0FDF4", icon: "leaf-outline", iconLibrary: "Ionicons" },
  root: { color: "#CA8A04", bgColor: "#FFFBEB", icon: "carrot", iconLibrary: "MaterialCommunityIcons" },
  fruiting: { color: "#DC2626", bgColor: "#FEF2F2", icon: "fruit-cherries", iconLibrary: "MaterialCommunityIcons" },
  cereals: { color: "#7C2D12", bgColor: "#FFF7ED", icon: "barley", iconLibrary: "MaterialCommunityIcons" },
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
            <Ionicons name="checkmark-circle" size={16} color="#2F855A" style={{ marginRight: 4 }} />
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


// Interactive Crop Group Card
const CropGroupCard = ({ groupKey, group, onPress, t, interactive = false }) => {
  const IconComponent = group.iconLibrary === "MaterialCommunityIcons" ? MaterialCommunityIcons : Ionicons;


  return (
    <TouchableOpacity
      style={[styles.compostIngredientCard, { backgroundColor: group.bgColor }]}
      onPress={interactive ? () => onPress(groupKey) : undefined}
      activeOpacity={interactive ? 0.7 : 1}
      disabled={!interactive}
    >
      <IconComponent name={group.icon} size={36} color="#1A3C34" style={{ marginRight: 16 }} />
      <View style={styles.compostIngredientInfo}>
        <Text style={styles.compostIngredientName}>{t.cropGroups[groupKey].name}</Text>
        <View style={[styles.compostIngredientBadge, { backgroundColor: group.color }]}>
          <Text style={styles.compostIngredientBadgeText}>{t.cropGroups[groupKey].soilImpact}</Text>
        </View>
        <Text style={styles.compostIngredientExamples}>
          {t.modal.examples} {t.cropGroups[groupKey].examples.join(", ")}
        </Text>
      </View>
      {interactive && <Ionicons name="chevron-forward" size={20} color={group.color} />}
    </TouchableOpacity>
  );
};


const CompleteButton = ({ onPress, children, isLoading = false }) => (
  <TouchableOpacity style={styles.completeButton} onPress={onPress} disabled={isLoading} activeOpacity={0.8}>
    <Text style={styles.completeButtonText}>{children}</Text>
    <Ionicons name="chevron-forward" size={20} color="#fff" />
  </TouchableOpacity>
)


// Main Component
export default function CropRotationGuide() {
  const navigation = useNavigation()
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState([])
  const [selectedGroup, setSelectedGroup] = useState(null)
  const [showGroupModal, setShowGroupModal] = useState(false)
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


  const handleGroupPress = (groupKey) => {
    setSelectedGroup({
      ...CROP_GROUPS[groupKey],
      ...t.cropGroups[groupKey],
      key: groupKey,
    })
    setShowGroupModal(true)
  }


  const renderRotationPowerStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.rotationPower.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.rotationPower.subtitle}</Text>
      <Text style={styles.description}>{t.stepContent.rotationPower.description}</Text>


      <View style={styles.benefitsCard}>
        {t.stepContent.rotationPower.benefits.map((benefit, index) => (
          <View key={index} style={styles.benefitItem}>
            <Ionicons name="checkmark-circle" size={18} color="#2F855A" />
            <Text style={styles.benefitText}>{benefit}</Text>
          </View>
        ))}
      </View>


      <View style={styles.evidenceCard}>
        <Text style={styles.sources}>{t.stepContent.rotationPower.sources}</Text>
      </View>


      <CompleteButton onPress={() => handleStepComplete(0)} isLoading={isNavigating}>
        {t.stepContent.rotationPower.button}
      </CompleteButton>
    </View>
  )


  const renderPestSuppressionStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.pestSuppression.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.pestSuppression.subtitle}</Text>
      <Text style={styles.description}>{t.stepContent.pestSuppression.description}</Text>


      <View style={styles.benefitsCard}>
        {t.stepContent.pestSuppression.examples.map((ex, index) => (
          <View key={index} style={styles.benefitItem}>
            <Ionicons name="alert-circle-outline" size={18} color="#DC2626" />
            <Text style={styles.benefitText}>{ex}</Text>
          </View>
        ))}
      </View>


      <Text style={styles.description}>{t.stepContent.pestSuppression.weedPressure}</Text>
      <Text style={styles.description}>{t.stepContent.pestSuppression.research}</Text>


      <Text style={styles.sources}>{t.stepContent.pestSuppression.source}</Text>


      <CompleteButton onPress={() => handleStepComplete(1)} isLoading={isNavigating}>
        {t.stepContent.pestSuppression.button}
      </CompleteButton>
    </View>
  )


  const renderNutrientGroupingStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.nutrientGrouping.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.nutrientGrouping.subtitle}</Text>
      <Text style={styles.description}>{t.stepContent.nutrientGrouping.description}</Text>


      <View style={styles.compostIngredientsContainer}>
        {Object.entries(CROP_GROUPS).map(([key, group]) => (
          <CropGroupCard
            key={key}
            groupKey={key}
            group={group}
            onPress={handleGroupPress}
            t={t}
            interactive={true}
          />
        ))}
      </View>


      <View style={styles.tipCard}>
        <Ionicons name="bulb-outline" size={24} color="#B45309" />
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>{t.stepContent.nutrientGrouping.tipTitle}</Text>
          <Text style={styles.tipText}>{t.stepContent.nutrientGrouping.tipText}</Text>
        </View>
      </View>


      <CompleteButton onPress={() => handleStepComplete(2)} isLoading={isNavigating}>
        {t.stepContent.nutrientGrouping.button}
      </CompleteButton>
    </View>
  )


  const renderRotationPlanStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.rotationPlan.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.rotationPlan.subtitle}</Text>


      <View style={styles.tableContainer}>
        <View style={styles.tableRow}>
          {t.stepContent.rotationPlan.tableHeader.map((header, i) => (
            <Text key={i} style={styles.tableHeaderCell}>{header}</Text>
          ))}
        </View>
        {t.stepContent.rotationPlan.tableData.map((row, i) => (
          <View key={i} style={styles.tableRow}>
            {row.map((cell, j) => (
              <Text key={j} style={styles.tableCell}>{cell}</Text>
            ))}
          </View>
        ))}
      </View>


      <View style={styles.benefitsCard}>
        {t.stepContent.rotationPlan.benefits.map((b, i) => (
          <View key={i} style={styles.benefitItem}>
            <Ionicons name="checkmark-circle" size={18} color="#2F855A" />
            <Text style={styles.benefitText}>{b}</Text>
          </View>
        ))}
      </View>


      <Text style={styles.sources}>{t.stepContent.rotationPlan.support}</Text>


      <CompleteButton onPress={() => handleStepComplete(3)} isLoading={isNavigating}>
        {t.stepContent.rotationPlan.button}
      </CompleteButton>
    </View>
  )


  const renderMonitorAdaptStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.monitorAdapt.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.monitorAdapt.subtitle}</Text>


      <View style={styles.benefitsCard}>
        {t.stepContent.monitorAdapt.observe.map((o, i) => (
          <View key={i} style={styles.benefitItem}>
            <Ionicons name="eye-outline" size={18} color="#2F855A" />
            <Text style={styles.benefitText}>{o}</Text>
          </View>
        ))}
      </View>


      <View style={styles.benefitsCard}>
        {t.stepContent.monitorAdapt.adapt.map((a, i) => (
          <View key={i} style={styles.benefitItem}>
            <Ionicons name="sync-outline" size={18} color="#2F855A" />
            <Text style={styles.benefitText}>{a}</Text>
          </View>
        ))}
      </View>


      <View style={styles.tipCard}>
        <Ionicons name="bulb-outline" size={24} color="#B45309" />
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>{t.stepContent.monitorAdapt.farmerTipTitle}</Text>
          <Text style={styles.tipText}>{t.stepContent.monitorAdapt.farmerTipText}</Text>
        </View>
      </View>


      <CompleteButton onPress={() => handleStepComplete(4)} isLoading={isNavigating}>
        {t.stepContent.monitorAdapt.button}
      </CompleteButton>
    </View>
  )


  const renderFirstStepsStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.firstSteps.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.firstSteps.subtitle}</Text>


      <View style={styles.actionStepsContainer}>
        {t.stepContent.firstSteps.steps.map((step, index) => (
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


      <View style={styles.benefitsCard}>
        {t.stepContent.firstSteps.supportTools.map((tool, i) => (
          <View key={i} style={styles.benefitItem}>
            <Ionicons name="construct-outline" size={18} color="#2F855A" />
            <Text style={styles.benefitText}>{tool}</Text>
          </View>
        ))}
      </View>


      <CompleteButton onPress={() => handleStepComplete(5)} isLoading={isNavigating}>
        {t.stepContent.firstSteps.button}
      </CompleteButton>
    </View>
  )


  const renderStepContent = () => {
    const steps = [
      renderRotationPowerStep,
      renderPestSuppressionStep,
      renderNutrientGroupingStep,
      renderRotationPlanStep,
      renderMonitorAdaptStep,
      renderFirstStepsStep,
    ]
    return steps[currentStep]?.() || null
  }


  const progress = (completedSteps.length / t.steps.length) * 100


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7FAF7" />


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


      {/* Crop Group Modal */}
      <Modal
        visible={showGroupModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowGroupModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedGroup && (
              <>
                <View style={styles.modalHeader}>
                  <View style={styles.modalTitleContainer}>
                    {selectedGroup.iconLibrary === "MaterialCommunityIcons" ? (
                      <MaterialCommunityIcons name={selectedGroup.icon} size={28} color="#2F855A" style={{ marginRight: 12 }} />
                    ) : (
                      <Ionicons name={selectedGroup.icon} size={28} color="#2F855A" style={{ marginRight: 12 }} />
                    )}
                    <Text style={styles.modalTitle}>{selectedGroup.name}</Text>
                  </View>
                  <TouchableOpacity onPress={() => setShowGroupModal(false)} style={styles.modalCloseButton}>
                    <Ionicons name="close" size={24} color="#6B7280" />
                  </TouchableOpacity>
                </View>
                <View style={[styles.modalBadge, { backgroundColor: selectedGroup.color }]}>
                  <Text style={styles.modalBadgeText}>{selectedGroup.soilImpact}</Text>
                </View>
                <Text style={styles.modalDescription}>{selectedGroup.description}</Text>
                <Text style={styles.modalSectionTitle}>{t.modal.examples}</Text>
                <Text style={styles.modalExamples}>{selectedGroup.examples.join(", ")}</Text>
                <Text style={styles.modalSectionTitle}>{t.modal.benefits}</Text>
                {selectedGroup.benefits.map((benefit, index) => (
                  <View key={index} style={styles.modalBenefitItem}>
                    <Ionicons name="checkmark-circle" size={16} color="#2F855A" />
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
              <Ionicons name="refresh-outline" size={48} color="#2F855A" />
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
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#4A6B3E", flex: 1, textAlign: "center", marginHorizontal: 16 },
  backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#4A6B3E", justifyContent: "center", alignItems: "center" },
  languageToggle: { flexDirection: "row", backgroundColor: "#fff", borderRadius: 20, paddingVertical: 4, paddingHorizontal: 6, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 4, alignItems: "center", borderWidth: 1, borderColor: "#E5E7EB" },
  languageButton: { flexDirection: "row", alignItems: "center", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 16, minWidth: 45, justifyContent: "center" },
  activeLanguageButton: { backgroundColor: "#4A6B3E" },
  languageButtonText: { fontSize: 12, fontWeight: "600", color: "#6B7280" },
  activeLanguageButtonText: { color: "#fff" },
  scrollView: { flex: 1 },
  progressContainer: { margin: 16, backgroundColor: "#fff", borderRadius: 12, padding: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2 },
  progressHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  progressTitle: { fontSize: 18, fontWeight: "700", color: "#2F855A" },
  progressBadge: { backgroundColor: "#F3F4F6", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  progressBadgeText: { fontSize: 12, color: "#6B7280", fontWeight: "600" },
  progressBar: { height: 10, backgroundColor: "#E5E7EB", borderRadius: 5, overflow: "hidden" },
  progressFill: { height: "100%", backgroundColor: "#2F855A", borderRadius: 5 },
  stepNavigation: { paddingHorizontal: 16, marginBottom: 16 },
  stepTab: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12, marginRight: 12, borderRadius: 24, backgroundColor: "#fff", borderWidth: 2, borderColor: "#E5E7EB", minWidth: 140 },
  activeStepTab: { backgroundColor: "#2F855A", borderColor: "#2F855A" },
  completedStepTab: { backgroundColor: "#E6FFFA", borderColor: "#2F855A" },
  stepTabText: { fontSize: 11, fontWeight: "600", color: "#6B7280", textAlign: "center" },
  activeStepTabText: { color: "#fff" },
  completedStepTabText: { color: "#2F855A" },
  stepContainer: { margin: 16, backgroundColor: "#fff", borderRadius: 12, padding: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2 },
  stepTitle: { fontSize: 24, fontWeight: "800", color: "#2F855A", marginBottom: 8 },
  stepSubtitle: { fontSize: 18, fontWeight: "600", color: "#374151", marginBottom: 16 },
  description: { fontSize: 16, color: "#6B7280", lineHeight: 24, marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: "#374151", marginBottom: 12, marginTop: 8 },
  benefitsCard: { backgroundColor: "#F0FDF4", padding: 20, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: "#DCFCE7" },
  benefitItem: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  benefitText: { fontSize: 15, color: "#2F855A", marginLeft: 12, fontWeight: "500", flex: 1 },
  evidenceCard: { backgroundColor: "#EBF8FF", padding: 20, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: "#BEE3F8" },
  evidenceTitle: { fontSize: 18, fontWeight: "700", color: "#2B6CB0", marginBottom: 12 },
  evidenceText: { fontSize: 15, color: "#2B6CB0", marginBottom: 12, lineHeight: 22 },
  sources: { fontSize: 13, color: "#6B7280", fontStyle: "italic", marginBottom: 12 },
  compostIngredientsContainer: { marginBottom: 24 },
  compostIngredientCard: { flexDirection: "row", alignItems: "center", padding: 20, borderRadius: 12, marginBottom: 16, borderWidth: 1, borderColor: "#E5E7EB" },
  compostIngredientInfo: { flex: 1 },
  compostIngredientName: { fontSize: 18, fontWeight: "700", color: "#374151", marginBottom: 8 },
  compostIngredientBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, alignSelf: "flex-start", marginBottom: 8 },
  compostIngredientBadgeText: { fontSize: 12, color: "#fff", fontWeight: "600" },
  compostIngredientExamples: { fontSize: 14, color: "#6B7280", lineHeight: 20 },
  tipCard: { flexDirection: "row", alignItems: "flex-start", backgroundColor: "#FFFBEB", padding: 20, borderRadius: 12, borderWidth: 1, borderColor: "#FDE68A", marginBottom: 24 },
  tipContent: { flex: 1, marginLeft: 12 },
  tipTitle: { fontSize: 16, fontWeight: "700", color: "#B45309", marginBottom: 8 },
  tipText: { fontSize: 15, color: "#B45309", lineHeight: 22, fontStyle: "italic", marginBottom: 8 },
  tableContainer: { marginBottom: 24, borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 12, overflow: "hidden" },
  tableRow: { flexDirection: "row", backgroundColor: "#fff" },
  tableHeaderCell: { flex: 1, padding: 12, fontWeight: "700", color: "#374151", textAlign: "center", backgroundColor: "#F3F4F6" },
  tableCell: { flex: 1, padding: 12, color: "#6B7280", textAlign: "center", borderTopWidth: 1, borderTopColor: "#E5E7EB" },
  actionStepsContainer: { marginBottom: 24 },
  actionStepCard: { flexDirection: "row", alignItems: "flex-start", borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 12, padding: 20, marginBottom: 16, backgroundColor: "#fff" },
  stepNumberBadge: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#2F855A", justifyContent: "center", alignItems: "center", marginRight: 16 },
  stepNumber: { fontSize: 16, fontWeight: "700", color: "#fff" },
  actionStepContent: { flex: 1 },
  actionStepTitle: { fontSize: 17, fontWeight: "700", color: "#374151", marginBottom: 8 },
  actionStepDescription: { fontSize: 15, color: "#6B7280", lineHeight: 22 },
  completeButton: { backgroundColor: "#2F855A", flexDirection: "row", alignItems: "center", justifyContent: "center", paddingVertical: 16, paddingHorizontal: 24, borderRadius: 12, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  completeButtonText: { fontSize: 17, fontWeight: "700", color: "#fff", marginRight: 8 },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0, 0, 0, 0.6)", justifyContent: "center", alignItems: "center", padding: 20 },
  modalContent: { backgroundColor: "#fff", borderRadius: 16, padding: 24, width: "100%", maxHeight: "80%", shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 12, elevation: 8 },
  modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  modalTitleContainer: { flexDirection: "row", alignItems: "center", flex: 1 },
  modalTitle: { fontSize: 20, fontWeight: "700", color: "#2F855A" },
  modalCloseButton: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#F3F4F6", justifyContent: "center", alignItems: "center" },
  modalBadge: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12, alignSelf: "flex-start", marginBottom: 20 },
  modalBadgeText: { fontSize: 14, color: "#fff", fontWeight: "700" },
  modalDescription: { fontSize: 15, color: "#6B7280", lineHeight: 22, marginBottom: 20 },
  modalSectionTitle: { fontSize: 17, fontWeight: "700", color: "#374151", marginBottom: 12, marginTop: 8 },
  modalExamples: { fontSize: 15, color: "#6B7280", marginBottom: 20, lineHeight: 22 },
  modalBenefitItem: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  modalBenefitText: { fontSize: 15, color: "#374151", marginLeft: 12, flex: 1, lineHeight: 22 },
  completionModal: { backgroundColor: "#fff", borderRadius: 16, padding: 32, alignItems: "center", width: "90%", shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 12, elevation: 8 },
  completionIconContainer: { width: 80, height: 80, borderRadius: 40, backgroundColor: "#E6FFFA", justifyContent: "center", alignItems: "center", marginBottom: 20 },
  completionTitle: { fontSize: 26, fontWeight: "800", color: "#2F855A", marginBottom: 16, textAlign: "center" },
  completionText: { fontSize: 16, color: "#2F855A", textAlign: "center", lineHeight: 24, marginBottom: 24 },
  completionButton: { backgroundColor: "#2F855A", paddingHorizontal: 32, paddingVertical: 16, borderRadius: 12, flexDirection: "row", alignItems: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  completionButtonText: { fontSize: 17, fontWeight: "700", color: "#fff" }
});



