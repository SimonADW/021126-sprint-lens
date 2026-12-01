"use client"
import React, { useState } from 'react'
import Pill from '../Pill/Pill'
import styles from "./CheckInForm.module.css"; 
import Button from '../Button/Button';

type mood = "1" | "2" | "3" | "4" | "5" | null;


function CheckInForm() {
	const [mood, setMood] = useState<mood>(null);
	const [etaDate, setEtaDate] = useState(()=>
		new Date().toISOString().split("T").slice(0,1)	
	)
	const [isBlockers, setIsBlockers] = useState(false);
	const [blockers, setBlockers] = useState<string[]>([])

	function handleMoodChange(event) {
		event.preventDefault();
		setMood(event.target.value);
	}

	function handleDateChange(event) {
		setEtaDate(event.target.value);
	}

	function handleBlockersChange(event) {
		setBlockers(event.target.value)
	}

	function handleSubmit(e) {
		e.preventDefault();
		console.log(`Submitted checkin: Mood ${mood}, ETA: ${etaDate}, Blockers ${isBlockers ? blockers : "None"}`)
	}

  return (
	<div className={styles.formWrapper}>
		<form onSubmit={handleSubmit} className={styles.checkInForm}>		
			<div className={styles.moodSection}>
				<label htmlFor='mood-button'>Current mood? 🤔</label>
				<div className={styles.pillRow}>
					<Pill onClick={handleMoodChange} isSelected={mood === "1"} value={1} colorVariant="error">1</Pill>
					<Pill onClick={handleMoodChange} isSelected={mood === "2"} value={2} colorVariant="warning">2</Pill>
					<Pill onClick={handleMoodChange} isSelected={mood === "3"} value={3} colorVariant="info">3</Pill>
					<Pill onClick={handleMoodChange} isSelected={mood === "4"} value={4} colorVariant="success">4</Pill>
					<Pill onClick={handleMoodChange} isSelected={mood === "5"} value={5} colorVariant="success">5</Pill>
				</div>
			</div>

			<div className={styles.etaSection}>
				<label htmlFor="date">What's your current tasks ETA?</label>
				<input className={styles.datePicker} type="date" id='date' value={etaDate} onChange={handleDateChange}/>				
			</div>

			<div className={styles.blockerSection}>
				<fieldset className={styles.radioGroup}>
					<legend>Any blockers?</legend>
					<div>
						<input type="radio" id='blocker-yes' checked={isBlockers} onChange={()=>setIsBlockers(true)} />
						<label htmlFor="blocker-yes">Yes</label>
					</div>

					<div>
						<input type="radio" id='blocker-no' checked={!isBlockers} onChange={()=>setIsBlockers(false)} />
						<label htmlFor="blocker-no">Nope</label>
					</div>
				</fieldset>

				<div className={`${styles.blockersTextSection} ${ isBlockers ? styles.visible : "" }`}>
					<label htmlFor='blockers'>⬇️ Complaints here ⬇️ </label >
					<textarea 
						placeholder='Specify blockers in comma separated list' 
						name="blockers-input" 
						id="blockers" 
						onChange={handleBlockersChange}
						value={blockers}
						rows={4}
						/>
				</div>
			</div>

			<Button variant='secondary'>✔️ Submit Check in</Button>
		</form>
	</div>
  )
}

export default CheckInForm	