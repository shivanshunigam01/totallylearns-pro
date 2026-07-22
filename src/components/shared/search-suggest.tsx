import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { searchCourses } from "@/lib/course-search";
import { cn } from "@/lib/utils";

type SearchSuggestProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  inputClassName?: string;
  iconClassName?: string;
  dropdownClassName?: string;
  limit?: number;
  /** Extra content inside the input (e.g. ⌘K badge). */
  endAdornment?: ReactNode;
};

export function SearchSuggest({
  value,
  onChange,
  onSubmit,
  placeholder = "Search courses, certifications…",
  inputClassName,
  iconClassName,
  dropdownClassName,
  limit = 5,
  endAdornment,
}: SearchSuggestProps) {
  const navigate = useNavigate();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const results = searchCourses(value, limit);
  const showDropdown = open && value.trim().length > 0 && results.length > 0;

  useEffect(() => {
    setActiveIndex(-1);
  }, [value]);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const goToCourses = (q = value) => {
    const trimmed = q.trim();
    setOpen(false);
    if (onSubmit) {
      onSubmit(trimmed);
      return;
    }
    void navigate({
      to: "/courses",
      search: trimmed ? { q: trimmed } : {},
    });
  };

  const selectCourse = (course: { title: string; slug: string }) => {
    onChange(course.title);
    setOpen(false);
    void navigate({
      to: "/courses/$slug",
      params: { slug: course.slug },
    });
  };

  return (
    <div ref={rootRef} className="relative w-full">
      <Search
        className={cn(
          "pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-muted-foreground",
          iconClassName,
        )}
      />
      <input
        type="search"
        role="combobox"
        aria-expanded={showDropdown}
        aria-controls={listId}
        aria-autocomplete="list"
        autoComplete="off"
        value={value}
        placeholder={placeholder}
        onChange={(e) => {
          onChange(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (!showDropdown) {
            if (e.key === "Enter") {
              e.preventDefault();
              goToCourses();
            }
            return;
          }
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveIndex((i) => Math.min(i + 1, results.length - 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveIndex((i) => Math.max(i - 1, -1));
          } else if (e.key === "Escape") {
            setOpen(false);
          } else if (e.key === "Enter") {
            e.preventDefault();
            if (activeIndex >= 0) selectCourse(results[activeIndex]);
            else goToCourses();
          }
        }}
        className={cn(
          "w-full rounded-full border border-border bg-card pl-10 pr-4 py-2.5 text-sm outline-none transition focus:border-gold/50 focus:ring-2 focus:ring-gold/20",
          endAdornment && "pr-14",
          inputClassName,
        )}
      />
      {endAdornment}

      {showDropdown && (
        <div
          id={listId}
          role="listbox"
          className={cn(
            "absolute left-0 right-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-2xl border border-border/80 bg-white shadow-[0_12px_40px_-12px_rgba(0,0,0,0.28)]",
            dropdownClassName,
          )}
        >
          <ul className="py-1.5">
            {results.map((course, index) => (
              <li key={course.id} role="option" aria-selected={index === activeIndex}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => selectCourse(course)}
                  className={cn(
                    "flex w-full items-center gap-3 px-3.5 py-2.5 text-left transition",
                    index === activeIndex ? "bg-slate-100" : "hover:bg-slate-50",
                  )}
                >
                  <div
                    className={cn(
                      "relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br shadow-sm",
                      course.gradient,
                    )}
                  >
                    <img
                      src={course.image}
                      alt={`${course.title} thumbnail`}
                      className="absolute inset-0 h-full w-full object-cover opacity-90"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-black/25" />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-slate-900">{course.title}</div>
                    <div className="truncate text-xs text-slate-500">Totally Learn</div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
          <div className="border-t border-slate-100 px-3.5 py-2.5">
            <button
              type="button"
              onClick={() => goToCourses()}
              className="text-sm font-semibold text-slate-800 hover:text-slate-950 transition"
            >
              See More
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
