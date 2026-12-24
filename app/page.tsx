import "./page.scss";

const about = "I’m a software engineer at Dover Corporation, where I implement agentic solutions for pharmaceutical and manufacturing products. Prior to that, I studied Computer Science at the University of Chicago (switching from my original major of Physics my freshman year) and worked in The Szostak Lab helping to quantify methodological bias in short RNA sequencing procedures. My current interests are in integrating AI to accelerate scientific research in the biological sciences.";

const projects = [
	{
		title: "Simple Jarvis",
		href: "https://github.com/liamhade/Simple-Jarvis",
		desc: "A simple fullstack Windows application that connects the ChatGPT API to a QT Creator GUI.",
	},
	{
		title: "PokerBot",
		href: "https://github.com/liamhade/PokerBot",
		desc: "A project for learning C++ by building a playable poker engine, with some exploration of Monte Carlo simulation along the way.",
	},
];

// Rendered in AMA style: authors, title, journal, then year;volume(issue):article.
const publications = [
	{
		authors: "Colville BWF, Zhao J, Hade L, Szostak JW.",
		title: "tinyRNA-seq: an optimized approach to sequencing tiny RNAs and primitive RNA genomes.",
		href: "https://doi.org/10.1093/nar/gkag1337",
		journal: "Nucleic Acids Res.",
		details: "2026;54(22):gkag1337. doi:10.1093/nar/gkag1337",
	},
];

export default function Home() {
	return (
		<>
			<section aria-label="About me">
				<p>{about}</p>
			</section>

			<section className="home-section">
				<h2>Portfolio</h2>
				<ul>
					{projects.map((project) => (
						<li key={project.href}>
							<a href={project.href} target="_blank" rel="noopener noreferrer">{project.title}</a>: {project.desc}
						</li>
					))}
				</ul>
			</section>

			<section className="home-section">
				<h2>Publications</h2>
				<ul>
					{publications.map((pub) => (
						<li key={pub.href}>
							{pub.authors} <a href={pub.href} target="_blank" rel="noopener noreferrer">{pub.title}</a> <cite>{pub.journal}</cite> {pub.details}
						</li>
					))}
				</ul>
			</section>
		</>
	);
}
