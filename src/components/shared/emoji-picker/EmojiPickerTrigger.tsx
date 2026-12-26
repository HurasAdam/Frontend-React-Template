import type { Theme } from "emoji-picker-react";
import { Smile } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmojiPickerPopover } from "./EmojiPickerPopover";

type EmojiPickerTriggerProps = {
  value?: string;
  onChange: (emoji: string) => void;
  disabled?: boolean;
  theme?: Theme;
};

export const EmojiPickerTrigger = ({
  value,
  onChange,
  disabled,
  theme = "light",
}: EmojiPickerTriggerProps) => {
  return (
    <EmojiPickerPopover
      value={value}
      onChange={onChange}
      disabled={disabled}
      theme={theme}
    >
      <Button
        type="button"
        variant="outline"
        size="icon"
        disabled={disabled}
        className="size-10 text-xl"
      >
        {value || <Smile className="size-4 text-muted-foreground" />}
      </Button>
    </EmojiPickerPopover>
  );
};
