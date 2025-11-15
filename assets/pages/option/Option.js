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
          dot={<View style={styles.dot} />}
          activeDot={<View style={styles.activeDot} />}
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
                Monitor soil nutrients, ph Level,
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

  // Slide fills screen width
  slide: {
    width: screenWidth,
    alignItems: 'center',
  },

  headerImage: {
    width: screenWidth,
    height: 600,
    resizeMode: 'cover',
    borderRadius: 20,
  },

  absoluteLayer: {
    position: 'absolute',
    width: screenWidth,
    height: 600,
  },

  // SMALL IMAGES — KEEP YOUR ORIGINAL PIXELS
  smallImage1: {
    width: 100,
    height: 120,
    top: 160,
    left: 70,
    borderRadius: 10,
    position: 'absolute',
  },
  smallImage2: {
    width: 150,
    height: 100,
    top: 120,
    left: 230,
    borderRadius: 10,
    position: 'absolute',
  },
  smallImage3: {
    width: 150,
    height: 100,
    top: 290,
    right: 40,
    borderRadius: 10,
    position: 'absolute',
  },
  smallImage4: {
    width: 130,
    height: 100,
    top: 290,
    right: 45,
    borderRadius: 20,
    position: 'absolute',
  },
  smallImage5: {
    width: 150,
    height: 100,
    top: 300,
    left: 45,
    borderRadius: 10,
    position: 'absolute',
  },
  smallImage6: {
    width: 150,
    height: 100,
    top: 190,
    left: 130,
    borderRadius: 10,
    position: 'absolute',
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

  dot: {
    backgroundColor: '#bbb',
    width: 8,
    height: 8,
    borderRadius: 4,
    margin: 3,
  },
  activeDot: {
    backgroundColor: '#2db14f',
    width: 8,
    height: 8,
    borderRadius: 4,
    margin: 3,
  },

  buttonContainer: {
    alignItems: 'center',
    marginBottom: 50,
  },
  navigateButton: {
    backgroundColor: 'green',
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 30,
    bottom: 60,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
