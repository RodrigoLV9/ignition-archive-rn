import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import BottomNav from "../components/BottomNav";
import RocketCarousel from "../components/rocketsPage/RocketCarousel";
import RocketsHeader from "../components/rocketsPage/RocketsHeader";
import { fetchRocketsData } from "../lib/api";
import type { RocketResponse } from "../lib/api";

const stylesTailwind = {
  screen: "flex-1 bg-[#07080d]",
  content: "pb-[130px]",
  section: "px-0",
  loadingCard:
    "mx-5 mt-5 items-center rounded-[24px] border border-white/10 bg-[#1a1c2c]/90 px-4 py-[18px]",
  loadingText: "mt-2.5 text-[13px] text-[#c7cbe0]",
  errorCard:
    "mx-5 mt-5 rounded-[24px] border border-[#ff6e6e47] bg-[#481e22d1] px-4 py-4",
  errorTitle: "mb-1.5 text-sm font-bold text-[#ffd5d5]",
  errorBody: "text-xs leading-[18px] text-[#f1b9b9]",
};

function sortRockets(rockets: RocketResponse[]) {
  const priority = new Map([
    ["Falcon Heavy", 0],
    ["Falcon 9", 1],
    ["Starship", 2],
    ["Falcon 1", 3],
  ]);

  return [...rockets].sort((left, right) => {
    const leftPriority = priority.get(left.name) ?? 99;
    const rightPriority = priority.get(right.name) ?? 99;

    if (leftPriority !== rightPriority) {
      return leftPriority - rightPriority;
    }

    return left.name.localeCompare(right.name);
  });
}

export default function Rockets() {
  const [rockets, setRockets] = useState<RocketResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadRockets = async () => {
      try {
        setError(null);
        const rocketData = await fetchRocketsData(controller.signal);
        setRockets(sortRockets(rocketData));
      } catch (requestError) {
        if (!controller.signal.aborted) {
          const message =
            requestError instanceof Error
              ? requestError.message
              : "Unable to load rockets";
          setError(message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadRockets();

    return () => {
      controller.abort();
    };
  }, []);

  const maxHeight = useMemo(
    () => Math.max(...rockets.map((rocket) => rocket.height?.meters ?? 0), 1),
    [rockets],
  );

  const maxMass = useMemo(
    () => Math.max(...rockets.map((rocket) => rocket.mass?.kg ?? 0), 1),
    [rockets],
  );

  const safeActiveIndex =
    rockets.length > 0 ? Math.min(activeIndex, rockets.length - 1) : 0;

  return (
    <View className={stylesTailwind.screen}>
      <ScrollView
        className={stylesTailwind.screen}
        contentContainerClassName={stylesTailwind.content}
        showsVerticalScrollIndicator={false}
      >
        <RocketsHeader title="Rockets" />

        {loading && rockets.length === 0 ? (
          <View className={stylesTailwind.loadingCard}>
            <ActivityIndicator color="#17d3ff" />
            <Text className={stylesTailwind.loadingText}>
              Loading rocket archive...
            </Text>
          </View>
        ) : null}

        {error ? (
          <View className={stylesTailwind.errorCard}>
            <Text className={stylesTailwind.errorTitle}>
              Unable to load rockets
            </Text>
            <Text className={stylesTailwind.errorBody}>{error}</Text>
          </View>
        ) : null}

        {rockets.length > 0 ? (
          <RocketCarousel
            rockets={rockets}
            activeIndex={safeActiveIndex}
            onActiveIndexChange={setActiveIndex}
            maxHeight={maxHeight}
            maxMass={maxMass}
          />
        ) : null}
      </ScrollView>

      <BottomNav activeKey="rockets" />
    </View>
  );
}
