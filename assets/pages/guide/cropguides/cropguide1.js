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
  Linking,
} from "react-native"
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons"
import { useNavigation } from "@react-navigation/native"


const TRANSLATIONS = {
  en: {
    headerTitle: "Crop Rotation Planning",
    progressTitle: "Your Progress",
    complete: "Complete",
    nextUp: "Next Up:",
    tapToContinue: "Tap to continue",
    steps: [
      { title: "Understand Why Rotation Matters", icon: "sprout" },
      { title: "Soil Health and Microbial Activity", icon: "leaf" },
      { title: "Design Your Rotation Plan", icon: "clipboard-text-outline" },
      { title: "Plan Over Multiple Seasons", icon: "calendar" },
      { title: "Monitor, Adjust, and Measure", icon: "chart-line" },
      { title: "Beginner's Action Steps", icon: "checkbox-marked-circle-outline" },
    ],
    cropGroups: {
      legumes: {
        name: "Legumes",
        role: "Add nitrogen to the soil",
        examples: ["Kadyos", "Patani", "Peanuts"],
        description: "These crops fix nitrogen from the air and add it to the soil, naturally fertilizing your garden for the next crops.",
        benefits: ["Add nitrogen to the soil", "Improve soil structure", "Work well in rainy weather"],
      },
      leafy: {
        name: "Leafy Greens",
        role: "Use large amounts of nitrogen",
        examples: ["Kangkong", "Kalamunggay"],
        description: "Fast-growing crops that consume the nitrogen-rich soil nutrients that legumes have provided.",
        benefits: ["Quick harvest cycles", "High nutritional value", "Use nitrogen efficiently"],
      },
      fruiting: {
        name: "Fruiting Crops",
        role: "Require nutrient-rich soil for higher yield",
        examples: ["Tomato", "Squash"],
        description: "Heavy feeders that require balanced nutrients, especially phosphorus and potassium for fruit development.",
        benefits: ["High yield potential", "Long harvest season", "Valuable market crops"],
      },
      root: {
        name: "Root Crops",
        role: "Use deeper nutrients and loosen soil",
        examples: ["Camote", "Cassava", "Carrot"],
        description: "These crops use moderate nutrients and help break up compacted soil with their root systems.",
        benefits: ["Break up compacted soil", "Use nutrients efficiently", "Store well after harvest"],
      },
      cover: {
        name: "Cover Crops / Fallow",
        role: "Rest and replenish the soil",
        examples: ["Monggo", "Wheat", "none"],
        description: "Cover crops or fallow periods that allow soil to rest and regenerate nutrients naturally.",
        benefits: ["Rest the soil", "Add organic matter", "Prevent soil erosion"],
      },
    },
    stepContent: {
      whyImportant: {
        title: "Understand Why Rotation Matters",
        subtitle: "Why Rotate Crops?",
        description:
          "Crop rotation is a key practice that enhances soil fertility, improves yields, and promotes sustainable farming. Long-term field trials have proven that rotating crops—such as planting sweet potato or legumes (like peanut or soybean) before wheat or maize—offers multiple benefits. Studies have shown that crop rotation can increase yields by up to 38%, raise farmer income by 20%, enhance soil carbon storage, and reduce greenhouse gas emissions by as much as 88%.\n\nThese findings are supported by a six-year field study conducted from 2016 to 2022 in China’s North Plain, which compared traditional wheat–maize farming systems with diversified rotations.",
        benefits: [
          "Increase yields by up to 38%",
          "Raise farmer income by 20%",
          "Enhance soil carbon storage",
          "Reduce greenhouse gas emissions by as much as 88%",
        ],
        evidenceTitle: "Scientific Evidence",
        sources: [
          {
            authors: "Sun, Y., Yang, X., Elsgaard, L., Du, T., Siddique, K.H.M., Kang, S., & Butterbach-Bahl, K.",
            year: "2024",
            title: "Diversified crop rotations improve soil microbial communities and functions in a six-year field experiment",
            journal: "Journal of Environmental Management",
            volume: "370",
            article: "122604",
            doi: "https://doi.org/10.1016/j.jenvman.2024.122604",
          },
          {
            authors: "Yang, X., Xiong, J., Du, T., et al.",
            year: "2024",
            title: "Diversifying crop rotation increases food production, reduces net greenhouse gas emissions and improves soil health",
            journal: "Nature Communications",
            volume: "15",
            article: "198",
            doi: "https://doi.org/10.1038/s41467-023-44464-9",
          },
        ],
        button: "Got It! Let's Continue",
      },
      whatItDoes: {
        title: "Soil Health and Microbial Activity",
        description:
          "A six-year field experiment (2016–2022) revealed that rotating crops such as legumes and sweet potatoes before cereals significantly increases beneficial soil microbes. These microbes enhance nutrient cycling, particularly nitrogen and carbon, and help suppress pests and diseases that commonly accumulate in monoculture systems.",
        soilBenefits: [
          "Boosts beneficial microbial communities",
          "Improves soil nutrient recycling",
          "Reduces disease and pest buildup in long-term fields",
        ],
        yieldsTitle: "Yields and Climate Resilience",
        yieldsDescription:
          "A global satellite study conducted in 2025 confirmed that farmers who select the right “precrop” (previous crop) can sustain yield even under changing weather conditions. Legume-based rotations were especially effective in wet seasons, while localized crop choices improved long-term soil structure and resilience.",
        yieldsSources: [
          {
            authors: "Kluger, D. M., Di Tommaso, S., & Lobell, D. B.",
            year: "2025",
            title: "Precrop payoffs: Causal machine learning reveals large but variable yield benefits of crop rotation in major breadbaskets",
            journal: "arXiv (Version 2)",
            doi: "https://doi.org/10.48550/arXiv.2506.02384",
          },
          {
            authors: "Fenz, S., Neubauer, T., Friedel, J. K., & Wohlmuth, M.-L.",
            year: "2023",
            title: "AI- and data-driven crop rotation planning",
            journal: "Computers and Electronics in Agriculture",
            volume: "212",
            article: "108160",
            doi: "https://doi.org/10.1016/j.compag.2023.108160",
          },
          {
            authors: "Peltonen-Sainio, P., Jauhiainen, L., Honkavaara, E., Wittke, S., Karjalainen, M., & Puttonen, E.",
            year: "2019",
            title: "Pre-crop Values From Satellite Images for Various Previous and Subsequent Crop Combinations",
            journal: "Frontiers in Plant Science",
            volume: "10",
            article: "462",
            doi: "https://doi.org/10.3389/fpls.2019.00462",
          },
        ],
        button: "Ready to Plan!",
      },
      howToPlan: {
        title: "Design Your Rotation Plan",
        subtitle: "Follow Crop Group Rules",
        description:
          "Effective crop rotation relies on grouping crops based on how they interact with and affect soil nutrients. The table below illustrates common crop groups and their soil roles:",
        tipTitle: "Traditional planting advice follows the sequence:",
        tipText: "“Leaf follows legumes, fruits follow leaves, roots follow fruits, then return to legumes.”",
        scientificSupport:
          "Rusdiansyah, A., Malano, S. N., Isnaini, F., & Dewi, R. S. (2023). Optimization model of crop planning considering crop rotation with adjacency plots and nutrient cycling. Agriculture and Natural Resources, 57(4), 569–578. https://li01.tci-thaijo.org/index.php/anres/article/view/260446",
        button: "Let's Plan Seasons!",
      },
      planSeasons: {
        title: "Plan Over Multiple Seasons",
        subtitle: "A multi-year rotation plan allows farmers to balance nutrient use, reduce pest cycles, and improve long-term soil health. The example below outlines a four-year rotation plan.",
        rows: [
          { year: "Year 1", crop: "Legumes (Mungbean, Peanut)", purpose: "Add nitrogen to soil" },
          { year: "Year 2", crop: "Leafy Greens (Kangkong, Lettuce)", purpose: "Use available nitrogen and grow fast" },
          { year: "Year 3", crop: "Fruiting Crops (Tomato, Squash)", purpose: "Require nutrient-rich soil for high yield" },
          { year: "Year 4", crop: "Root Crops (Cassava, Carrot) + Fallow Period", purpose: "Use deeper nutrients and loosen soil" },
        ],
        button: "Perfect! Let's Monitor",
      },
      checkAndChange: {
        title: "Monitor, Adjust, and Measure",
        subtitle: "Successful crop rotation requires regular monitoring and adjustment. Farmers should document performance after each season and evaluate soil health indicators.",
        practices: [
          "Track crop yields after each rotation cycle.",
          "Conduct annual soil tests to assess nitrogen, phosphorus, and potassium (N-P-K) levels.",
          "Adjust crop choices based on rainfall patterns and seasonal changes.",
          "Identify recurring pest or nutrient issues and modify the rotation sequence accordingly.",
        ],
        button: "Great! Show Me First Steps",
      },
      firstSteps: {
        title: "Beginner’s Action Steps",
        subtitle: "Follow these simple steps to start:",
        steps: [
          { title: "Group crops using the crop group table.", description: "" },
          { title: "Create a 3- to 4-year rotation schedule suited to your available land.", description: "" },
          { title: "Include fallow or cover crops between major rotations.", description: "" },
          { title: "Record crop performance and soil test results each season.", description: "" },
          { title: "When possible, validate your plan through laboratory analysis for soil health verification.", description: "" },
        ],
        button: "I'm Ready to Start!",
      },
    },
    modal: {
      examples: "Examples:",
      benefits: "Benefits:",
      completionTitle: "Guide Complete!",
      completionText: "You've mastered the fundamentals of crop rotation planning. Your crops and soil will thank you for this knowledge!",
      completionButton: "Amazing!",
    },
  },
  tl: {
    headerTitle: "Pagpaplano ng Pag-ikot ng Pananim",
    progressTitle: "Inyong Progreso",
    complete: "Tapos na",
    nextUp: "Susunod:",
    tapToContinue: "Pindutin para magpatuloy",
    steps: [
      { title: "Unawain Kung Bakit Mahalaga ang Pag-ikot ng Pananim", icon: "sprout" },
      { title: "Kalusugan ng Lupa at Microbial Activity", icon: "leaf" },
      { title: "Disenyo ng Iyong Rotation Plan", icon: "clipboard-text-outline" },
      { title: "Pagpaplano sa Maramihang Panahon", icon: "calendar" },
      { title: "Pagsubaybay, Pag-aayos, at Pagsusukat", icon: "chart-line" },
      { title: "Mga Hakbang Para sa mga Baguhan", icon: "checkbox-marked-circle-outline" },
    ],
    cropGroups: {
      legumes: {
        name: "Legumes",
        role: "Nagdadagdag ng nitrogen sa lupa",
        examples: ["Kadyos", "Patani", "Mani"],
        description: "Ang mga pananim na ito ay kumukuha ng nitrogen mula sa hangin at inilalagay sa lupa, natural na nagpapataba para sa susunod.",
        benefits: ["Nagdadagdag ng nitrogen sa lupa", "Pinapabutiuti ang istraktura ng lupa", "Mahusay sa tag-ulan"],
      },
      leafy: {
        name: "Leafy Greens",
        role: "Malakas gumamit ng nitrogen",
        examples: ["Kangkong", "Malunggay"],
        description: "Mabilis lumaki at gumagamit ng nitrogen na naipon mula sa legumes.",
        benefits: ["Mabilis na ani", "Mataas na nutritional value", "Epektibong gumagamit ng nitrogen"],
      },
      fruiting: {
        name: "Fruiting Crops",
        role: "Nangangailangan ng mayamang sustansya",
        examples: ["Kamatis", "Kalabasa"],
        description: "Nangangailangan ng phosphorus at potassium para sa mas mataas na ani.",
        benefits: ["Mataas na ani", "Mahabang panahon ng pag-ani", "Mahalaga sa merkado"],
      },
      root: {
        name: "Root Crops",
        role: "Ginagamit ang sustansyang nasa ilalim at lumuluwag ang lupa",
        examples: ["Kamote", "Kamoteng Kahoy", "Karot"],
        description: "Gumagamit ng katamtamang sustansya at tumutulong lumuwag ang lupa.",
        benefits: ["Lumuluwag ang matigas na lupa", "Epektibong gumagamit ng sustansya", "Matagal na nakakaimbak"],
      },
      cover: {
        name: "Cover Crops / Fallow",
        role: "Nagpapahinga at nagbabalik ng sustansya sa lupa",
        examples: ["Monggo", "Trigo", "o wala"],
        description: "Nagpapahinga sa lupa at natural na nagre-regenerate ng sustansya.",
        benefits: ["Nagpapahinga sa lupa", "Nagdadagdag ng organic matter", "Pumipigil sa soil erosion"],
      },
    },
    stepContent: {
      whyImportant: {
        title: "Unawain Kung Bakit Mahalaga ang Pag-ikot ng Pananim",
        subtitle: "Bakit kailangang mag-ikot ng pananim?",
        description:
          "Ang crop rotation ay pangunahing gawain na nagpapahusay sa fertility ng lupa, nagpapataas ng ani, at nagtataguyod ng sustainable farming. Napatunayan ng pangmatagalang field trials na kahit simpleng pag-ikot—tulad ng pagtatanim ng kamote o legumes (hal. mani o soybean) bago ang trigo o mais—ay nagbibigay ng maraming benepisyo. Ipinapakita ng mga pag-aaral na ang crop rotation ay maaaring magpataas ng ani ng hanggang 38%, magpataas ng kita ng magsasaka ng 20%, mag-imbak ng mas maraming carbon sa lupa, at magpababa ng greenhouse gas emissions ng hanggang 88%.\n\nAng mga natuklasang ito ay sinusuportahan ng anim na taong field study (2016–2022) sa North Plain ng China, na nagkumpara ng tradisyunal na wheat–maize system sa diversified rotations.",
        benefits: [
          "Magpataas ng ani ng hanggang 38%",
          "Magpataas ng kita ng magsasaka ng 20%",
          "Mag-imbak ng mas maraming carbon sa lupa",
          "Magpababa ng greenhouse gas emissions ng hanggang 88%",
        ],
        evidenceTitle: "Siyentipikong Katibayan",
        sources: [
          {
            authors: "Sun, Y., Yang, X., Elsgaard, L., Du, T., Siddique, K.H.M., Kang, S., & Butterbach-Bahl, K.",
            year: "2024",
            title: "Diversified crop rotations improve soil microbial communities and functions in a six-year field experiment",
            journal: "Journal of Environmental Management",
            volume: "370",
            article: "122604",
            doi: "https://doi.org/10.1016/j.jenvman.2024.122604",
          },
          {
            authors: "Yang, X., Xiong, J., Du, T., et al.",
            year: "2024",
            title: "Diversifying crop rotation increases food production, reduces net greenhouse gas emissions and improves soil health",
            journal: "Nature Communications",
            volume: "15",
            article: "198",
            doi: "https://doi.org/10.1038/s41467-023-44464-9",
          },
        ],
        button: "Nakuha Ko! Magpatuloy Tayo",
      },
      whatItDoes: {
        title: "Kalusugan ng Lupa at mga Mikrobyo",
        description:
          "Sa anim na taong field experiment (2016–2022) napatunayan na ang pag-ikot ng mga pananim tulad ng legumes at kamote bago ang cereals ay nagpapataas ng kapaki-pakinabang na soil microbes. Ang mga mikrobyo ay nagpapahusay sa nutrient cycling, lalo na ng nitrogen at carbon, at tumutulong na supilin ang mga peste at sakit na karaniwang dumarami sa monoculture.",
        soilBenefits: [
          "Pinapataas ang kapaki-pakinabang na microbial communities",
          "Pinapabuti ang nutrient recycling",
          "Binabawasan ang sakit at peste sa mahabang panahon",
        ],
        yieldsTitle: "Ani at Climate Resilience",
        yieldsDescription:
          "Isang global satellite study noong 2025 ang nagpatunay na ang mga magsasaka na pumipili ng tamang “precrop” ay nakakapagpanatili ng ani kahit sa pabago-bagong panahon. Epektibo ang legume-based rotations sa tag-ulan, habang ang lokal na pagpili ng pananim ay nagpapabuti sa long-term soil structure at resilience.",
        yieldsSources: [
          {
            authors: "Kluger, D. M., Di Tommaso, S., & Lobell, D. B.",
            year: "2025",
            title: "Precrop payoffs: Causal machine learning reveals large but variable yield benefits of crop rotation in major breadbaskets",
            journal: "arXiv (Version 2)",
            doi: "https://doi.org/10.48550/arXiv.2506.02384",
          },
          {
            authors: "Fenz, S., Neubauer, T., Friedel, J. K., & Wohlmuth, M.-L.",
            year: "2023",
            title: "AI- and data-driven crop rotation planning",
            journal: "Computers and Electronics in Agriculture",
            volume: "212",
            article: "108160",
            doi: "https://doi.org/10.1016/j.compag.2023.108160",
          },
          {
            authors: "Peltonen-Sainio, P., Jauhiainen, L., Honkavaara, E., Wittke, S., Karjalainen, M., & Puttonen, E.",
            year: "2019",
            title: "Pre-crop Values From Satellite Images for Various Previous and Subsequent Crop Combinations",
            journal: "Frontiers in Plant Science",
            volume: "10",
            article: "462",
            doi: "https://doi.org/10.3389/fpls.2019.00462",
          },
        ],
        button: "Handa na Magplano!",
      },
      howToPlan: {
        title: "Disenyo ng Iyong Rotation Plan",
        subtitle: "Sundin ang Mga Patakaran sa Bawat Grupo ng Pananim",
        description:
          "Ang epektibong crop rotation ay nakabatay sa pag-grupo ng mga pananim ayon sa kanilang interaksyon sa sustansya ng lupa. Ang talahanayan sa ibaba ay nagpapakita ng mga karaniwang grupo at ang kanilang papel sa lupa:",
        tipTitle: "Tradisyunal na payo sa pagtatanim:",
        tipText: "“Dahon kasunod ng legumes, bunga kasunod ng dahon, ugat kasunod ng bunga, tapos balik ulit sa legumes.”",
        scientificSupport:
          "Rusdiansyah, A., Malano, S. N., Isnaini, F., & Dewi, R. S. (2023). Optimization model of crop planning considering crop rotation with adjacency plots and nutrient cycling. Agriculture and Natural Resources, 57(4), 569–578. https://li01.tci-thaijo.org/index.php/anres/article/view/260446",
        button: "Magplano Tayo ng mga Panahon!",
      },
      planSeasons: {
        title: "Pagpaplano sa Maramihang Panahon ng Pagtatanim",
        subtitle: "Ang multi-year rotation plan ay nagbibigay-daan sa pagbabalanse ng paggamit ng sustansya, pagbabawas ng pest cycles, at pagpapabuti ng long-term soil health. Narito ang halimbawa ng apat na taong rotation plan.",
        rows: [
          { year: "Taon 1", crop: "Legumes (Munggo, Mani)", purpose: "Dagdag nitrogen sa lupa" },
          { year: "Taon 2", crop: "Leafy Greens (Kangkong, Lettuce)", purpose: "Gamitin ang naipong nitrogen at mabilis tumubo" },
          { year: "Taon 3", crop: "Fruiting Crops (Kamatis, Kalabasa)", purpose: "Nangangailangan ng mayamang sustansya para sa mas mataas na ani" },
          { year: "Taon 4", crop: "Root Crops (Kamoteng Kahoy, Karot) + Fallow Period", purpose: "Ginagamit ang sustansyang nasa ilalim at nakatutulong lumuwag ang lupa" },
        ],
        button: "Perpekto! Bantayan Natin",
      },
      checkAndChange: {
        title: "Pagsubaybay, Pag-aayos, at Pagsusukat",
        subtitle: "Ang matagumpay na crop rotation ay nangangailangan ng regular na monitoring at adjustment. Dapat idokumento ng mga magsasaka ang performance pagkatapos ng bawat season at suriin ang soil health indicators.",
        practices: [
          "Subaybayan ang ani pagkatapos ng bawat rotation cycle.",
          "Magsagawa ng taunang soil test para sa nitrogen, phosphorus, at potassium (N-P-K) levels.",
          "Ayusin ang pagpili ng pananim batay sa pattern ng ulan at seasonal changes.",
          "Tukuyin ang paulit-ulit na peste o nutrient issues at baguhin ang rotation sequence kung kinakailangan.",
        ],
        button: "Magaling! Ipakita ang Unang mga Hakbang",
      },
      firstSteps: {
        title: "Mga Hakbang Para sa mga Baguhan",
        subtitle: "Sundin ang mga simpleng hakbang na ito:",
        steps: [
          { title: "Igrupo ang mga pananim gamit ang crop group table.", description: "" },
          { title: "Gumawa ng 3- hanggang 4-taong rotation schedule na angkop sa iyong lupa.", description: "" },
          { title: "Isama ang fallow o cover crops sa pagitan ng major rotations.", description: "" },
          { title: "Itala ang performance ng pananim at resulta ng soil test sa bawat season.", description: "" },
          { title: "Kapag maaari, i-validate ang plano sa pamamagitan ng laboratory soil analysis.", description: "" },
        ],
        button: "Handa na Akong Magsimula!",
      },
    },
    modal: {
      examples: "Mga Halimbawa:",
      benefits: "Mga Benepisyo:",
      completionTitle: "Tapos na ang Gabay!",
      completionText: "Natutunan ninyo na ang mga pangunahing kaalaman sa pagpaplano ng crop rotation. Magpapasalamat sa inyo ang inyong mga pananim at lupa dahil sa kaalamang ito!",
      completionButton: "Kahanga-hanga!",
    },
  },
}


const CROP_GROUPS = {
  legumes: { color: "#16A34A", bgColor: "#DCFCE7", icon: "sprout" },
  leafy: { color: "#059669", bgColor: "#A7F3D0", icon: "leaf" },
  fruiting: { color: "#DC2626", bgColor: "#FEE2E2", icon: "fruit-cherries" },
  root: { color: "#EA580C", bgColor: "#FED7AA", icon: "carrot" },
  cover: { color: "#7C3AED", bgColor: "#EDE9FE", icon: "barley" },
}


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
            <MaterialCommunityIcons name="check-circle" size={16} color="#16A34A" style={{ marginRight: 4 }} />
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


const CropGroupCard = ({ groupKey, group, onPress, t, interactive = false }) => (
  <TouchableOpacity
    style={[styles.cropGroupCard, { backgroundColor: group.bgColor }]}
    onPress={interactive ? () => onPress(groupKey) : undefined}
    activeOpacity={interactive ? 0.7 : 1}
    disabled={!interactive}
  >
    <MaterialCommunityIcons name={group.icon} size={36} color="#374151" style={{ marginRight: 16 }} />
    <View style={styles.cropGroupInfo}>
      <Text style={styles.cropGroupName}>{t.cropGroups[groupKey].name}</Text>
      <View style={[styles.cropGroupBadge, { backgroundColor: group.color }]}>
        <Text style={styles.cropGroupBadgeText}>{t.cropGroups[groupKey].role}</Text>
      </View>
      <Text style={styles.cropGroupExamples}>
        {t.modal.examples} {t.cropGroups[groupKey].examples.join(", ")}
      </Text>
    </View>
    {interactive && <MaterialCommunityIcons name="chevron-right" size={20} color={group.color} />}
  </TouchableOpacity>
)


const CompleteButton = ({ onPress, children, isLoading = false }) => (
  <TouchableOpacity style={styles.completeButton} onPress={onPress} disabled={isLoading} activeOpacity={0.8}>
    <Text style={styles.completeButtonText}>{children}</Text>
    <MaterialCommunityIcons name="chevron-right" size={20} color="#fff" />
  </TouchableOpacity>
)


export default function EnhancedCropGuide() {
  const navigation = useNavigation()
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState([])
  const [selectedCropGroup, setSelectedCropGroup] = useState(null)
  const [showCropModal, setShowCropModal] = useState(false)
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


  const handleCropGroupPress = (groupKey) => {
    setSelectedCropGroup({
      ...CROP_GROUPS[groupKey],
      ...t.cropGroups[groupKey],
      key: groupKey,
    })
    setShowCropModal(true)
  }


  const renderReference = (sources) => (
    <View style={styles.referenceContainer}>
      <Text style={styles.referenceTitle}>Sources:</Text>
      {sources.map((src, i) => (
        <View key={i} style={{ marginBottom: 12 }}>
          <Text style={styles.referenceText}>
            {src.authors} ({src.year}). {src.title}. {src.journal}
            {src.volume ? `, ${src.volume}` : ""}{src.article ? `, ${src.article}` : ""}.
          </Text>
          <TouchableOpacity onPress={() => Linking.openURL(src.doi)}>
            <Text style={styles.doiLink}>DOI: {src.doi}</Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  )


  const renderWhyImportantStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.whyImportant.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.whyImportant.subtitle}</Text>
      <Text style={styles.description}>{t.stepContent.whyImportant.description}</Text>


      <View style={styles.benefitsCard}>
        {t.stepContent.whyImportant.benefits.map((b, i) => (
          <View key={i} style={styles.benefitItem}>
            <MaterialCommunityIcons name="check-circle" size={18} color="#16A34A" />
            <Text style={styles.benefitText}>{b}</Text>
          </View>
        ))}
      </View>


      <View style={styles.evidenceCard}>
        <Text style={styles.evidenceTitle}>{t.stepContent.whyImportant.evidenceTitle}</Text>
        {renderReference(t.stepContent.whyImportant.sources)}
      </View>


      <CompleteButton onPress={() => handleStepComplete(0)} isLoading={isNavigating}>
        {t.stepContent.whyImportant.button}
      </CompleteButton>
    </View>
  )


  const renderWhatItDoesStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.whatItDoes.title}</Text>
      <Text style={styles.description}>{t.stepContent.whatItDoes.description}</Text>


      <View style={styles.benefitsCard}>
        {t.stepContent.whatItDoes.soilBenefits.map((b, i) => (
          <View key={i} style={styles.benefitItem}>
            <MaterialCommunityIcons name="check-circle" size={18} color="#16A34A" />
            <Text style={styles.benefitText}>{b}</Text>
          </View>
        ))}
      </View>


      <Text style={styles.sectionTitle}>{t.stepContent.whatItDoes.yieldsTitle}</Text>
      <Text style={styles.description}>{t.stepContent.whatItDoes.yieldsDescription}</Text>


      <View style={styles.evidenceCard}>
        {renderReference(t.stepContent.whatItDoes.yieldsSources)}
      </View>


      <CompleteButton onPress={() => handleStepComplete(1)} isLoading={isNavigating}>
        {t.stepContent.whatItDoes.button}
      </CompleteButton>
    </View>
  )


  const renderHowToPlanStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.howToPlan.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.howToPlan.subtitle}</Text>
      <Text style={styles.description}>{t.stepContent.howToPlan.description}</Text>


      <View style={styles.cropGroupsContainer}>
        {Object.entries(CROP_GROUPS).map(([key, group]) => (
          <CropGroupCard
            key={key}
            groupKey={key}
            group={group}
            onPress={handleCropGroupPress}
            t={t}
            interactive={true}
          />
        ))}
      </View>


      <View style={styles.tipCard}>
        <MaterialCommunityIcons name="lightbulb-outline" size={24} color="#D97706" />
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>{t.stepContent.howToPlan.tipTitle}</Text>
          <Text style={styles.tipText}>{t.stepContent.howToPlan.tipText}</Text>
          <Text style={styles.scientificSupport}>{t.stepContent.howToPlan.scientificSupport}</Text>
        </View>
      </View>


      <CompleteButton onPress={() => handleStepComplete(2)} isLoading={isNavigating}>
        {t.stepContent.howToPlan.button}
      </CompleteButton>
    </View>
  )


  const renderPlanSeasonsStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.planSeasons.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.planSeasons.subtitle}</Text>


      <View style={styles.rotationTable}>
        <View style={styles.rotationHeader}>
          <Text style={styles.rotationHeaderYear}>Year</Text>
          <Text style={styles.rotationHeaderText}>Suggested Crops</Text>
          <Text style={styles.rotationHeaderText}>Main Benefit</Text>
        </View>


        {t.stepContent.planSeasons.rows.map((row, i) => (
          <View key={i} style={styles.rotationRow}>
            <View style={styles.yearCell}><Text style={styles.yearText}>{row.year}</Text></View>
            <View style={styles.plotCell}><Text style={styles.plotName}>{row.crop}</Text></View>
            <View style={styles.purposeCell}><Text style={styles.purposeText}>{row.purpose}</Text></View>
          </View>
        ))}
      </View>


      <CompleteButton onPress={() => handleStepComplete(3)} isLoading={isNavigating}>
        {t.stepContent.planSeasons.button}
      </CompleteButton>
    </View>
  )


  const renderCheckAndChangeStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.checkAndChange.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.checkAndChange.subtitle}</Text>


      <View style={styles.monitoringGrid}>
        {t.stepContent.checkAndChange.practices.map((p, i) => (
          <View key={i} style={styles.monitoringItem}>
            <View style={styles.monitoringIconContainer}>
              <MaterialCommunityIcons
                name={["eye-outline", "flask-outline", "weather-rainy", "alert-outline"][i]}
                size={20}
                color="#16A34A"
              />
            </View>
            <View style={styles.monitoringItemContent}>
              <Text style={styles.monitoringItemTitle}>{p}</Text>
            </View>
          </View>
        ))}
      </View>


      <CompleteButton onPress={() => handleStepComplete(4)} isLoading={isNavigating}>
        {t.stepContent.checkAndChange.button}
      </CompleteButton>
    </View>
  )


  const renderFirstStepsStep = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>{t.stepContent.firstSteps.title}</Text>
      <Text style={styles.stepSubtitle}>{t.stepContent.firstSteps.subtitle}</Text>


      <View style={styles.actionStepsContainer}>
        {t.stepContent.firstSteps.steps.map((s, i) => (
          <View key={i} style={styles.actionStepCard}>
            <View style={styles.stepNumberBadge}>
              <Text style={styles.stepNumber}>{i + 1}</Text>
            </View>
            <View style={styles.actionStepContent}>
              <Text style={styles.actionStepTitle}>{s.title}</Text>
            </View>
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
      renderWhyImportantStep,
      renderWhatItDoesStep,
      renderHowToPlanStep,
      renderPlanSeasonsStep,
      renderCheckAndChangeStep,
      renderFirstStepsStep,
    ]
    return steps[currentStep]?.() || null
  }


  const progress = (completedSteps.length / t.steps.length) * 100


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F0FDF4" />


      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={20} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t.headerTitle}</Text>
        <LanguageToggle currentLanguage={language} onLanguageChange={setLanguage} />
      </View>


      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <ProgressBar progress={progress} completedSteps={completedSteps.length} totalSteps={t.steps.length} t={t} />
        <StepNavigation steps={t.steps} currentStep={currentStep} completedSteps={completedSteps} onStepPress={setCurrentStep} />
        {renderStepContent()}
      </ScrollView>


      <Modal visible={showCropModal} animationType="slide" transparent onRequestClose={() => setShowCropModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedCropGroup && (
              <>
                <View style={styles.modalHeader}>
                  <View style={styles.modalTitleContainer}>
                    <MaterialCommunityIcons name={selectedCropGroup.icon} size={28} color="#16A34A" style={{ marginRight: 12 }} />
                    <Text style={styles.modalTitle}>{selectedCropGroup.name}</Text>
                  </View>
                  <TouchableOpacity onPress={() => setShowCropModal(false)} style={styles.modalCloseButton}>
                    <MaterialCommunityIcons name="close" size={24} color="#6B7280" />
                  </TouchableOpacity>
                </View>
                <View style={[styles.modalBadge, { backgroundColor: selectedCropGroup.color }]}>
                  <Text style={styles.modalBadgeText}>{selectedCropGroup.role}</Text>
                </View>
                <Text style={styles.modalDescription}>{selectedCropGroup.description}</Text>
                <Text style={styles.modalSectionTitle}>{t.modal.examples}</Text>
                <Text style={styles.modalExamples}>{selectedCropGroup.examples.join(", ")}</Text>
                <Text style={styles.modalSectionTitle}>{t.modal.benefits}</Text>
                {selectedCropGroup.benefits.map((b, i) => (
                  <View key={i} style={styles.modalBenefitItem}>
                    <MaterialCommunityIcons name="check-circle" size={16} color="#16A34A" />
                    <Text style={styles.modalBenefitText}>{b}</Text>
                  </View>
                ))}
              </>
            )}
          </View>
        </View>
      </Modal>


      <Modal visible={showCompletionModal} animationType="fade" transparent onRequestClose={() => setShowCompletionModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.completionModal}>
            <View style={styles.completionIconContainer}>
              <Ionicons name="trophy-outline" size={48} color="#16A34A" />
            </View>
            <Text style={styles.completionTitle}>{t.modal.completionTitle}</Text>
            <Text style={styles.completionText}>{t.modal.completionText}</Text>
            <TouchableOpacity style={styles.completionButton} onPress={() => setShowCompletionModal(false)}>
              <Text style={styles.completionButtonText}>{t.modal.completionButton}</Text>
              <MaterialCommunityIcons name="check" size={20} color="#fff" style={{ marginLeft: 8 }} />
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
  evidenceCard: { backgroundColor: "#EFF6FF", padding: 20, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: "#DBEAFE" },
  evidenceTitle: { fontSize: 18, fontWeight: "700", color: "#1E40AF", marginBottom: 12 },
  cropGroupsContainer: { marginBottom: 24 },
  cropGroupCard: { flexDirection: "row", alignItems: "center", padding: 20, borderRadius: 12, marginBottom: 16, borderWidth: 1, borderColor: "#E5E7EB" },
  cropGroupInfo: { flex: 1 },
  cropGroupName: { fontSize: 18, fontWeight: "700", color: "#374151", marginBottom: 8 },
  cropGroupBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, alignSelf: "flex-start", marginBottom: 8 },
  cropGroupBadgeText: { fontSize: 12, color: "#fff", fontWeight: "600" },
  cropGroupExamples: { fontSize: 14, color: "#6B7280", lineHeight: 20 },
  tipCard: { flexDirection: "row", alignItems: "flex-start", backgroundColor: "#FFFBEB", padding: 20, borderRadius: 12, borderWidth: 1, borderColor: "#FDE68A", marginBottom: 24 },
  tipContent: { flex: 1, marginLeft: 12 },
  tipTitle: { fontSize: 16, fontWeight: "700", color: "#D97706", marginBottom: 8 },
  tipText: { fontSize: 15, color: "#D97706", lineHeight: 22, fontStyle: "italic" },
  scientificSupport: { fontSize: 13, color: "#6B7280", marginTop: 8, lineHeight: 20 },
  rotationTable: { marginBottom: 24 },
  rotationHeader: { flexDirection: "row", backgroundColor: "#F9FAFB", paddingVertical: 8, paddingHorizontal: 2, borderRadius: 8, marginBottom: 8, borderWidth: 1, borderColor: "#E5E7EB", alignItems: "center", justifyContent: "space-between" },
  rotationHeaderText: { flex: 1, fontSize: 15, fontWeight: "700", color: "#374151", paddingHorizontal: 4, marginRight: 20 },
  rotationHeaderYear: { flex: 1, textAlign: "center", fontSize: 15, fontWeight: "700", color: "#374151", paddingHorizontal: 10, paddingRight: 20 },
  rotationRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8, paddingHorizontal: 8 },
  yearCell: { flex: 1, backgroundColor: "#F9FAFB", padding: 12, borderRadius: 8, justifyContent: "center", alignItems: "center", marginRight: 8, borderWidth: 1, borderColor: "#E5E7EB" },
  yearText: { fontSize: 14, fontWeight: "700", color: "#374151" },
  plotCell: { flex: 1.5, backgroundColor: "#F0FDF4", padding: 12, borderRadius: 8, justifyContent: "center", alignItems: "center", marginRight: 8, borderWidth: 1, borderColor: "#BBF7D0" },
  plotName: { fontSize: 13, fontWeight: "600", textAlign: "center", color: "#374151" },
  purposeCell: { flex: 2.5, backgroundColor: "#FEF3C7", padding: 12, borderRadius: 8, justifyContent: "center", borderWidth: 1, borderColor: "#FDBA74" },
  purposeText: { fontSize: 13, color: "#92400E", textAlign: "center" },
  monitoringGrid: { marginBottom: 24 },
  monitoringItem: { flexDirection: "row", alignItems: "flex-start", marginBottom: 20, backgroundColor: "#F9FAFB", padding: 16, borderRadius: 12, borderWidth: 1, borderColor: "#E5E7EB" },
  monitoringIconContainer: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#DCFCE7", justifyContent: "center", alignItems: "center", marginRight: 16 },
  monitoringItemContent: { flex: 1 },
  monitoringItemTitle: { fontSize: 16, fontWeight: "700", color: "#374151", marginBottom: 4 },
  monitoringItemDescription: { fontSize: 14, color: "#6B7280", lineHeight: 20 },
  actionStepsContainer: { marginBottom: 24 },
  actionStepCard: { flexDirection: "row", alignItems: "flex-start", borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 12, padding: 20, marginBottom: 16, backgroundColor: "#fff" },
  stepNumberBadge: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#16A34A", justifyContent: "center", alignItems: "center", marginRight: 16 },
  stepNumber: { fontSize: 16, fontWeight: "700", color: "#fff" },
  actionStepContent: { flex: 1 },
  actionStepTitle: { fontSize: 17, fontWeight: "700", color: "#374151", marginBottom: 8 },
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
  referenceContainer: { marginTop: 16, padding: 16, backgroundColor: "#F0FDF4", borderRadius: 8, borderWidth: 1, borderColor: "#BBF7D0" },
  referenceTitle: { fontSize: 15, fontWeight: "700", color: "#16A34A", marginBottom: 8 },
  referenceText: { fontSize: 13, color: "#374151", lineHeight: 20, marginBottom: 8 },
  doiLink: { fontSize: 13, color: "#1D4ED8", textDecorationLine: "underline" }
});



