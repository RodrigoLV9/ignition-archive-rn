import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  ImageBackground,
  ScrollView,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import BottomNav from "../components/BottomNav";
import FilterChips, {
  type LaunchFilter,
} from "../components/launchesPage/FilterChips";
import LaunchCard from "../components/launchesPage/LaunchCard";
import LaunchEmptyState from "../components/launchesPage/LaunchEmptyState";
import LaunchesHeader from "../components/launchesPage/LaunchesHeader";
import SearchBar from "../components/launchesPage/SearchBar";
import { fetchLaunchesPageData } from "../lib/api";
import type { LaunchResponse, RocketResponse } from "../lib/api";
import { formatLaunchDate } from "../lib/utils";
type FilterKey = "all" | "successful" | "failed" | "falcon-9";

const FILTERS: LaunchFilter[] = [
  { key: "all", label: "All" },
  { key: "successful", label: "Successful" },
  { key: "failed", label: "Failed" },
  { key: "falcon-9", label: "Falcon 9" },
];

const ACCENT_COLORS = ["#315fde", "#7d5cf0", "#ef4444", "#10b981", "#f59e0b"];

const stylesTailwind = {
  screen: "flex-1 bg-[#07080d]",
  backgroundImage: "absolute inset-0",
  backgroundImageAsset: "-translate-y-28",
  backgroundGradient: "absolute inset-0",
  scrollView: "flex-1",
  content: "px-5 pt-5 pb-[146px]",
  loadingCard:
    "mb-[18px] items-center rounded-[18px] border border-white/10 bg-[#1a1c2c]/90 px-4 py-[18px]",
  loadingText: "mt-2.5 text-[13px] text-[#c7cbe0]",
  errorCard:
    "mb-[18px] rounded-[18px] border border-[#ff6e6e47] bg-[#481e22d1] px-4 py-4",
  errorTitle: "mb-1.5 text-sm font-bold text-[#ffd5d5]",
  errorBody: "text-xs leading-[18px] text-[#f1b9b9]",
  sectionHeader: "mb-3.5",
  sectionTitle: "text-[17px] font-bold leading-[22px] text-[#f5f7ff]",
};

export default function Launches() {
  const [launches, setLaunches] = useState<LaunchResponse[]>([]);
  const [rockets, setRockets] = useState<RocketResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  useEffect(() => {
    const controller = new AbortController();

    const loadLaunches = async () => {
      try {
        setError(null);
        const pageData = await fetchLaunchesPageData(controller.signal);

        setLaunches(pageData.launches);
        setRockets(pageData.rockets);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          const message =
            requestError instanceof Error
              ? requestError.message
              : "Unable to load launch archive";
          setError(message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadLaunches();

    return () => {
      controller.abort();
    };
  }, []);

  const archivedLaunches = useMemo(
    () => launches.filter((launch) => !launch.upcoming),
    [launches],
  );

  const filteredLaunches = useMemo(() => {
    const rocketNameById = new Map(
      rockets.map((rocket) => [rocket.id, rocket.name]),
    );
    const normalizedQuery = query.trim().toLowerCase();

    return archivedLaunches
      .map((launch) => ({
        launch,
        rocketName: rocketNameById.get(launch.rocket) ?? "Unknown rocket",
      }))
      .filter(({ launch, rocketName }) => {
        const missionMatches =
          normalizedQuery.length === 0 ||
          launch.name.toLowerCase().includes(normalizedQuery) ||
          rocketName.toLowerCase().includes(normalizedQuery);

        if (!missionMatches) {
          return false;
        }

        if (activeFilter === "all") {
          return true;
        }

        if (activeFilter === "successful") {
          return launch.success === true;
        }

        if (activeFilter === "failed") {
          return launch.success === false;
        }

        return rocketName === "Falcon 9";
      })
      .sort((left, right) => {
        return (
          new Date(right.launch.date_utc).getTime() -
          new Date(left.launch.date_utc).getTime()
        );
      });
  }, [activeFilter, archivedLaunches, query, rockets]);

  const totalLaunches = archivedLaunches.length;

  return (
    <View className={stylesTailwind.screen}>
      <ImageBackground
        source={require("../../assets/space-example.jpg")}
        className={stylesTailwind.backgroundImage}
        imageClassName={stylesTailwind.backgroundImageAsset}
      >
        <LinearGradient
          colors={[
            "rgba(6, 10, 23, 0.35)",
            "rgba(6, 10, 23, 0.58)",
            "rgba(5, 7, 13, 0.86)",
            "rgba(5, 7, 13, 0.96)",
          ]}
          locations={[0, 0.34, 0.66, 1]}
          className={stylesTailwind.backgroundGradient}
        />
      </ImageBackground>

      <ScrollView
        className={stylesTailwind.scrollView}
        contentContainerClassName={stylesTailwind.content}
        showsVerticalScrollIndicator={false}
      >
        <LaunchesHeader total={totalLaunches} />
        <SearchBar value={query} onChangeText={setQuery} />

        <FilterChips
          filters={FILTERS}
          activeFilter={activeFilter}
          onChange={(filterKey) => setActiveFilter(filterKey as FilterKey)}
        />

        {loading && archivedLaunches.length === 0 ? (
          <View className={stylesTailwind.loadingCard}>
            <ActivityIndicator color="#17d3ff" />
            <Text className={stylesTailwind.loadingText}>
              Loading launch archive...
            </Text>
          </View>
        ) : null}

        {error ? (
          <View className={stylesTailwind.errorCard}>
            <Text className={stylesTailwind.errorTitle}>
              Unable to load launches
            </Text>
            <Text className={stylesTailwind.errorBody}>{error}</Text>
          </View>
        ) : null}

        <View className={stylesTailwind.sectionHeader}>
          <Text className={stylesTailwind.sectionTitle}>
            {filteredLaunches.length} missions
          </Text>
        </View>

        {filteredLaunches.length > 0 ? (
          filteredLaunches.map(({ launch, rocketName }, index) => {
            const missionInitials = launch.name
              .split(/\s+/)
              .filter(Boolean)
              .slice(0, 2)
              .map((word) => word[0])
              .join("")
              .slice(0, 3)
              .toUpperCase();

            const accentColor = ACCENT_COLORS[index % ACCENT_COLORS.length];

            return (
              <LaunchCard
                key={`${launch.name}-${launch.date_utc}`}
                initials={missionInitials || "LA"}
                accentColor={accentColor}
                missionName={launch.name}
                rocketName={rocketName}
                dateLabel={formatLaunchDate(launch.date_utc)}
                status={
                  launch.success === true
                    ? "success"
                    : launch.success === false
                      ? "failed"
                      : "upcoming"
                }
              />
            );
          })
        ) : (
          <LaunchEmptyState
            title="No launches found"
            description="Try a different search term or switch to another filter to explore the archive."
          />
        )}
      </ScrollView>
    </View>
  );
}
