import React, { useEffect, useState } from 'react';
import { View, Image, StyleSheet, Text } from 'react-native';

export default function CustomSplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2000); // Show splash for 2 seconds
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <View style={styles.container}>
      <Image source={require('../../assets/splashimage.png')} style={styles.image} resizeMode="contain" />
      <Text style={styles.title}>PrenatalPal</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  image: {
    width: '50%',
    height: '25%',
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4B3CA7',
    letterSpacing: 1,
  },
});
