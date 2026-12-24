"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const THEMES = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger
        aria-label="Change theme"
        className="ax-focus grid h-11 w-11 cursor-pointer place-items-center rounded-[10px] text-ink transition-colors hover:bg-surface-2 data-[state=open]:bg-surface-2"
      >
        {/* Swapped in CSS, so the server markup is right for either theme */}
        <Sun size={19} strokeWidth={1.8} className="dark:hidden" aria-hidden="true" />
        <Moon size={19} strokeWidth={1.8} className="hidden dark:block" aria-hidden="true" />
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-[60] min-w-40 rounded-xl border border-line bg-surface p-1.5 font-manrope text-ink shadow-panel"
        >
          <DropdownMenu.RadioGroup value={theme} onValueChange={setTheme}>
            {THEMES.map(({ value, label, icon: Icon }) => (
              <DropdownMenu.RadioItem
                key={value}
                value={value}
                className="flex h-10 cursor-pointer items-center gap-3 rounded-lg px-3 text-sm font-semibold outline-none data-[highlighted]:bg-surface-2"
              >
                <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                {label}
                <DropdownMenu.ItemIndicator className="ml-auto text-brand">
                  <Check size={16} strokeWidth={2.4} aria-hidden="true" />
                </DropdownMenu.ItemIndicator>
              </DropdownMenu.RadioItem>
            ))}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
