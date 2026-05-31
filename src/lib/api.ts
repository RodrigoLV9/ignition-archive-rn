export type CompanyResponse = {
  name: string;
  founded: number;
  employees: number;
  launch_sites: number;
  summary: string;
  headquarters: {
    city: string;
    state: string;
    address: string;
  };
};

export type LaunchCore = {
  reused: boolean | null;
  landing_attempt: boolean | null;
  landing_success: boolean | null;
};

export type LaunchResponse = {
  name: string;
  rocket: string;
  date_utc: string;
  upcoming: boolean;
  success: boolean | null;
  id: string;
  cores: LaunchCore[];
};

export type RocketResponse = {
  id: string;
  name: string;
  active: boolean;
  first_flight: string;
  country: string;
  company: string;
  description: string;
  success_rate_pct: number;
  height: {
    meters: number;
    feet: number;
  };
  mass: {
    kg: number;
    lb: number;
  };
  flickr_images: string[];
};

export type HomeStats = {
  totalLaunches: number;
  successRate: number;
  landedLaunches: number;
  reflownLaunches: number;
  launchYearRange: string;
};

export type HomeData = {
  company: CompanyResponse;
  launches: LaunchResponse[];
};

export type LaunchesPageData = {
  launches: LaunchResponse[];
  rockets: RocketResponse[];
};

export async function fetchHomeData(signal: AbortSignal): Promise<HomeData> {
  const [companyResponse, launchesResponse] = await Promise.all([
    fetch("https://api.spacexdata.com/v4/company", { signal }),
    fetch("https://api.spacexdata.com/v4/launches", { signal }),
  ]);

  if (!companyResponse.ok) {
    throw new Error(`Company request failed: ${companyResponse.status}`);
  }

  if (!launchesResponse.ok) {
    throw new Error(`Launches request failed: ${launchesResponse.status}`);
  }

  const company = (await companyResponse.json()) as CompanyResponse;
  const launches = (await launchesResponse.json()) as LaunchResponse[];

  return { company, launches };
}

export async function fetchLaunchesPageData(
  signal: AbortSignal,
): Promise<LaunchesPageData> {
  const [launchesResponse, rocketsResponse] = await Promise.all([
    fetch("https://api.spacexdata.com/v4/launches", { signal }),
    fetch("https://api.spacexdata.com/v4/rockets", { signal }),
  ]);

  if (!launchesResponse.ok) {
    throw new Error(`Launches request failed: ${launchesResponse.status}`);
  }

  if (!rocketsResponse.ok) {
    throw new Error(`Rockets request failed: ${rocketsResponse.status}`);
  }

  const launches = (await launchesResponse.json()) as LaunchResponse[];
  const rockets = (await rocketsResponse.json()) as RocketResponse[];

  return { launches, rockets };
}

export async function fetchRocketsData(
  signal: AbortSignal,
): Promise<RocketResponse[]> {
  const rocketsResponse = await fetch("https://api.spacexdata.com/v4/rockets", {
    signal,
  });

  if (!rocketsResponse.ok) {
    throw new Error(`Rockets request failed: ${rocketsResponse.status}`);
  }

  return (await rocketsResponse.json()) as RocketResponse[];
}
