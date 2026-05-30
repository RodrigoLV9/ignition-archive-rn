import { ImageBackground, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import type { RocketResponse } from "../../lib/api";
import { formatNumber } from "../../lib/utils";
import RocketMetric from "./RocketMetric";

const fallbackImage = require("../../../assets/space-example.jpg");

type RocketCardProps = {
  rocket: RocketResponse;
  heightProgress: number;
  massProgress: number;
  successProgress: number;
};

const stylesTailwind = {
  card: "overflow-hidden rounded-[30px] border border-white/10 bg-[#131522] shadow-[0px_18px_40px_rgba(0,0,0,0.36)]",
  imageWrap: "h-[330px] overflow-hidden",
  image: "h-full w-full",
  imageGradient: "absolute inset-0",
  body: "px-5 pb-5 pt-6",
  title: "mb-5 text-[30px] font-extrabold tracking-[-1px] text-[#f8f9fe]",
};

export default function RocketCard({
  rocket,
  heightProgress,
  massProgress,
  successProgress,
}: RocketCardProps) {
  const imageSource = rocket.flickr_images[0]
    ? { uri: rocket.flickr_images[0] }
    : fallbackImage;

  return (
    <View className={stylesTailwind.card}>
      <ImageBackground
        source={imageSource}
        className={stylesTailwind.imageWrap}
        imageClassName={stylesTailwind.image}
        resizeMode="cover"
      >
        <LinearGradient
          colors={[
            "rgba(7, 8, 13, 0.05)",
            "rgba(7, 8, 13, 0.2)",
            "rgba(7, 8, 13, 0.76)",
          ]}
          locations={[0, 0.62, 1]}
          className={stylesTailwind.imageGradient}
        />
      </ImageBackground>

      <View className={stylesTailwind.body}>
        <Text className={stylesTailwind.title}>{rocket.name}</Text>

        <RocketMetric
          label="Success rate"
          value={`${rocket.success_rate_pct}%`}
          progress={successProgress}
        />

        <RocketMetric
          label="Height"
          value={`${formatNumber(rocket.height.meters)}m`}
          progress={heightProgress}
        />

        <RocketMetric
          label="Mass"
          value={`${formatNumber(rocket.mass.kg)} kg`}
          progress={massProgress}
        />
      </View>
    </View>
  );
}