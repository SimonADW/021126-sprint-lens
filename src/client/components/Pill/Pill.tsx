import React from "react";
import styles from "./Pill.module.css";

type PillProps = {
	value: number;
	colorVariant?: "success" | "error" | "warning" | "info";
	onClick: React.MouseEventHandler<HTMLButtonElement>;
	isSelected: boolean;
	children: React.ReactNode;
};

function Pill({ value, colorVariant, onClick, isSelected, children }: PillProps) {
	return (
		<button className={`${styles.pill} ${isSelected ? styles.active: ""}`} value={value} onClick={onClick} style={{ backgroundColor: `var(--color-${colorVariant})`}}>
			{children}
		</button>
	);
}

export default Pill;
