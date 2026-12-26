import EmojiPicker, {
  type EmojiClickData,
  type Theme,
} from "emoji-picker-react";
import { useState } from "react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type EmojiPickerPopoverProps = {
  value?: string;
  onChange: (emoji: string) => void;
  disabled?: boolean;
  theme?: Theme;
  children: React.ReactNode;
};

export const EmojiPickerPopover = ({
  value,
  onChange,
  disabled = false,
  theme = "light",
  children,
}: EmojiPickerPopoverProps) => {
  const [open, setOpen] = useState(false);

  const handleEmojiClick = (emojiData: EmojiClickData) => {
    onChange(emojiData.emoji);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild disabled={disabled}>
        {children}
      </PopoverTrigger>

      <PopoverContent
        align="start"
        sideOffset={8}
        className="w-auto border-border/70 p-0"
      >
        <EmojiPicker
          theme={theme}
          onEmojiClick={handleEmojiClick}
          searchPlaceholder="Szukaj emoji..."
          width={340}
          height={400}
          previewConfig={{ showPreview: false }}
        />
      </PopoverContent>
    </Popover>
  );
};
