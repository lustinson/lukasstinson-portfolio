"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { ChevronDownIcon, CheckIcon } from "@/components/icons";

export interface CustomSelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  id: string;
  name: string;
  value: string;
  options: readonly CustomSelectOption[];
  onValueChange: (value: string) => void;
  appearance?: "light" | "dark";
  className?: string;
  ariaDescribedBy?: string;
  invalid?: boolean;
}

export function CustomSelect({
  id,
  name,
  value,
  options,
  onValueChange,
  appearance = "light",
  className = "",
  ariaDescribedBy,
  invalid = false,
}: CustomSelectProps) {
  const listboxId = `${id}-${useId().replace(/:/g, "")}`;
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      0,
      options.findIndex((option) => option.value === value),
    ),
  );
  const selectedOption =
    options.find((option) => option.value === value) ?? options[0];
  const buttonAppearance =
    appearance === "dark"
      ? "border-white/25 bg-white/10 text-white hover:border-white/45 focus:border-accent-lime focus:bg-white/15 aria-[invalid=true]:border-accent-lime aria-[invalid=true]:ring-accent-lime/35"
      : "border-line bg-card text-foreground hover:border-foreground/40 focus:border-accent focus:bg-background aria-[invalid=true]:border-accent aria-[invalid=true]:ring-accent/25";

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  const selectIndex = (index: number) => {
    const option = options[index];
    if (!option) return;
    onValueChange(option.value);
    setActiveIndex(index);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const openAtSelected = () => {
    setActiveIndex(
      Math.max(
        0,
        options.findIndex((option) => option.value === value),
      ),
    );
    setOpen(true);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
      return;
    }

    if (event.key === "Tab") {
      setOpen(false);
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (open) selectIndex(activeIndex);
      else openAtSelected();
      return;
    }

    if (
      !["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)
    ) {
      return;
    }

    event.preventDefault();
    if (!open) {
      openAtSelected();
      return;
    }

    if (event.key === "Home") setActiveIndex(0);
    else if (event.key === "End") setActiveIndex(options.length - 1);
    else if (event.key === "ArrowDown") {
      setActiveIndex((index) => (index + 1) % options.length);
    } else {
      setActiveIndex(
        (index) => (index - 1 + options.length) % options.length,
      );
    }
  };

  const handleTypeAhead = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }

    const match = options.findIndex((option) =>
      option.label.toLocaleLowerCase().startsWith(event.key.toLocaleLowerCase()),
    );
    if (match >= 0) {
      event.preventDefault();
      setActiveIndex(match);
      setOpen(true);
    }
  };

  return (
    <div ref={rootRef} className={`relative ${className}`.trim()}>
      <input type="hidden" name={name} value={selectedOption?.value ?? ""} />
      <button
        ref={buttonRef}
        id={id}
        type="button"
        className={`flex min-h-12 w-full items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left text-base outline-none transition aria-[invalid=true]:ring-2 ${buttonAppearance}`}
        role="combobox"
        aria-controls={listboxId}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-invalid={invalid}
        aria-describedby={ariaDescribedBy}
        aria-activedescendant={
          open ? `${listboxId}-${options[activeIndex]?.value}` : undefined
        }
        onClick={() => (open ? setOpen(false) : openAtSelected())}
        onKeyDown={(event) => {
          handleKeyDown(event);
          if (!event.defaultPrevented) handleTypeAhead(event);
        }}
        onBlur={(event) => {
          if (!event.currentTarget.parentElement?.contains(event.relatedTarget)) {
            setOpen(false);
          }
        }}
      >
        <span className="min-w-0 truncate">{selectedOption?.label}</span>
        <ChevronDownIcon
          className={`size-5 shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open ? (
        <ul
          id={listboxId}
          className={`absolute inset-x-0 top-[calc(100%+0.5rem)] z-20 max-h-72 overflow-y-auto rounded-xl border p-1.5 shadow-xl ${
            appearance === "dark"
              ? "border-white/20 bg-foreground"
              : "border-line bg-card"
          }`}
          role="listbox"
          aria-labelledby={id}
        >
          {options.map((option, index) => {
            const selected = option.value === value;
            const active = index === activeIndex;
            return (
              <li
                key={option.value}
                id={`${listboxId}-${option.value}`}
                className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-accent text-white"
                    : selected
                      ? appearance === "dark"
                        ? "bg-white/10 text-white"
                        : "bg-surface-cobalt-soft text-foreground"
                      : appearance === "dark"
                        ? "text-zinc-200 hover:bg-white/10 hover:text-white"
                        : "text-muted hover:bg-surface-soft hover:text-foreground"
                }`}
                role="option"
                aria-selected={selected}
                onMouseMove={() => setActiveIndex(index)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => selectIndex(index)}
              >
                <span>{option.label}</span>
                {selected ? (
                  <CheckIcon
                    className={`size-4 shrink-0 ${
                      appearance === "dark" ? "text-accent-lime" : "text-accent"
                    }`}
                  />
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
