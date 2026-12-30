import { MOVEMENTS } from "@/shared/data/movements";
import { formatMovementRange } from "@/shared/utils/format";
import { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { BottomSheet, useThemeColor } from "heroui-native";
import { Check } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
type MovementSheetProps = {
  open: boolean;
  onClose: () => void;
  onSelect: (id: string | null) => void;
  selectedId: string | null;
};
export function MovementSheet({
  open,
  onClose,
  onSelect,
  selectedId,
}: MovementSheetProps) {
  const checkColor = useThemeColor("foreground");
  const pick = (id: string) => {
    onSelect(selectedId === id ? null : id);
    onClose();
  };
  const renderCheck = (id: string) => {
    if (selectedId === id) {
      return <Check size={20} color={checkColor}></Check>;
    }
  };
  return (
    <BottomSheet
      isOpen={open}
      onOpenChange={(value) => {
        if (!value) onClose();
      }}
    >
      <BottomSheet.Portal>
        <BottomSheet.Overlay />
        <BottomSheet.Content
          snapPoints={["75%"]}
          enableDynamicSizing={false}
          enableOverDrag={false}
          backgroundClassName="rounded-t-lg"
          handleIndicatorClassName="w-8 bg-default-pressed"
          contentContainerClassName="h-full px-0 pt-2"
        >
          <View className="h-11 flex-row items-center justify-between px-4">
            <BottomSheet.Title className="typo-title">
              Art movements
            </BottomSheet.Title>
            <Pressable
              onPress={() => {
                onSelect(null);
                onClose();
              }}
              accessibilityRole="button"
            >
              <Text className="typo-body-strong text-foreground">Clear</Text>
            </Pressable>
          </View>
          <BottomSheetScrollView>
            {MOVEMENTS.map((movement) => (
              <Pressable
                accessibilityRole="button"
                onPress={() => pick(movement.id)}
                className="h-13 flex-row items-center gap-3 px-4 active:bg-default-pressed"
                key={movement.id}
                accessibilityState={{ selected: movement.id === selectedId }}
              >
                <Text
                  className={
                    movement.id === selectedId
                      ? "flex-1 typo-body-strong text-foreground"
                      : "flex-1 typo-body text-foreground"
                  }
                >
                  {movement.name}
                </Text>
                <Text className="typo-caption text-muted">
                  {formatMovementRange(movement.startYear, movement.endYear, {
                    circa: false,
                  })}
                </Text>

                <View className="size-5">{renderCheck(movement.id)}</View>
              </Pressable>
            ))}
          </BottomSheetScrollView>
        </BottomSheet.Content>
      </BottomSheet.Portal>
    </BottomSheet>
  );
}
