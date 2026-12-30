import { InputGroup, useThemeColor } from "heroui-native";
import { Layers, Search, X } from "lucide-react-native";
import { Pressable } from "react-native";
import { Chip } from "../chip";

type SearchBarProps = {
  value: string;
  placeholder: string;
  movement?: string;
  onChangeText: (text: string) => void;
  onMovementPress: () => void;
  onMovementClear: () => void;
};

export function SearchBar({
  value,
  placeholder,
  movement,
  onChangeText,
  onMovementPress,
  onMovementClear,
}: SearchBarProps) {
  const [foregroundColor] = useThemeColor(["foreground"]);
  const isEmpty = value === "";
  return (
    <InputGroup>
      <InputGroup.Prefix className="flex-row px-0.5">
        <Pressable
          className="size-11 items-center justify-center"
          onPress={() => onMovementPress()}
          accessibilityRole="button"
          accessibilityLabel="Filter by art movement"
        >
          <Layers size={20} color={foregroundColor}></Layers>
        </Pressable>
        {movement && onMovementClear ? (
          <Chip onRemove={onMovementClear} label={movement}></Chip>
        ) : null}
      </InputGroup.Prefix>
      <InputGroup.Input
        value={value}
        returnKeyType="search"
        placeholder={placeholder}
        onChangeText={onChangeText}
        className="h-12 rounded-full bg-default border-transparent shadow-none typo-body"
      />
      <InputGroup.Suffix className="px-0.5" isDecorative={isEmpty}>
        <Pressable
          className="size-11 items-center justify-center"
          accessibilityRole="button"
          onPress={() => onChangeText("")}
          accessibilityLabel="Clear search"
        >
          {isEmpty ? (
            <Search size={20} color={foregroundColor}></Search>
          ) : (
            <X size={20} color={foregroundColor}></X>
          )}
        </Pressable>
      </InputGroup.Suffix>
    </InputGroup>
  );
}
