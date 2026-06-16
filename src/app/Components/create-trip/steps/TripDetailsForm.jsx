"use client";

import React, { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCloudArrowUp } from "@fortawesome/free-solid-svg-icons";
import Input from "@/app/Components/shared/input/Input";
import styles from "./StepForm.module.scss";

export default function TripDetailsForm({ formData, setFormData, onNext, onSaveDraft }) {
  const photoInputRef = useRef(null);
  const update = (key) => (value) => setFormData((prev) => ({ ...prev, [key]: value }));

  const photos = formData.destinationPhotos ?? [];
  const addPhotos = (e) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setFormData((prev) => ({
      ...prev,
      destinationPhotos: [...(prev.destinationPhotos ?? []), ...files],
    }));
  };
  const removePhoto = (index) => {
    setFormData((prev) => ({
      ...prev,
      destinationPhotos: (prev.destinationPhotos ?? []).filter((_, i) => i !== index),
    }));
  };

  const hasRequired =
    (formData.tripName ?? "").trim() &&
    (formData.description ?? "").trim() &&
    Number(formData.maxPeople) > 0;

  return (
    <div className={`${styles.form} ${styles.formFullWidth}`}>
      <h1 className={`${styles.heading} ${styles.headingWithBorder}`}>Trip details</h1>
      <div className={styles.fields}>
        <Input
          label="Trip name"
          value={formData.tripName ?? ""}
          onChange={update("tripName")}
          placeholder="e.g. Weekend in Goa"
          className={styles.fullWidthField}
        />
        <Input
          label="Description"
          value={formData.description ?? ""}
          onChange={update("description")}
          placeholder="Short description of the trip"
          className={styles.fullWidthField}
        />
        <div className={`${styles.inputWrapper} ${styles.fullWidthField}`}>
          <label className={styles.label}>
            Maximum number of people required <span className={styles.required}>*</span>
          </label>
          <input
            type="number"
            min={1}
            max={999}
            className={styles.input}
            value={formData.maxPeople ?? ""}
            onChange={(e) => update("maxPeople")(e.target.value)}
            placeholder="e.g. 4"
          />
        </div>
        <div className={styles.photoSection}>
          <label className={styles.label}>Destination photos</label>
          <input
            ref={photoInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={addPhotos}
            className={styles.fileInput}
          />
          <button
            type="button"
            className={styles.uploadBox}
            onClick={() => photoInputRef.current?.click()}
          >
            <FontAwesomeIcon icon={faCloudArrowUp} className={styles.uploadBoxIcon} />
            <p className={styles.uploadBoxText}>
              <span className={styles.uploadBoxClick}>Click to upload</span>
              <span> or drag and drop</span>
            </p>
            <p className={styles.uploadBoxHint}>SVG, PNG, JPG or GIF (max. 800x400px)</p>
          </button>
          {photos.length > 0 && (
            <div className={styles.photoGrid}>
              {photos.map((file, i) => (
                <div key={i} className={styles.photoPreview}>
                  <img
                    src={URL.createObjectURL(file)}
                    alt={`Destination ${i + 1}`}
                    className={styles.photoImg}
                  />
                  <button
                    type="button"
                    className={styles.photoRemove}
                    onClick={() => removePhoto(i)}
                    aria-label="Remove photo"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className={styles.actions}>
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
            onClick={onNext}
            disabled={!hasRequired}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
