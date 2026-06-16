"use client";

import React from "react";
import { DayPicker } from "react-day-picker";
import styles from "./Calendar.module.scss";
import "react-day-picker/style.css";

/**
 * Shared calendar with rounded corners and primary color for selected state.
 * Supports mode="single" | "range", selected, onSelect (see react-day-picker v9).
 */
export default function Calendar({ mode = "single", selected, onSelect, className, ...props }) {
  return (
    <DayPicker
      mode={mode}
      selected={selected}
      onSelect={onSelect}
      className={`${styles.calendar} ${className ?? ""}`.trim()}
      {...props}
    />
  );
}
