import { Toast, useToast } from "heroui-native";
import { FadeInDown } from "react-native-reanimated";

// Doc §8.2 / UI §4.14: slides up 16px and fades in over ~200 ms
const entering = FadeInDown.duration(200).withInitialValues({
  opacity: 0,
  transform: [{ translateY: 16 }],
});

export function useAppToast() {
  const { toast } = useToast();
  const show = (label: string) => {
    toast.show({
      duration: 3000,
      component: (props) => (
        <Toast
          {...props}
          placement="bottom"
          animation={{ entering: { bottom: entering } }}
          className="self-center rounded-full border-0 bg-toast px-5 py-3 shadow-floating"
        >
          <Toast.Title
            numberOfLines={1}
            className="typo-body-strong text-accent-foreground"
          >
            {label}
          </Toast.Title>
        </Toast>
      ),
    });
  };
  return {
    saved: () => show("Saved to your gallery"),
    removed: () => show("Removed from your gallery"),
    failed: () => show("Couldn't update. Try again."),
  };
}
