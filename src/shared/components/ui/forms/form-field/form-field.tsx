import { type AnyFieldApi } from "@tanstack/react-form";
import { InputGroup, Label, TextField, useThemeColor } from "heroui-native";
import { Eye, EyeOff } from "lucide-react-native";
import { type ComponentProps, useState } from "react";
import { Pressable, Text } from "react-native";

type FormFieldProps = Omit<
  ComponentProps<typeof InputGroup.Input>,
  "value" | "onChangeText" | "onBlur"
> & {
  field: AnyFieldApi;
  label: string;
  helperText?: string;
  placeholder?: string;
  secureToggle?: boolean;
};
export function FormField({
  field,
  label,
  helperText,
  placeholder,
  secureToggle = false,
  isDisabled = false,
  ...rest
}: FormFieldProps) {
  const hasBeenSubmitted = field.form.state.submissionAttempts > 0;
  const error = field.state.meta.errors[0];
  const errorMessage = typeof error === "string" ? error : error?.message;
  const isInvalid =
    (field.state.meta.isBlurred || hasBeenSubmitted) && !!errorMessage;
  const subText = isInvalid ? errorMessage : helperText;
  const [isVisible, setIsVisible] = useState(false);
  const [foregroundColor, mutedColor] = useThemeColor(["foreground", "muted"]);

  return (
    <TextField isInvalid={isInvalid} isDisabled={isDisabled}>
      <Label className="px-0">
        <Label.Text className="typo-caption-strong text-foreground">
          {label}
        </Label.Text>
      </Label>
      <InputGroup>
        <InputGroup.Input
          value={field.state.value}
          onChangeText={field.handleChange}
          onBlur={field.handleBlur}
          placeholder={placeholder}
          {...rest}
          secureTextEntry={secureToggle && !isVisible}
          className={`pl-4 border-2 
        ${isInvalid ? "border-danger" : "border-transparent focus:border-foreground"}
        shadow-none h-12 rounded-md bg-default typo-body`}
        />
        {secureToggle && (
          <InputGroup.Suffix>
            <Pressable
              className="size-11 items-center justify-center"
              onPress={() => setIsVisible((v) => !v)}
              accessibilityRole="button"
              accessibilityLabel={isVisible ? "Hide password" : "Show password"}
            >
              {isVisible ? (
                <EyeOff size={20} color={foregroundColor} />
              ) : (
                <Eye size={20} color={mutedColor} />
              )}
            </Pressable>
          </InputGroup.Suffix>
        )}
      </InputGroup>
      {subText && (
        <Text
          className={`typo-caption ${isInvalid ? "text-danger" : "text-muted"}`}
        >
          {subText}
        </Text>
      )}
    </TextField>
  );
}
