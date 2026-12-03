import { SearchIcon } from "./CommonIcons";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
} from "@/components/ui/input-group";

function CommonSearch({
  value,
  onChange,
  placeholder = "Search..."
}) {
  return (
    <InputGroup className="h-9 w-56 rounded-lg border-slate-200 bg-white shadow-xs">
      <InputGroupInput
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="h-9 text-sm text-slate-700 placeholder:text-slate-400"
      />
      <InputGroupAddon align="inline-end" className="text-slate-400">
        <SearchIcon />
      </InputGroupAddon>
    </InputGroup>
  );
}

export default CommonSearch;
