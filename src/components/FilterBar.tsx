import { useState } from "react";

type FilterType = "ALL" | "TODAY" | "WEEK" | "CUSTOM";

interface FilterBarProps {
  onFilterChange: (filter: FilterType, dateRange?: { start: Date; end: Date }) => void;
}

export default function FilterBar({ onFilterChange }: FilterBarProps) {
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");

  const handleCustomFilter = () => {
    if (customStart && customEnd) {
      onFilterChange("CUSTOM", {
        start: new Date(customStart),
        end: new Date(customEnd),
      });
    }
  };

  return (
    <div className="flex flex-wrap gap-4 items-center p-4 bg-[#0d1335] shadow-md rounded-lg">
      {/* Quick Filters */}
      <button
        onClick={() => onFilterChange("ALL")}
        className="px-4 py-2 rounded-md bg-purple-600 text-white hover:bg-purple-700"
      >
        All
      </button>
      <button
        onClick={() => onFilterChange("TODAY")}
        className="px-4 py-2 rounded-md bg-gray-700 text-white hover:bg-gray-800"
      >
        Today
      </button>
      <button
        onClick={() => onFilterChange("WEEK")}
        className="px-4 py-2 rounded-md bg-gray-700 text-white hover:bg-gray-800"
      >
        This Week
      </button>

      {/* Custom Date Range */}
      <div className="flex gap-2 items-center text-white">
        <label className="text-sm">From:</label>
        <input
          type="date"
          value={customStart}
          onChange={(e) => setCustomStart(e.target.value)}
          className="px-2 py-1 rounded-md bg-gray-800 text-white"
        />

        <label className="text-sm">To:</label>
        <input
          type="date"
          value={customEnd}
          onChange={(e) => setCustomEnd(e.target.value)}
          className="px-2 py-1 rounded-md bg-gray-800 text-white"
        />

        <button
          onClick={handleCustomFilter}
          className="px-4 py-2 rounded-md bg-purple-600 text-white hover:bg-purple-700"
        >
          Apply
        </button>
      </div>
    </div>
  );
}
