"use client";

import React, { useMemo } from "react";
import { format, parse, isValid, eachDayOfInterval } from "date-fns";
import styles from "./StepForm.module.scss";

const DATE_FORMAT = "yyyy-MM-dd";

function parseDate(str) {
  if (!str) return undefined;
  const d = parse(str, DATE_FORMAT, new Date());
  return isValid(d) ? d : undefined;
}

export default function ReviewForm({ formData, onBack, onSubmit, onSaveDraft }) {
  const itineraryDaysList = useMemo(() => {
    const from = parseDate(formData.startDate);
    const to = parseDate(formData.endDate);
    if (!from || !to || from > to) return [];
    return eachDayOfInterval({ start: from, end: to });
  }, [formData.startDate, formData.endDate]);

  const itineraryDays = formData.itineraryDays ?? {};

  const hasRequired =
    (formData.tripName ?? "").trim() &&
    (formData.startDate ?? "") &&
    (formData.endDate ?? "");

  return (
    <div className={`${styles.form} ${styles.formFullWidth}`}>
      <h1 className={`${styles.heading} ${styles.headingWithBorder}`}>Review</h1>
      <p className={styles.subheading}>Check your trip details before creating.</p>

      <section className={styles.summarySection}>
        <h2 className={styles.summarySectionTitle}>Trip details</h2>
        <dl className={styles.summary}>
          <div className={styles.summaryRow}>
            <dt>Trip name</dt>
            <dd>{formData.tripName || "—"}</dd>
          </div>
          <div className={styles.summaryRow}>
            <dt>Description</dt>
            <dd>{formData.description || "—"}</dd>
          </div>
          <div className={styles.summaryRow}>
            <dt>Max. people</dt>
            <dd>{formData.maxPeople || "—"}</dd>
          </div>
          {formData.destinationPhotos?.length > 0 && (
            <div className={styles.summaryRow}>
              <dt>Destination photos</dt>
              <dd>{formData.destinationPhotos.length} photo(s)</dd>
            </div>
          )}
        </dl>
      </section>

      <section className={styles.summarySection}>
        <h2 className={styles.summarySectionTitle}>Dates</h2>
        <dl className={styles.summary}>
          <div className={styles.summaryRow}>
            <dt>Start date</dt>
            <dd>{formData.startDate || "—"}</dd>
          </div>
          <div className={styles.summaryRow}>
            <dt>End date</dt>
            <dd>{formData.endDate || "—"}</dd>
          </div>
        </dl>
      </section>

      {itineraryDaysList.length > 0 && (
        <section className={styles.summarySection}>
          <h2 className={styles.summarySectionTitle}>Itinerary by day</h2>
          <div className={styles.reviewDayList}>
            {itineraryDaysList.map((day, index) => {
              const dateKey = format(day, DATE_FORMAT);
              const dayData = itineraryDays[dateKey] ?? {};
              return (
                <div key={dateKey} className={styles.reviewDayCard}>
                  <div className={styles.reviewDayHeader}>
                    <span className={styles.reviewDayNum}>{index + 1}</span>
                    <span className={styles.reviewDayDate}>
                      {format(day, "EEE, d MMM yyyy")}
                    </span>
                  </div>
                  <dl className={styles.reviewDayDetails}>
                    <div className={styles.summaryRow}>
                      <dt>Location</dt>
                      <dd>{dayData.location || "—"}</dd>
                    </div>
                    <div className={styles.summaryRow}>
                      <dt>Estimated cost</dt>
                      <dd>{dayData.estimatedCost || "—"}</dd>
                    </div>
                    {(dayData.notes ?? "").trim() && (
                      <div className={styles.summaryRow}>
                        <dt>Notes</dt>
                        <dd className={styles.reviewDayNotes}>{dayData.notes}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <div className={styles.actions}>
        <button
          type="button"
          className={`${styles.secondaryButton} ${styles.secondaryButtonWhite}`}
          onClick={onBack}
        >
          Back
        </button>
        <div className={styles.actionsRight}>
          <button
            type="button"
            className={`${styles.secondaryButton} ${styles.secondaryButtonWhite}`}
            onClick={() => onSaveDraft?.(formData)}
            disabled={!hasRequired}
          >
            Save as draft
          </button>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={onSubmit}
            disabled={!hasRequired}
          >
            Create trip
          </button>
        </div>
      </div>
    </div>
  );
}
