"use client";

import React from "react";
import { format } from "date-fns";
import styles from "./ItineraryDayBlocks.module.scss";

const DATE_FORMAT = "yyyy-MM-dd";

function getDayKey(date) {
  return format(date, DATE_FORMAT);
}

export default function ItineraryDayBlocks({ days, itineraryDays = {}, onDayFieldChange }) {
  if (!days?.length) return null;

  return (
    <div className={styles.root}>
      <div className={styles.dayBlocks}>
        {days.map((day, index) => {
          const dateKey = getDayKey(day);
          const dayData = itineraryDays[dateKey] ?? {};
          return (
            <div key={dateKey} className={styles.dayBlock}>
              <div className={styles.dayBlockStatus}>
                <span className={styles.dayBlockStatusNum}>{index + 1}</span>
                <span className={styles.dayBlockStatusDate}>
                  {format(day, "EEE, d MMM yyyy")}
                </span>
              </div>
              <div className={styles.dayBlockRow}>
                <div className={styles.dayBlockField}>
                  <input
                    type="text"
                    className={styles.input}
                    value={dayData.location ?? ""}
                    onChange={(e) => onDayFieldChange(dateKey, "location", e.target.value)}
                    placeholder="Location"
                  />
                </div>
                <div className={styles.dayBlockField}>
                  <input
                    type="text"
                    className={styles.input}
                    value={dayData.estimatedCost ?? ""}
                    onChange={(e) => onDayFieldChange(dateKey, "estimatedCost", e.target.value)}
                    placeholder="Estimated cost"
                  />
                </div>
              </div>
              <div className={styles.dayBlockField}>
                <textarea
                  className={styles.textarea}
                  value={dayData.notes ?? ""}
                  onChange={(e) => onDayFieldChange(dateKey, "notes", e.target.value)}
                  placeholder="Notes"
                  rows={3}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
