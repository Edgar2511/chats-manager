import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "../ui/select";
import * as SelectPrimitive from "@radix-ui/react-select";
import { useUnit } from "effector-react";
import { $chatsSortBy, setChatsSortBy } from "../../model";
import { SORTING_FIELDS } from "../../types";
import { ChevronDown } from "lucide-react";

export function SortDropdown() {
  const [sortBy, onSortChange] = useUnit([$chatsSortBy, setChatsSortBy]);

  const getDisplayText = () => {
    if (!sortBy || sortBy === SORTING_FIELDS.DATE) {
      return "Filter";
    }
    return `Filter: ${sortBy}`;
  };

  return (
    <Select value={sortBy} onValueChange={onSortChange}>
      <SelectTrigger className="w-fit border-none shadow-none">
        <span className="font-medium text-xl shadow-none mr-3">
          {getDisplayText()}
        </span>
        <SelectPrimitive.Icon asChild>
          <ChevronDown className="h-4 w-4 opacity-50" />
        </SelectPrimitive.Icon>
      </SelectTrigger>
      <SelectContent>
        {Object.values(SORTING_FIELDS).map((field) => (
          <SelectItem value={field} key={field}>
            Sort by: {field}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
