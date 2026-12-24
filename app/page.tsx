import "./page.scss";

// TODO: placeholder content, to be replaced once the design is settled.
const about = "Placeholder for info about me. A short paragraph goes here: what I do now, what I worked on before, and what I am interested in next. Three or four lines is about the right length for this box.";

const sections = [
	{
		title: "Portfolio",
		items: ["Project name: one line on what it does", "Project name: one line on what it does"],
	},
	{
		title: "Publications",
		items: ["Paper title, journal, year"],
	},
];

export default function Home() {
	return (
		<>
			<section className="about" aria-label="About me">
				<p>{about}</p>
			</section>

			{sections.map((section) => (
				<section className="home-section" key={section.title}>
					<h2>{section.title}</h2>
					<ul>
						{section.items.map((item, idx) => (
							<li key={idx}>{item}</li>
						))}
					</ul>
				</section>
			))}
		</>
	);
}
