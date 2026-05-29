import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ImageBackground,
  ScrollView,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import MilestoneCard from "../components/home/MilestoneCard";
import BottomNav from "../components/BottomNav";
import Hero from "../components/home/Hero";
import StatsGrid from "../components/home/StatsGrid";
import ArchiveSnapshot from "../components/home/ArchiveSnapshot";
import { fetchHomeData } from "../lib/api";
import type { CompanyResponse, LaunchResponse } from "../lib/api";
import { buildStats } from "../lib/utils";

const MILESTONES = [
  { year: "2006", title: "Falcon 1 First Flight" },
  { year: "2008", title: "Falcon 1 Success" },
  { year: "2015", title: "First Orbital Landing" },
  { year: "2020", title: "Crew Dragon Demo-2" },
];

const stylesTailwind = {
  screen: "flex-1 bg-[#07080d]",
  backgroundImage: "absolute inset-0",
  backgroundImageAsset: "-translate-y-28",
  backgroundGradient: "absolute inset-0",
  scrollView: "flex-1",
  content: "px-5 pt-[100px] pb-[148px]",
  loadingCard:
    "mb-[18px] items-center rounded-[18px] border border-white/10 bg-[#1a1c2c]/90 px-4 py-[18px]",
  loadingText: "mt-2.5 text-[13px] text-[#c7cbe0]",
  errorCard:
    "mb-[18px] rounded-[18px] border border-[#ff6e6e47] bg-[#481e22d1] px-4 py-4",
  errorTitle: "mb-1.5 text-sm font-bold text-[#ffd5d5]",
  errorBody: "text-xs leading-[18px] text-[#f1b9b9]",
  sectionHeader: "mb-3.5",
  sectionTitle: "text-[17px] font-bold leading-[22px] text-[#f5f7ff]",
  milestoneList: "pb-2 pr-5",
  summaryCard:
    "mt-3.5 rounded-[20px] border border-white/10 bg-[#11131f]/95 p-[18px]",
  summaryLabel:
    "mb-2.5 text-[12px] font-bold uppercase tracking-[1.2px] text-[#17d3ff]",
  summaryTitle: "mb-2.5 text-[19px] font-bold text-[#f5f7ff]",
  summaryText: "text-[13px] leading-5 text-[#a4a9bf]",
};

export default function Home() {
  const [company, setCompany] = useState<CompanyResponse | null>(null);
  const [launches, setLaunches] = useState<LaunchResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadHomeData = async () => {
      try {
        setError(null);
        const homeData = await fetchHomeData(controller.signal);

        setCompany(homeData.company);
        setLaunches(homeData.launches);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          const message =
            requestError instanceof Error
              ? requestError.message
              : "Unable to load SpaceX data";
          setError(message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadHomeData();

    return () => {
      controller.abort();
    };
  }, []);

  const stats = buildStats(launches);
  const yearLabel = stats.launchYearRange || "2006 - 2022";
  const companyLabel = company
    ? `${company.name} Era: ${yearLabel}`
    : `SpaceX Era: ${yearLabel}`;
  const introText = company
    ? company.summary
    : "Archive dashboard built from SpaceX launch history and company data.";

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
        <Hero companyLabel={companyLabel} introText={introText} />
        {loading && !company ? (
          <View className={stylesTailwind.loadingCard}>
            <ActivityIndicator color="#17d3ff" />
            <Text className={stylesTailwind.loadingText}>
              Loading SpaceX archive...
            </Text>
          </View>
        ) : null}

        {error ? (
          <View className={stylesTailwind.errorCard}>
            <Text className={stylesTailwind.errorTitle}>
              Unable to load archive data
            </Text>
            <Text className={stylesTailwind.errorBody}>{error}</Text>
          </View>
        ) : null}

        <StatsGrid stats={stats} />

        <View className={stylesTailwind.sectionHeader}>
          <Text className={stylesTailwind.sectionTitle}>Key Milestones</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName={stylesTailwind.milestoneList}
        >
          {MILESTONES.map((milestone) => (
            <MilestoneCard
              key={`${milestone.year}-${milestone.title}`}
              year={milestone.year}
              title={milestone.title}
            />
          ))}
        </ScrollView>

        <ArchiveSnapshot company={company} />
      </ScrollView>
      <BottomNav />
    </View>
  );
}
