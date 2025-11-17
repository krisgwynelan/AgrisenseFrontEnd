import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
} from 'react-native';
import { SwiperFlatList } from 'react-native-swiper-flatlist';

const screenWidth = Dimensions.get('window').width;

export default function IntroScreen({ navigation }) {
  return (
    <ImageBackground
      source={require('../../images/bg.jpg')}
      style={styles.background}
    >
      <View style={styles.container}>
        <SwiperFlatList
          autoplay
          autoplayTimeout={3}
          showPagination
          paginationActiveColor="#2db14f"
          paginationDefaultColor="#bbb"
          paginationStyle={styles.pagination}
          paginationStyleItem={{
            width: 6,       // gamay ang dot
            height: 6,      // gamay ang dot
            borderRadius: 3, // rounded
            marginHorizontal: 3,
          }}
        >
          {/* ------------ Slide 1 ------------ */}
          <View style={styles.slide}>
            <Image
              source={require('../../images/slider4.jpg')}
              style={styles.headerImage}
            />

            <View style={styles.welcomeMessage}>
              <Text style={styles.welcomeText}>Welcome to Agrisense!</Text>
              <Text style={styles.welcomeText}>Get real-time soil data.</Text>
            </View>
          </View>

          {/* ------------ Slide 2 ------------ */}
          <View style={styles.slide}>
            <Image
              source={require('../../images/slider3.jpg')}
              style={styles.headerImage}
            />

            <View style={styles.welcomeMessage}>
              <Text style={styles.welcomeText}>
                Monitor soil nutrients, pH level,
              </Text>
              <Text style={styles.welcomeText}>
                and temperature anywhere, anytime.
              </Text>
            </View>
          </View>

          {/* ------------ Slide 3 ------------ */}
          <View style={styles.slide}>
            <Image
              source={require('../../images/holding.jpg')}
              style={styles.headerImage}
            />

            <View style={styles.welcomeMessage}>
              <Text style={styles.welcomeText}>Access soil and crop guides</Text>
              <Text style={styles.welcomeText}>to nurture your farm.</Text>
            </View>
          </View>
        </SwiperFlatList>

        {/* Button */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.navigateButton}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
  },

  slide: {
    width: screenWidth,
    alignItems: 'center',
  },

  headerImage: {
  width: screenWidth,
  height: 540,
  resizeMod: 'cover',

  borderBottomLeftRadius: 20,
  borderBottomRightRadius: 20,

  // IMPORTANT for Android:
  overflow: 'hidden',
},
  welcomeMessage: {
    marginTop: 40,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
  },

  // FIXED: Place pagination dots properly at bottom
  pagination: {
    position: 'absolute',
    bottom: 130,
    alignSelf: 'center',
  },

  buttonContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  navigateButton: {
    backgroundColor: 'green',
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 30,
    bottom: 30,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
