import { Text, View, StyleSheet, TextStyle, Image, TouchableOpacity, ScrollView } from "react-native";
import { _WIDTH } from "../helpers/config"
import { data } from "../helpers/data";
import Logo from "../components/logo";
import Animated, { interpolateColor, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue } from "react-native-reanimated";
import Indicator from "../components/indicator";
import { useRef } from "react";
import SkipButton from "../components/SkipButton";
import CircleProgress from "../components/circleprogress";

export default function Index() {
  const scrollVal = useSharedValue(0);

  const scrollRef = useRef<ScrollView>(null);
  const commonStyles: TextStyle = { textAlign: "center", color: "white", fontSize: 16, lineHeight: 24 };

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollVal.value = event.contentOffset.x;
    },
  });

  const mainContainerStyle = useAnimatedStyle(() => {

    return {
      width: "100%",
      height: "100%",
      backgroundColor: interpolateColor(scrollVal.value, [0, _WIDTH, _WIDTH * 2], [data[0].color, data[1].color, data[2].color  ]),
      alignItems: "center",
    }

  })

  // const handleSkip = () => {
  //   scrollRef.current.scrollTo({ animated: true });
  // };

  const handleSkip = () => {
  scrollRef.current?.scrollTo({ x: _WIDTH * (data.length - 1), animated: true });
  };
  const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

  return (
    <Animated.View style={mainContainerStyle}>
      <View style={styles.header}>
        <Logo scrollVal={scrollVal} />
        <TouchableOpacity onPress={handleSkip}>
          <SkipButton />
        </TouchableOpacity>
      </View>
      <AnimatedScrollView horizontal={true}
        ref={scrollRef}
        onScroll={scrollHandler}
        snapToAlignment="center"
        snapToInterval={_WIDTH}
        scrollEventThrottle={16}
        decelerationRate={1}
        showsHorizontalScrollIndicator={false}
      >
        {data.map(item => (
          <View key={item.id} style={styles.container}>
            <Text style={{ ...commonStyles, fontSize: 24, fontWeight: "bold" }}>{item.title}</Text>
            <Image source={item.icon} style={styles.image} resizeMode="contain" />
            <Text style={{ ...commonStyles }}>{item.description}</Text>
          </View>
        ))}

      </AnimatedScrollView>
      <View style={styles.footer}>
          <Indicator scrollVal={scrollVal}/>
          <View style={{ left: 250, bottom: 3 }}>
          <CircleProgress scrollVal={scrollVal}/>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  
  logoimage: {
    width: 60,
    height: 50,
    //alignSelf: "center",
    marginVertical: 20,
  },
  image: {
    width: _WIDTH * 1.2,
    height: 400,
    alignSelf: "center",
    marginVertical: 20,
  },
  header: {
    width: "90%",
    marginTop: 20,
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    height: "15%",
  },
  container: {
    width: _WIDTH,
    overflow: "hidden",
    justifyContent: "space-between",
    height: "90%",
  },
  footer: {
    height: "10%",
    bottom: 20,
    width: "80%",
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
  }
});