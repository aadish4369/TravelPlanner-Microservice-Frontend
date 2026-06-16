"use client";

import React from "react";
import Input from "@/app/Components/shared/input/Input";
import styles from "./StepForm.module.scss";

export default function DatesForm({ formData, setFormData, onNext, onBack }) {
  const update = (key) => (value) => setFormData((prev) => ({ ...prev, [key]: value }));

  return (
    <div className={styles.form}>
      <h1 className={styles.heading}>Dates</h1>
      <p className={styles.subheading}>When does your trip start and end?</p>
      <div className={styles.fields}>
        <Input
          label="Start date"
          type="date"
          value={formData.startDate ?? ""}
          onChange={update("startDate")}
        />
        <Input
          label="End date"
          type="date"
          value={formData.endDate ?? ""}
          onChange={update("endDate")}
        />
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.secondaryButton} onClick={onBack}>
          Back
        </button>
        <button type="button" className={styles.primaryButton} onClick={onNext}>
          Next
        </button>
      </div>
    </div>
  );
}
