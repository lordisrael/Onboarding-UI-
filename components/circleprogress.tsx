import { _WIDTH } from "@/helpers/config";
import React from "react";
import { Text, View, StyleSheet, TextStyle, Image, TouchableOpacity, ScrollView } from "react-native";
import Animated, { interpolate, SharedValue, useAnimatedProps } from "react-native-reanimated";
import Svg, { Circle, G } from "react-native-svg";

import CheckMark from "../svgIcons/CheckMark";
interface CircleProgressProps {
    scrollVal: SharedValue<number>;
}


const AnimCircle = Animated.createAnimatedComponent(Circle);

const CircleProgress = ({ scrollVal }: CircleProgressProps) => {
    const circumfrence = 2 * Math.PI * 30; // Circle radius is 30
    const animatedProp = useAnimatedProps(() => {
        const strokeDashoffset = interpolate(
            scrollVal.value,
            [0, _WIDTH, _WIDTH * 2],
            [circumfrence, circumfrence / 2, 0]
        );
        return {
            strokeDashoffset
        }
    })
    return (
        <View style={{alignItems: "center", justifyContent: "center"}}>
        <Svg rotation={-90} width={100} height={100} viewBox="0 0 105 100">
            <G>
                <Circle cx="50" cy="50" r="30" fill="transparent"
                    stroke='red'
                    strokeOpacity={0.2}
                    strokeWidth={6} />
                <AnimCircle animatedProps={animatedProp} cx="50" cy="50" r="30" fill="black"
                    stroke='white'
                    strokeLinecap='round'
                    strokeWidth={6} strokeDasharray={circumfrence} />
            </G>
        </Svg>
        <View style={{ position: "absolute", top: 30, left: 26 }}>
            <CheckMark scrollVal={scrollVal}/>
        </View>
        </View>
    )

}

export default CircleProgress;