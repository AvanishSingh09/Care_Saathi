
"use client";

import * as React from "react";

import {
  Combobox as ComboboxPrimitive
} from "@base-ui/react";

// Root component
const Combobox = ComboboxPrimitive.Root;

// Input component
const ComboboxInput = React.forwardRef(
  function ComboboxInput(
    {
      className = "",
      ...props
    },
    ref
  ) {

    return (

      <ComboboxPrimitive.Input
        ref={ref}
        data-slot="combobox-input"
        className={className}
        {...props}
      />

    );

  }
);

// Dropdown popup
function ComboboxContent({
  children,
  className = "",
  side = "bottom",
  sideOffset = 4,
  align = "start",
  ...props
}) {

  return (

    <ComboboxPrimitive.Portal>

      <ComboboxPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        className="combobox-positioner"
      >

        <ComboboxPrimitive.Popup
          data-slot="combobox-content"
          className={`common-search-popup w-(--anchor-width) overflow-hidden rounded-xl border border-slate-200 bg-popover text-popover-foreground shadow-lg ring-1 ring-black/5 ${className}`}
          {...props}
        >

          {children}

        </ComboboxPrimitive.Popup>

      </ComboboxPrimitive.Positioner>

    </ComboboxPrimitive.Portal>

  );

}

// Dropdown list
function ComboboxList({
  className = "",
  ...props
}) {

  return (

    <ComboboxPrimitive.List
      data-slot="combobox-list"
      className={`common-search-list ${className}`}
      {...props}
    />

  );

}

// Individual dropdown item
function ComboboxItem({
  children,
  className = "",
  ...props
}) {

  return (

    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={`common-search-item ${className}`}
      {...props}
    >

      <span>

        {children}

      </span>

      <ComboboxPrimitive.ItemIndicator
        className="common-search-indicator"
      >

        ✓

      </ComboboxPrimitive.ItemIndicator>

    </ComboboxPrimitive.Item>

  );

}

// Empty result
function ComboboxEmpty({
  className = "",
  ...props
}) {

  return (

    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={`common-search-empty ${className}`}
      {...props}
    />

  );

}

export {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty
};
