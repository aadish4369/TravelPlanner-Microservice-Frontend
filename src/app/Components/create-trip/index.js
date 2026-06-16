"use client";

import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleDot, faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { faCircle } from "@fortawesome/free-regular-svg-icons";
import styles from "./CreateTrip.module.scss";
import stepFormStyles from "./steps/StepForm.module.scss";
import { tripStatusBar } from "./tripStatusBar";

export { tripStatusBar } from "./tripStatusBar";

export default function CreateTripIndex() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});

  const steps = tripStatusBar;
  const current = steps[currentStep];
  const StepComponent = current.component;

  const goNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep((i) => i + 1);
  };

  const goBack = () => {
    if (currentStep > 0) setCurrentStep((i) => i - 1);
  };

  const handleSubmit = () => {
    // TODO: call API to create trip
    console.log("Create trip payload:", formData);
  };

  const handleSaveDraft = (draftData) => {
    // TODO: call API or persist draft (e.g. localStorage)
    console.log("Save as draft:", draftData);
  };

  return (
    <div className={styles.page}>
      <aside className={styles.statusTracker}>
        <h2 className={styles.trackerTitle}>Create trip</h2>
        <ol className={styles.stepList}>
          {steps.map((step, index) => {
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;
            return (
              <li
                key={step.id}
                className={`${styles.stepItem} ${isActive ? styles.stepItemActive : ""} ${isCompleted ? styles.stepItemCompleted : ""}`}
              >
                <button
                  type="button"
                  className={styles.stepButton}
                  onClick={() => setCurrentStep(index)}
                  aria-current={isActive ? "step" : undefined}
                >
                  <span className={styles.stepNumber}>
                    {isActive && (
                      <FontAwesomeIcon
                        icon={faCircleDot}
                        className={`${stepFormStyles.stepIcon} ${stepFormStyles.stepIconActive}`}
                      />
                    )}
                    {isCompleted && !isActive && (
                      <FontAwesomeIcon
                        icon={faCircleCheck}
                        className={`${stepFormStyles.stepIcon} ${stepFormStyles.stepIconCompleted}`}
                      />
                    )}
                    {!isActive && !isCompleted && (
                      <FontAwesomeIcon
                        icon={faCircle}
                        className={`${stepFormStyles.stepIcon} ${stepFormStyles.stepIconPending}`}
                      />
                    )}
                  </span>
                  <span className={styles.stepLabel}>{step.label}</span>
                </button>
                {isActive && step.description && (
                  <p className={styles.stepDescription}>{step.description}</p>
                )}
                {index < steps.length - 1 && (
                  <div className={styles.stepConnector} aria-hidden />
                )}
              </li>
            );
          })}
        </ol>
      </aside>
      <main className={styles.content}>
        <StepComponent
          formData={formData}
          setFormData={setFormData}
          currentStep={currentStep}
          stepCount={steps.length}
          onNext={goNext}
          onBack={goBack}
          onSubmit={handleSubmit}
          onSaveDraft={handleSaveDraft}
        />
      </main>
    </div>
  );
}
