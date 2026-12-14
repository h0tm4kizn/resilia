import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Search } from "lucide-react";
import { submissionStatuses } from "../../data/demo";

type Props = {
  value: string;
  onChange: (value: string) => void;
  options?: readonly string[];
  ariaLabel?: string;
  optionLabels?: Record<string, string>;
  optionDetails?: Record<string, string>;
  optionSearchText?: Record<string, string>;
  searchable?: boolean;
  placeholder?: string;
  matchTriggerWidth?: boolean;
  className?: string;
};

export default function SubmissionStatusSelect({ value, onChange, options = submissionStatuses, ariaLabel = "Filter submissions by status", optionLabels = {}, optionDetails = {}, optionSearchText = {}, searchable = false, placeholder = "Select an option", matchTriggerWidth = true, className = "" }: Props) {
  const rootRef = useRef<HTMLDivElement>(null); const triggerRef = useRef<HTMLButtonElement>(null); const menuRef = useRef<HTMLDivElement>(null); const searchRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false); const [menuStyle, setMenuStyle] = useState<React.CSSProperties | null>(null); const [query, setQuery] = useState(""); const [activeIndex, setActiveIndex] = useState(0); const [keyboardActive, setKeyboardActive] = useState(false);
  const display = (option: string) => optionLabels[option] ?? option;
  const filteredOptions = options.filter((option) => `${display(option)} ${optionDetails[option] ?? ""} ${optionSearchText[option] ?? ""}`.toLowerCase().includes(query.trim().toLowerCase()));
  useEffect(() => {
    if (!open) return;
    const updatePosition = () => { const trigger = triggerRef.current; if (!trigger) return; const rect = trigger.getBoundingClientRect(); const modal = trigger.closest<HTMLElement>(".modal")?.getBoundingClientRect(); const gap = 7; const lowerBound = Math.min(window.innerHeight - 8, modal?.bottom ?? window.innerHeight - 8); const upperBound = Math.max(8, modal?.top ?? 8); const spaceBelow = lowerBound - rect.bottom - gap; const spaceAbove = rect.top - upperBound - gap; const preferredHeight = Math.min(280, Math.max(96, filteredOptions.length * 40 + (searchable ? 66 : 12))); const opensUpward = spaceBelow < preferredHeight && spaceAbove > spaceBelow; const menuWidth = matchTriggerWidth ? rect.width : Math.min(window.innerWidth - 16, Math.max(rect.width, searchable ? 280 : 220)); const availableSpace = Math.max(64, opensUpward ? spaceAbove : spaceBelow); const maxHeight = Math.min(280, availableSpace); setMenuStyle({ position: "fixed", top: opensUpward ? rect.top - gap : rect.bottom + gap, left: Math.max(8, Math.min(rect.left, window.innerWidth - menuWidth - 8)), width: menuWidth, maxHeight, overflowY: searchable ? "hidden" : "auto", overscrollBehavior: "contain", WebkitOverflowScrolling: "touch", transform: opensUpward ? "translateY(-100%)" : undefined }); };
    const closeOnOutsideClick = (event: MouseEvent) => { const target = event.target as Node; if (!rootRef.current?.contains(target) && !menuRef.current?.contains(target)) setOpen(false); };
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") { event.preventDefault(); setOpen(false); triggerRef.current?.focus(); } };
    document.addEventListener("mousedown", closeOnOutsideClick); document.addEventListener("keydown", closeOnEscape); window.addEventListener("resize", updatePosition); window.addEventListener("scroll", updatePosition, true); window.requestAnimationFrame(() => { updatePosition(); if (searchable) searchRef.current?.focus(); requestAnimationFrame(() => menuRef.current?.querySelector<HTMLElement>("[data-selected=\"true\"]")?.scrollIntoView({ block: "nearest" })); });
    return () => { document.removeEventListener("mousedown", closeOnOutsideClick); document.removeEventListener("keydown", closeOnEscape); window.removeEventListener("resize", updatePosition); window.removeEventListener("scroll", updatePosition, true); };
  }, [open, query, searchable, matchTriggerWidth, options, optionDetails]);
  useEffect(() => {
    if (!open || !menuStyle) return;
    requestAnimationFrame(() => menuRef.current?.querySelector<HTMLElement>("[data-selected=\"true\"]")?.scrollIntoView({ block: "nearest" }));
  }, [open, menuStyle, value, query]);
  const choose = (next: string) => { onChange(next); setOpen(false); setQuery(""); triggerRef.current?.focus(); };
  const move = (direction: number) => { setKeyboardActive(true); setActiveIndex((index) => filteredOptions.length ? (index + direction + filteredOptions.length) % filteredOptions.length : 0); };
  const openMenu = () => { setActiveIndex(Math.max(filteredOptions.indexOf(value), 0)); setOpen((current) => !current); };
  return <div className={`status-select${className ? ` ${className}` : ""}`} ref={rootRef}><button ref={triggerRef} className="status-select-trigger" type="button" aria-haspopup="listbox" aria-expanded={open} aria-label={ariaLabel} onClick={openMenu} onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); setOpen(false); } else if (event.key === "ArrowDown" || event.key === "ArrowUp") { event.preventDefault(); setOpen(true); move(event.key === "ArrowDown" ? 1 : -1); } else if (event.key === "Home" || event.key === "End") { event.preventDefault(); setOpen(true); setKeyboardActive(true); setActiveIndex(event.key === "Home" ? 0 : filteredOptions.length - 1); } else if ((event.key === "Enter" || event.key === " ") && open && filteredOptions[activeIndex]) { event.preventDefault(); choose(filteredOptions[activeIndex]); } }}><span className="status-select-value">{value ? display(value) : placeholder}</span><ChevronDown size={16} strokeWidth={1.9} aria-hidden="true" /></button>{open && menuStyle && createPortal(<div className={`status-select-menu${searchable ? " is-searchable" : ""}`} ref={menuRef} style={menuStyle} role="listbox" aria-label={ariaLabel}>{searchable && <label className="status-select-search"><Search size={15} aria-hidden="true" /><input ref={searchRef} value={query} onChange={(event) => { setQuery(event.target.value); setActiveIndex(0); setKeyboardActive(false); }} onKeyDown={(event) => { if (event.key === "ArrowDown" || event.key === "ArrowUp") { event.preventDefault(); move(event.key === "ArrowDown" ? 1 : -1); } else if (event.key === "Enter" && filteredOptions[activeIndex]) { event.preventDefault(); choose(filteredOptions[activeIndex]); } }} placeholder={`Search ${ariaLabel.toLowerCase()}`} aria-label={`Search ${ariaLabel.toLowerCase()}`} /></label>}<div className={searchable ? "status-select-results" : undefined}>{filteredOptions.length ? filteredOptions.map((option, index) => { const selected = option === value; const keyboardHighlighted = keyboardActive && index === activeIndex; return <button className={selected ? "selected" : ""} data-selected={selected ? "true" : "false"} data-keyboard-highlighted={keyboardHighlighted ? "true" : "false"} type="button" role="option" aria-selected={selected} key={option} onMouseEnter={() => { setActiveIndex(index); setKeyboardActive(false); }} onClick={() => choose(option)}><strong>{display(option)}</strong>{optionDetails[option] && <small>{optionDetails[option]}</small>}</button>; }) : <div className="status-select-empty">No matching options.</div>}</div></div>, document.body)}</div>;
}
