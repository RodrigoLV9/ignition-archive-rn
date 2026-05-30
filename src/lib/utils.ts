import type { HomeStats, LaunchResponse } from "./api";

export function formatCompactNumber(value: number) {
  if (value >= 1000) {
    return `${Math.round(value / 1000)}K`;
  }

  return `${value}`;
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatLaunchDate(dateUtc: string) {
  const parsedDate = new Date(dateUtc);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Unknown date";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsedDate);
}

export function buildStats(launches: LaunchResponse[]): HomeStats {
  const archivedLaunches = launches.filter((launch) => !launch.upcoming);
  const successfulLaunches = archivedLaunches.filter(
    (launch) => launch.success === true,
  ).length;
  const landedLaunches = archivedLaunches.filter((launch) =>
    launch.cores.some((core) => core.landing_success === true),
  ).length;
  const reflownLaunches = archivedLaunches.filter((launch) =>
    launch.cores.some((core) => core.reused),
  ).length;
  const dates = archivedLaunches
    .map((launch) => new Date(launch.date_utc))
    .filter((date) => !Number.isNaN(date.getTime()))
    .sort((left, right) => left.getTime() - right.getTime());

  const firstYear = dates.length > 0 ? dates[0].getUTCFullYear() : 2006;
  const latestYear =
    dates.length > 0 ? dates[dates.length - 1].getUTCFullYear() : 2022;

  return {
    totalLaunches: archivedLaunches.length,
    successRate:
      archivedLaunches.length > 0
        ? Math.round((successfulLaunches / archivedLaunches.length) * 100)
        : 0,
    landedLaunches,
    reflownLaunches,
    launchYearRange: `${firstYear} - ${latestYear}`,
  };
}
