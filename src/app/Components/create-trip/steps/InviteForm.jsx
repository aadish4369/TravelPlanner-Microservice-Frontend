"use client";

import React from "react";
import Input from "@/app/Components/shared/input/Input";
import styles from "./StepForm.module.scss";

export default function InviteForm({ formData, setFormData, onNext, onBack }) {
  const update = (key) => (value) => setFormData((prev) => ({ ...prev, [key]: value }));

  return (
    <div className={styles.form}>
      <h1 className={styles.heading}>Invite</h1>
      <p className={styles.subheading}>Invite friends or share a link.</p>
      <div className={styles.fields}>
        <Input
          label="Invite by email (optional)"
          type="email"
          value={formData.inviteEmails ?? ""}
          onChange={update("inviteEmails")}
          placeholder="emails separated by comma"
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
