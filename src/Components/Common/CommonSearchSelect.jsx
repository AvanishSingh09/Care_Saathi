
import { useState } from "react";
import { Label } from "@/components/ui/label";

import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty
} from "@/components/ui/combobox";

export default function CommonSearchSelect({
  options = [],
  value,
  onChange,
  inputRef,
  placeholder = "Search...",
  id,
  label,
  required = false,
  autoFocus = false
}) {

  const [isOpen, setIsOpen] = useState(false);

  const selected = options.find(
    item => String(item.value) === String(value)
  ) || null;

  const [search, setSearch] = useState(
    () => selected?.label ?? ""
  );

  return (

    <div className="form-group">

      {label && (

        <Label
          htmlFor={id}
          className="text-xs font-semibold text-slate-700"
        >

          {label}

          {required && <span className="text-red-500">*</span>}

        </Label>

      )}

      <Combobox
        items={options}
        value={selected}
        inputValue={search}
        open={isOpen && search.trim() !== ""}
        openOnInputClick={false}

        itemToStringLabel={item => item.label}

        itemToStringValue={item => String(item.value)}

        isItemEqualToValue={(item, selectedItem) =>
          String(item?.value) ===
          String(selectedItem?.value)
        }

       onOpenChange={open => {
          console.log("Dropdown opening:", open);
          setIsOpen(open);
        }}

        onInputValueChange={(text, details) => {

          setSearch(text);

          if (details?.reason === "input-change") {

            if (selected && text !== selected.label) {

              onChange("");

            }

            setIsOpen(text.trim() !== "");

          }
          console.log("Typed text:", text);
console.log("Event reason:", details?.reason);
        }}

        onValueChange={item => {

          onChange(item?.value ?? "");

          setSearch(item?.label ?? "");

          setIsOpen(false);

        }}
      >

        <ComboboxInput
          id={id}
          ref={inputRef}
          placeholder={placeholder}
          autoFocus={autoFocus}
          autoComplete="off"
          aria-required={required}
          className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 shadow-xs outline-none placeholder:text-slate-400 focus:border-teal-500 focus:ring-[3px] focus:ring-teal-500/20"
        />

        <ComboboxContent>

          <ComboboxEmpty>

            No matching records found

          </ComboboxEmpty>

          <ComboboxList>

            {item => (

              <ComboboxItem
                key={item.value}
                value={item}
              >

                {item.label}

              </ComboboxItem>

            )}

          </ComboboxList>

        </ComboboxContent>

      </Combobox>

    </div>

  );

}
