"use client";

import { DayPicker, type DayPickerProps } from "react-day-picker";
import "react-day-picker/style.css";

/** Date picker styled with the brand palette through react-day-picker's CSS variables. */
export function Calendar(props: DayPickerProps) {
  return (
    <DayPicker
      showOutsideDays
      weekStartsOn={1}
      style={
        {
          "--rdp-accent-color": "#2C221E",
          "--rdp-accent-background-color": "#F1EBE1",
          "--rdp-today-color": "#A8685B",
          "--rdp-day-height": "40px",
          "--rdp-day-width": "40px",
        } as React.CSSProperties
      }
      {...props}
    />
  );
}
