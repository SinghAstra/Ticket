"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { type StatusFilter, TICKET_STATUSES } from "./types";

const FILTER_OPTIONS: StatusFilter[] = ["All", ...TICKET_STATUSES];

type StatusFilterSelectProps = {
  value: StatusFilter;
  onChange: (value: StatusFilter) => void;
};

export function StatusFilterSelect({
  value,
  onChange,
}: StatusFilterSelectProps) {
  return (
    <div className="flex items-center gap-2">
      <span id="status-filter-label" className="text-sm font-medium">
        Filter by status
      </span>
      <Select
        value={value}
        onValueChange={(next) => {
          if (next) onChange(next as StatusFilter);
        }}
      >
        <SelectTrigger
          aria-labelledby="status-filter-label"
          className="min-w-36"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {FILTER_OPTIONS.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
