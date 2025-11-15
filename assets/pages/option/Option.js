import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { SwiperFlatList } from 'react-native-swiper-flatlist';

export default function IntroScreen({ navigation }) {
  return (
    <ImageBackground
      source={require('../../images/bg.jpg')}
      style={styles.background} 
    >
      <View style={styles.container}>
        <SwiperFlatList
          style={styles.wrapper}
          autoplay={true}
          autoplayTimeout={3}
          dot={<View style={styles.dot} />}
          activeDot={<View style={styles.activeDot} />}
        >
          {/* Slide 1 */}
          <View style={styles.slide}>
            <Image source={require('../../images/holding.jpg')} style={styles.headerImage} />
            <View style={styles.smallImagesContainer}>
              <Image source={require('../../images/slider.jpg')} style={styles.smallImage1} />
              <Image source={require('../../images/man.jpg')} style={styles.smallImage2} />
              <Image source={require('../../images/slide1.webp')} style={styles.smallImage3} />
            </View>
            <View style={styles.welcomeMessage}>
              <Text style={styles.welcomeText}>Welcome to Agrisense!</Text>
              <Text style={styles.welcomeText}>Get real-time soil data.</Text>
            </View>
          </View>

          {/* Slide 2 */}
          <View style={styles.slide}>
            <Image source={require('../../images/slider3.jpg')} style={styles.headerImage} />
            <View style={styles.smallImagesContainer}>
              <Image source={require('../../images/slider6.jpg')} style={styles.smallImage6} />
            </View>
            <View style={styles.welcomeMessage}>
              <Text style={styles.welcomeText}>Monitor soil nutrients, ph Level,</Text>
              <Text style={styles.welcomeText}>and temperature anywhere, anytime.</Text>
            </View>
          </View>

          {/* Slide 3 */}
          <View style={styles.slide}>
            <Image source={require('../../images/slider4.jpg')} style={styles.headerImage} />
            <View style={styles.smallImagesContainer}>
              <Image source={require('../../images/slider5.jpg')} style={styles.smallImage4} />
              <Image source={require('../../images/slider.jpg')} style={styles.smallImage5} />
            </View>
            <View style={styles.welcomeMessage}>
              <Text style={styles.welcomeText}>Access soil and crop guides</Text>
              <Text style={styles.welcomeText}>to nurture your farm.</Text>
            </View>
          </View>
        </SwiperFlatList>

        {/* Single Button */}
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
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: 360,
  },
  headerImage: {
    width: '100%',
    height: 580,
    resizeMode: 'cover',
  },
  smallImagesContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    position: 'absolute',
    top: 50,
  },
  smallImage1: { width: 100, height: 100, top: 100, left: 50, borderRadius: 10 },
  smallImage2: { width: 150, height: 100, top: 70, left: 110, borderRadius: 10 },
  smallImage3: { width: 150, height: 100, borderRadius: 10, top: 280, right: 70 },
  smallImage4: { width: 100, height: 100, borderRadius: 10, top: 280, right: 45 },
  smallImage5: { width: 150, height: 100, borderRadius: 10, top: 300, left: 45 },
  smallImage6: { width: 150, height: 100, top: 190, borderRadius: 10, left: 0 },
  welcomeMessage: { marginTop: 70, bottom: 50, alignItems: 'center' },
  welcomeText: { fontSize: 18, color: '#fff', textAlign: 'center' },
  dot: { backgroundColor: '#bbb', width: 8, height: 8, borderRadius: 4, margin: 3 },
  activeDot: { backgroundColor: '#2db14f', width: 8, height: 8, borderRadius: 4, margin: 3 },
  buttonContainer: { justifyContent: 'center', alignItems: 'center', marginBottom: 50 },
  navigateButton: {
    backgroundColor: 'green',
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 30,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
