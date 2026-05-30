import { Text, View } from "react-native";

type LaunchStatus = "success" | "failed" | "upcoming";

const stylesTailwind = {
  badge: "min-w-[78px] items-center rounded-full border px-3 py-2",
  success: "border-[#1a6f61] bg-[#183f3e]",
  failed: "border-[#7b2635] bg-[#43202a]",
  upcoming: "border-[#675b28] bg-[#3d3720]",
  label: "text-[11px] font-bold tracking-[1.2px]",
  successLabel: "text-[#43e2a8]",
  failedLabel: "text-[#ff8aa0]",
  upcomingLabel: "text-[#ffdc7b]",
};

type LaunchStatusBadgeProps = {
  status: LaunchStatus;
};

export default function LaunchStatusBadge({ status }: LaunchStatusBadgeProps) {
  const label =
    status === "success"
      ? "SUCCESS"
      : status === "failed"
        ? "FAILED"
        : "UPCOMING";

  return (
    <View
      className={`${stylesTailwind.badge} ${status === "success" ? stylesTailwind.success : status === "failed" ? stylesTailwind.failed : stylesTailwind.upcoming}`}
    >
      <Text
        className={`${stylesTailwind.label} ${status === "success" ? stylesTailwind.successLabel : status === "failed" ? stylesTailwind.failedLabel : stylesTailwind.upcomingLabel}`}
      >
        {label}
      </Text>
    </View>
  );
}
