import { auth0 } from "@/shared/lib/auth0";
import { Roboto } from 'next/font/google';
import Link from "next/link";
import { Suspense } from "react";
import Button from "../Button/Button";
import NavBar from "../Navbar/NavBar";
import NavBarSkeleton from "../Navbar/NavBarSkeleton";
import styles from "./Header.module.css";

const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
})

async function Header() {
	// Check if user is authenticated
	const session = await auth0.getSession();
	

	return (
		<header className={styles.header}>
			<Link href="/">
				<div className={styles.headerBrand}>
					Sprint Lens{" "}
					<div className={`${styles.headerSuffix} ${roboto.className}`}>by SAW</div>
				</div>
			</Link>

			{session ? (
				<Suspense fallback={<NavBarSkeleton />}>
					<NavBar />
				</Suspense>
			) : (
				<>
					<Button href="auth/login">
						Log In
					</Button>
				</>
			)}
		</header>
	);
}

export default Header;
