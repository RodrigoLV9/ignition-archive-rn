import { useMemo } from "react";
import { ScrollView, View, useWindowDimensions } from "react-native";
import type { RocketResponse } from "../../lib/api";
import PagerDots from "./PagerDots";
import RocketCard from "./RocketCard";

type RocketCarouselProps = {
  rockets: RocketResponse[];
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  maxHeight: number;
  maxMass: number;
};

const stylesTailwind = {
  container: "mt-5",
  scrollView: "overflow-visible",
  content: "px-5",
};

export default function RocketCarousel({
  rockets,
  activeIndex,
  onActiveIndexChange,
  maxHeight,
  maxMass,
}: RocketCarouselProps) {
  const { width } = useWindowDimensions();
  const cardWidth = useMemo(() => width - 40, [width]);
  const snapInterval = cardWidth + 16;

  return (
    <View className={stylesTailwind.container}>
      <ScrollView
        horizontal
        pagingEnabled
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        className={stylesTailwind.scrollView}
        contentContainerClassName={stylesTailwind.content}
        snapToInterval={snapInterval}
        snapToAlignment="start"
        onMomentumScrollEnd={(event) => {
          const nextIndex = Math.round(
            event.nativeEvent.contentOffset.x / snapInterval,
          );
          onActiveIndexChange(
            Math.max(0, Math.min(nextIndex, rockets.length - 1)),
          );
        }}
      >
        {rockets.map((rocket, index) => (
          <View
            key={rocket.id}
            style={{
              width: cardWidth,
              marginRight: index === rockets.length - 1 ? 0 : 16,
            }}
          >
            <RocketCard
              rocket={rocket}
              successProgress={rocket.success_rate_pct / 100}
              heightProgress={rocket.height.meters / maxHeight}
              massProgress={rocket.mass.kg / maxMass}
            />
          </View>
        ))}
      </ScrollView>

      <PagerDots activeIndex={activeIndex} count={rockets.length} />
    </View>
  );
}