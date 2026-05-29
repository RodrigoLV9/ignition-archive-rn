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
  date_utc: string;
  upcoming: boolean;
  success: boolean | null;
  cores: LaunchCore[];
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
