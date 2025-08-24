import React from 'react';
import AppSlider from './AppSlider';
import { ParallaxProvider } from 'react-scroll-parallax';

export default function App() {
  return (
    <ParallaxProvider>
      <AppSlider />
    </ParallaxProvider>
  );
}
