"use client";
import React, { SyntheticEvent, useState } from "react";
import Pill from "../Pill/Pill";
import styles from "./CheckInForm.module.css";
import Button from "../Button/Button";

const ERROR_MESSAGES = {
	moodError: "Please select mood",
	dateError: "Please select a future date",
	blockerError: "Please describe you blocker(s), in a comma separated list."
}

type MoodType = "1" | "2" | "3" | "4" | "5" | null;

type CheckInFormDataType = {
	etaDate: string[];
	isBlockers: boolean;
	blockers: string[];
};
 
type ValidationErrors = keyof typeof ERROR_MESSAGES | null;

const today = new Date().toISOString().split("T").slice(0, 1)

function CheckInForm() {
	const [validationError, setValidationError] = useState<ValidationErrors>(null);
	const [mood, setMood] = useState<MoodType>(null);
	const [checkInFormData, setCheckInFormData] = useState<CheckInFormDataType>(
		{
			etaDate: today,
			isBlockers: false,
			blockers: [],
		},
	);

	function handleInputChange(event:React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
		setValidationError(null);
		const { name, value } = event.target;
		setCheckInFormData((prev)=> {
			return {
				...prev,
				[name]: value
			}
		})
	}
	
	function handleMoodChange(event) {
		event.preventDefault();
		setValidationError(null);
		setMood(event.target.value);
	}

	function handleSubmit(e) {
		e.preventDefault();
		if(!mood) return setValidationError("moodError");
		if(checkInFormData.etaDate < today) return setValidationError("dateError");
		if(checkInFormData.isBlockers && checkInFormData.blockers.length === 0) return setValidationError("blockerError");

		console.log(
			`Submitted checkin: Mood ${mood}, ETA: ${checkInFormData.etaDate}, Blockers ${checkInFormData.isBlockers ? checkInFormData.blockers : "None"}`,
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
							onClick={handleMoodChange}
							isSelected={mood === "1"}
							value={1}
							colorVariant="error"
						>
							1
						</Pill>
						<Pill
							name="mood"
							onClick={handleMoodChange}
							isSelected={mood === "2"}
							value={2}
							colorVariant="warning"
						>
							2
						</Pill>
						<Pill
							name="mood"
							onClick={handleMoodChange}
							isSelected={mood === "3"}
							value={3}
							colorVariant="info"
						>
							3
						</Pill>
						<Pill
							name="mood"
							onClick={handleMoodChange}
							isSelected={mood === "4"}
							value={4}
							colorVariant="success"
						>
							4
						</Pill>
						<Pill
							name="mood"
							onClick={handleMoodChange}
							isSelected={mood === "5"}
							value={5}
							colorVariant="success"
						>
							5
						</Pill>
					</div>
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
						value={checkInFormData.etaDate}
						onChange={handleInputChange}
					/>
				</div>

				<div className={styles.blockerSection}>
					<fieldset className={styles.radioGroup}>
						<legend>Any blockers?</legend>
						<div>
							<input
								name="isBlockers"
								type="radio"
								id="blocker-yes"
								checked={checkInFormData.isBlockers}
								onChange={()=> {
									setValidationError(null);
									setCheckInFormData((prev)=> ({...prev, isBlockers: true}));
								}}
							/>
							<label htmlFor="blocker-yes">Yes</label>
						</div>

						<div>
							<input
								name="isBlockers"
								type="radio"
								id="blocker-no"
								checked={!checkInFormData.isBlockers}
								onChange={()=> {
									setValidationError(null);
									setCheckInFormData((prev)=> ({...prev, isBlockers: false}));
								}}

							/>
							<label htmlFor="blocker-no">Nope</label>
						</div>
					</fieldset>

					<div
						className={`${styles.blockersTextSection} ${checkInFormData.isBlockers ? styles.visible : ""}`}
					>
						<label htmlFor="blockers">⬇️ Complaints here ⬇️ </label>
						<textarea
							placeholder="Specify blockers in comma separated list"
							name="blockers"
							id="blockers"
							onChange={handleInputChange}
							value={checkInFormData.blockers}
							rows={4}
						/>
					</div>
				</div>


				<div className={styles.submitContainer}>
					<Button variant="secondary">✔️ Submit Check in</Button>
					{validationError && <p className={styles.validationError}>{ERROR_MESSAGES[validationError]}</p>}
				</div>
			</form>
		</div>
	);
}

export default CheckInForm;
