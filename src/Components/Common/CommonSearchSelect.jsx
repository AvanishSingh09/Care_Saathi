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
  placeholder = "Search...",
  inputRef,
  id
}) {

  const selected = options.find(
    item => String(item.value) === String(value)
  ) || null;

  return (
    <Combobox
      items={options}
      value={selected}
      itemToStringLabel={item => item.label}
      itemToStringValue={item => String(item.value)}
      onValueChange={item => {
        onChange(item?.value ?? "");
      }}
    >

      <ComboboxInput
        ref={inputRef}
        placeholder={placeholder}
        showTrigger={false}
        showClear
        className="w-full"
      />

      <ComboboxContent>

        <ComboboxEmpty>
          No records found
        </ComboboxEmpty>

        <ComboboxList className="max-h-[100px] overflow-y-auto">

          {item => (
            <ComboboxItem
              key={item.value}
              value={item}
              className="text-xs"
            >
              {item.label}
            </ComboboxItem>
          )}

        </ComboboxList>

      </ComboboxContent>

    </Combobox>
  );
}