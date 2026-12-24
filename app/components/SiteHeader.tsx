import "./SiteHeader.scss";
import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const socials = [
	{ label: "GitHub", href: "https://github.com/liamhade/liamhade", icon: "/hero/github.webp" },
	{ label: "LinkedIn", href: "https://www.linkedin.com/in/liam-hade-516403209/", icon: "/hero/linkedin.webp" },
];

export default function SiteHeader() {
	return (
		<header className="site-header">
			<div className="site-header-identity">
				<Link className="site-header-name" href="/">Liam Hade</Link>
				<div className="site-header-socials">
					{socials.map((social) => (
						<a href={social.href} key={social.label} target="_blank" rel="noopener noreferrer" aria-label={social.label} title={social.label}>
							<Image src={social.icon} alt="" width={26} height={26} />
						</a>
					))}
				</div>
			</div>
			<ThemeToggle />
		</header>
	);
}
