import { Text, View } from "react-native";
import type { CompanyResponse } from "../../lib/api";
import { formatCompactNumber } from "../../lib/utils";

type ArchiveSnapshotProps = {
  company: CompanyResponse | null;
};

const stylesTailwind = {
  card: "mt-3.5 rounded-[20px] border border-white/10 bg-[#11131f]/95 p-[18px]",
  label:
    "mb-2.5 text-[12px] font-bold uppercase tracking-[1.2px] text-[#17d3ff]",
  title: "mb-2.5 text-[19px] font-bold text-[#f5f7ff]",
  text: "text-[13px] leading-5 text-[#a4a9bf]",
};

export default function ArchiveSnapshot({ company }: ArchiveSnapshotProps) {
  return (
    <View className={stylesTailwind.card}>
      <Text className={stylesTailwind.label}>Archive Snapshot</Text>
      <Text className={stylesTailwind.title}>
        {company
          ? `${company.headquarters.city}, ${company.headquarters.state}`
          : "Hawthorne, California"}
      </Text>
      <Text className={stylesTailwind.text}>
        {company
          ? `${company.launch_sites} launch sites, ${formatCompactNumber(company.employees)} employees and a reusable-launch story built around Falcon 9.`
          : "Tracking launch history, recovery outcomes and the reusable architecture that reshaped orbital access."}
      </Text>
    </View>
  );
}
