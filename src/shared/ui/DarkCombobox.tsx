// DarkCombobox.tsx
"use client";
import * as React from "react";
import { useCombobox } from "downshift";

export function DarkCombobox({
  label,
  items,
  placeholder = "Type or choose…",
  className = "w-full",
  value,
  onChange,
  disabled,
  id,
}: {
  label?: string;
  items: string[];
  placeholder?: string;
  className?: string;
  value: string | null;
  onChange: (v: string | null) => void;
  disabled?: boolean;
  id?: string;
}) {
  const [filtered, setFiltered] = React.useState<string[]>(items);
  React.useEffect(() => setFiltered(items), [items]);

  const {
    isOpen,
    getLabelProps,
    getInputProps,
    getMenuProps,
    getItemProps,
    getToggleButtonProps,
    highlightedIndex,
    selectedItem,
  } = useCombobox<string>({
    items: filtered,
    selectedItem: value ?? null,
    itemToString: (item) => item ?? "",
    onInputValueChange({ inputValue }) {
      const q = (inputValue ?? "").toLowerCase().trim();
      setFiltered(q ? items.filter((i) => i.toLowerCase().includes(q)) : items);
    },
    onSelectedItemChange({ selectedItem: sel }) {
      onChange(sel ?? null);
    },
  });

  return (
    <div className={`relative ${className}`} aria-disabled={disabled}>
      {label && (
        <label className="mb-2 block text-sm font-medium text-white/60" {...getLabelProps({ htmlFor: id })}>
          {label}
        </label>
      )}

      <div className="relative flex">
        <input
          {...getInputProps({ placeholder, disabled: !!disabled, id })}
          className="h-12 w-full rounded-xl border border-white/10 bg-white/3 px-4 text-white/90 outline-none ring-1 ring-white/10 placeholder:text-white/35 focus:border-white/15 focus:ring-white/20"
        />
        <button
          type="button"
          {...getToggleButtonProps({ disabled: !!disabled, "aria-label": "Toggle menu" })}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-2 text-white/60 hover:bg-white/5 hover:text-white"
        >
          ▾
        </button>
      </div>

      <ul
        {...getMenuProps()}
        className={`absolute left-0 top-full z-75 mt-2 max-h-56 w-full overflow-auto rounded-xl border border-white/10 bg-[linear-gradient(180deg,#0b0d10_0%,#0b0d10_85%,#0a0c0f_100%)] p-1 text-white shadow-xl ring-1 ring-white/10 ${
          !(isOpen && filtered.length) ? "hidden" : ""
        }`}
      >
        {isOpen &&
          filtered.map((item, index) => (
            <li
              key={`${item}-${index}`}
              {...getItemProps({ item, index })}
              className={`cursor-pointer rounded-lg px-3 py-2 text-sm ${
                highlightedIndex === index ? "bg-white/10" : "hover:bg-white/5"
              } ${selectedItem === item ? "font-medium" : ""}`}
            >
              {item}
            </li>
          ))}

        {isOpen && filtered.length === 0 && (
          <li className="rounded-lg px-3 py-2 text-sm text-white/50">Nothing found</li>
        )}
      </ul>
    </div>
  );
}
