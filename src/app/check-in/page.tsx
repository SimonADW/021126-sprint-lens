import { auth0 } from "@/shared/lib/auth0";
import { redirect } from "next/navigation";
import styles from "./page.module.css";
import Pill from "@/client/components/Pill/Pill";
import CheckInForm from "@/client/components/CheckInForm/CheckInForm";

async function CheckInPage() {
	// const session = await auth0.getSession();
	// if (!session) redirect("/auth/login");

	return (
		<>
			<section className={styles.checkInSection}>
				<h1>Check in</h1>
				<CheckInForm />

			</section>
		</>
	);
}

export default CheckInPage;
