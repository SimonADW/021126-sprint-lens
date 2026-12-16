"use client";
import { useReducer, useState } from "react";
import Pill from "../Pill/Pill";
import styles from "./CheckInForm.module.css";
import Button from "../Button/Button";

const ERROR_MESSAGES = {
	moodError: "Please select mood",
	dateError: "Please select a future date",
	blockerError: "Please describe you blocker(s)",
};

type MoodType = "1" | "2" | "3" | "4" | "5" | null;

type CheckInFormDataType = {
	mood: MoodType;
	etaDate: string;
	isBlockers: boolean;
	blockers: string[];
};

type ValidationErrors = keyof typeof ERROR_MESSAGES | null;

function checkInReducer(state, action) {
	switch (action.type) {
		case "mood":
			return {
				...state,
				mood: action.payload,
			};
		case "etaDate":
			return {
				...state,
				etaDate: action.payload,
			};
		case "isBlockers":
			return {
				...state,
				isBlockers: action.payload,
			};
		case "blockers":
			return {
				...state,
				blockers: action.payload,
			};
		default:
			break;
	}
}

function CheckInForm() {
	const [formData, dispatch] = useReducer(checkInReducer, {
		mood: null,
		etaDate: new Date().toISOString().split("T")[0],
		isBlockers: false,
		blockers: [],
	} as CheckInFormDataType);
	const [validationError, setValidationError] =
		useState<ValidationErrors>(null);
	const today = new Date().toISOString().split("T")[0];

	function handleChange(event) {
		setValidationError(null);

		// Handle Radiobuttons
		if (event.target.id === "blocker-yes") {
			return dispatch({ type: event.target.name, payload: true });
		} else if (event.target.id === "blocker-no") {
			return dispatch({ type: event.target.name, payload: false });
		}

		// Handle rest
		dispatch({ type: event.target.name, payload: event.target.value });
	}

	function validateForm() {
		if (!formData.mood) return setValidationError("moodError");
		if (formData.etaDate < today) return setValidationError("dateError");
		if (formData.isBlockers && formData.blockers.length === 0)
			return setValidationError("blockerError");
		return true;
	}

	function handleSubmit(e) {
		e.preventDefault();

		if (!validateForm()) return;

		console.log(
			`Submitted checkin: Mood ${formData.mood}, ETA: ${formData.etaDate}, Blockers ${formData.isBlockers ? formData.blockers : "None"}`,
		);
	}

	return (
		<div className={styles.formWrapper}>
			<form onSubmit={handleSubmit} className={styles.checkInForm}>
				<div className={styles.moodSection}>
					<label htmlFor="mood-button">Current mood? 🤔</label>
					<div className={styles.pillRow}>
						<Pill
							name="mood"
							onClick={handleChange}
							isSelected={formData.mood === "1"}
							value={1}
							colorVariant="error"
						>
							1
						</Pill>
						<Pill
							name="mood"
							onClick={handleChange}
							isSelected={formData.mood === "2"}
							value={2}
							colorVariant="warning"
						>
							2
						</Pill>
						<Pill
							name="mood"
							onClick={handleChange}
							isSelected={formData.mood === "3"}
							value={3}
							colorVariant="info"
						>
							3
						</Pill>
						<Pill
							name="mood"
							onClick={handleChange}
							isSelected={formData.mood === "4"}
							value={4}
							colorVariant="success"
						>
							4
						</Pill>
						<Pill
							name="mood"
							onClick={handleChange}
							isSelected={formData.mood === "5"}
							value={5}
							colorVariant="success"
						>
							5
						</Pill>
					</div>
					{validationError === "moodError" && (
						<p className={styles.validationError}>
							{ERROR_MESSAGES[validationError]}
						</p>
					)}
				</div>

				<div className={styles.etaSection}>
					<label htmlFor="date">
						What&apos;s your current tasks ETA?
					</label>
					<input
						name="etaDate"
						className={styles.datePicker}
						type="date"
						id="date"
						value={formData.etaDate}
						onChange={handleChange}
					/>
					{validationError === "dateError" && (
						<p className={styles.validationError}>
							{ERROR_MESSAGES[validationError]}
						</p>
					)}
				</div>

				<div className={styles.blockerSection}>
					<fieldset className={styles.radioGroup}>
						<legend>Any blockers?</legend>
						<div>
							<input
								name="isBlockers"
								type="radio"
								id="blocker-yes"
								checked={formData.isBlockers}
								onChange={handleChange}
							/>
							<label htmlFor="blocker-yes">Yes</label>
						</div>

						<div>
							<input
								name="isBlockers"
								type="radio"
								id="blocker-no"
								checked={!formData.isBlockers}
								onChange={handleChange}
							/>
							<label htmlFor="blocker-no">Nope</label>
						</div>
					</fieldset>

					<div className={`${styles.blockerRowWrapper} ${formData.isBlockers ? styles.visible : ""}`}>
						<div className={styles.blockersTextSection}>
							<label htmlFor="blockers">
								⬇️ Complaints here ⬇️{" "}
							</label>
							<textarea
								placeholder="Specify blockers in comma separated list"
								name="blockers"
								id="blockers"
								onChange={handleChange}
								value={formData.blockers}
								rows={4}
							/>
							{validationError === "blockerError" && (
								<p className={styles.validationError}>
									{ERROR_MESSAGES[validationError]}
								</p>
							)}
						</div>
					</div>
				</div>

				<Button variant="secondary">✔️ Submit Check in</Button>
			</form>
		</div>
	);
}

export default CheckInForm;
