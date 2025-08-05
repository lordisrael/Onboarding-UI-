// components/Logo.tsx
import React from 'react';
import { Image } from 'react-native';
import Animated, {
  useAnimatedProps,
  interpolate,
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { _WIDTH } from "../helpers/config"

const AnimatedImage = Animated.createAnimatedComponent(Image);

export default function Logo({ scrollVal }: { scrollVal: SharedValue<number> }) {
   const animatedStyle = useAnimatedStyle(() => {
    const rotate = interpolate(
      scrollVal.value,
      [0, _WIDTH, _WIDTH * 2],
      [0, 90, 180],
    );
    // console.log("rotate", rotate);
    // console.log("scrollVal", scrollVal.value);
    return {
      transform: [{ rotate: `${rotate}deg` }],
    };
  });
//     const animatedStyle = useAnimatedStyle(() => {
//   return {
//     transform: [{ rotate: '35deg' }],
//   };
// });
  return (
    <AnimatedImage
      source={require('../assets/images/Logo.png')}
      style={[
        {
          width: 45,
          height: 45,
        },
        animatedStyle,
      ]}
      resizeMode="contain"
    />
  );
}