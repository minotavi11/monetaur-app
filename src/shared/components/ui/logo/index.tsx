import { Text } from "react-native";
export type LogoProps = {
  size?: "auth" | "topbar";
};
export function Logo({ size = "auth" }: LogoProps) {
  const sizes = {
    auth: {
      text: "text-[48px] leading-[52px] tracking-[-0.6px]",
      m: "text-[58px] tracking-[-1.5px]",
    },
    topbar: {
      text: "text-[30px] leading-[34px] tracking-[-0.4px]",
      m: "text-[36px] tracking-[-1px]",
    },
  };
  const s = sizes[size];
  return (
    <Text className={` font-logo text-primary ${s.text}`}>
      <Text className={s.m}>M</Text>onetaur
    </Text>
  );
}
