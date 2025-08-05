
import { _WIDTH } from '@/helpers/config';
import React, { use } from 'react';
import Animated, { interpolate, useAnimatedProps } from 'react-native-reanimated';
import { Path, Svg } from 'react-native-svg';

const AnimatedPath = Animated.createAnimatedComponent(Path);

function CheckMark({scrollVal, ...props}) {
    const animatedProp = useAnimatedProps(() => {
        const strokeDashoffset = interpolate(
                    scrollVal.value,
                    [0, _WIDTH, _WIDTH * 2],
                    [64, 64, 0]
                );
        return {
            strokeDashoffset
        }

    })

    return (
        <Svg width="64" height="34" viewBox="0 0 34 22"  fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <AnimatedPath animatedProps={animatedProp} d="M20.2857 6.85714L9.42857 18L3.71429 12" stroke="#4CAF50" strokeWidth="3" strokeLinecap="round" strokeDasharray={64}/>
        </Svg>
    );
}

export default CheckMark;
//
//