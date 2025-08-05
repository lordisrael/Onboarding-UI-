const {StyleSheet, Text, View} = require('react-native');
import React, { use } from 'react';
import {_WIDTH} from "../helpers/config"
import Animated, { interpolate, useAnimatedStyle } from 'react-native-reanimated';

const Indicator = ({scrollVal}) => {
    
    const animatedStyle = useAnimatedStyle(() => {
        return {    
            width: interpolate(scrollVal.value, [0, _WIDTH * 0.5, _WIDTH * 1, _WIDTH * 1.5, _WIDTH * 2], [10, 20, 10, 20, 10]),
            height: 10,
            borderRadius: 5,
            backgroundColor: 'white',   
            position: 'absolute',
            left: interpolate(scrollVal.value, [0, _WIDTH, _WIDTH * 2], [0, 50/2 -5, 50-10]),
        }
    })

  return (
    <View style={{
        width: 50,
        flexDirection: 'row',
        justifyContent: 'space-between',
        overflow: 'hidden',
        position: 'absolute',
        left: '40%'
    }}>
        <View style={styles.indicator} />
        <View style={styles.indicator} />
        <View style={styles.indicator} />

        <Animated.View style={animatedStyle} />
    </View>
  );
}
export default Indicator;

const styles = StyleSheet.create({
    indicator: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: 'gray',
    }
})