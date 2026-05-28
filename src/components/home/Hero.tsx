import { View, Text } from 'react-native'

const stylesTailwind = {
    hero: 'mb-[18px] min-h-[362px] justify-end overflow-hidden rounded-[28px] px-6 py-6',
    title: 'mb-3 max-w-[220px] text-[47px] font-extrabold leading-[43px] tracking-[-1.8px] text-[#f8f9fe]',
    subtitle: 'mb-3 text-[18px] font-normal tracking-[-0.2px] text-[#b0b4c4]',
    bodyText: 'max-w-[250px] text-[13px] leading-[21px] text-[#8e93a8]',
}
export default function Hero({ companyLabel, introText }: { companyLabel: string; introText: string }) {
    return (
        <View className={stylesTailwind.hero}>
            <Text className={stylesTailwind.title}>Ignition Archive</Text>
            <Text className={stylesTailwind.subtitle}>{companyLabel}</Text>
            <Text className={stylesTailwind.bodyText}>{introText}</Text>
        </View>
    )
}