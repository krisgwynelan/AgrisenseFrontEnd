
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function CropGuideList() {
  const navigation = useNavigation();

  const handleGoBack = () => navigation.goBack();
  const handleNavigate = (screen) => navigation.navigate(screen);

  const guides = [
    {
      id: 1,
      title: 'Crop Rotation Planning Guide',
      desc: 'Helps diversify crops to improve soil health and reduce pests.',
      img: require('../../images/C1.png'),
      screen: 'CropGuide1',
    },
    {
      id: 2,
      title: 'Organic Pest and Disease Management Guide',
      desc: 'Gives tips on integrated pest and crop monitoring tools.',
      img: require('../../images/C2.png'),
      screen: 'CropGuide2',
    },
    {
      id: 3,
      title: 'Companion Planting Technique Guide',
      desc: 'Crops that grow better together.',
      img: require('../../images/C3.png'),
      screen: 'CropGuide3',
    },
    {
      id: 4,
      title: 'Soil Moisture Management Guide',
      desc: 'Techniques to maintain the right soil moisture during dry and wet seasons.',
      img: require('../../images/C4.png'),
      screen: 'CropGuide4',
    },
    {
      id: 5,
      title: 'Soil Preparation and Testing Guide',
      desc: 'Understand soil types, pH levels, and how to prepare land for healthy crop growth.',
      img: require('../../images/C5.png'),
      screen: 'CropGuide5',
    },
    {
      id: 6,
      title: 'Smart Irrigation Method Guide',
      desc: 'Explore efficient irrigation methods that boost water savings and crop yield.',
      img: require('../../images/C6.png'),
      screen: 'CropGuide6',
    },
    {
      id: 7,
      title: 'Post-Harvest Handling and Storage Guide',
      desc: 'Reduce crop losses and preserve freshness with better post-harvest care.',
      img: require('../../images/C7.png'),
      screen: 'CropGuide7',
    },
    {
      id: 8,
      title: 'Climate and Crop Suitability Guide',
      desc: 'Match your crops to the right climate for better yields and sustainability.',
      img: require('../../images/C8.png'),
      screen: 'CropGuide8',
    },
    {
      id: 9,
      title: 'Weed Management Strategies Guide',
      desc: 'Control weeds sustainably to protect yields and conserve resources.',
      img: require('../../images/C9.png'),
      screen: 'CropGuide9',
    },
    {
      id: 10,
      title: 'Harvest Timing and Techniques Guide',
      desc: 'Learn when and how to harvest to preserve yield and reduce losses.',
      img: require('../../images/C10.png'),
      screen: 'CropGuide10',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#E3FFCE" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
            <Ionicons name="arrow-back" size={20} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerText}>Crop Guides</Text>
          <Image
            source={require('../../images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Cards */}
        <View style={styles.cardList}>
          {guides.map((guide) => (
            <View key={guide.id} style={styles.card}>
              <Image source={guide.img} style={styles.cardImage} resizeMode="cover" />
              <View style={styles.cardTextContainer}>
                <Text style={styles.cardTitle}>{guide.title}</Text>
                <Text style={styles.cardDescription}>{guide.desc}</Text>
                <TouchableOpacity
                  style={styles.startButton}
                  onPress={() => handleNavigate(guide.screen)}
                >
                  <Text style={styles.startText}>Let's start</Text>
                  <Ionicons name="arrow-forward" size={16} color="#4A6B3E" style={{ marginLeft: 6 }} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3FFCE',
  },
  scrollContainer: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 20,
    justifyContent: 'space-between',
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#4A6B3E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4A6B3E',
  },
  logo: {
    width: 32,
    height: 32,
  },
  cardList: {
    paddingHorizontal: 16,
    marginTop: 20,
  },
  card: {
    backgroundColor: '#4A6B3E',
    borderRadius: 16,
    marginBottom: 20,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: 160,
  },
  cardTextContainer: {
    padding: 16,
    backgroundColor: '#4A6B3E',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 6,
  },
  cardDescription: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 10,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 30,
  },
  startText: {
    color: '#4A6B3E',
    fontSize: 14,
    fontWeight: '600',
  },
});
