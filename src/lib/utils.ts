import { calculate } from "calculate-readtime";

export function formatDate(date: Date) {
	return Intl.DateTimeFormat("en-US", {
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
	}).format(date);
}

export function readingTime(html: string) {
	const textOnly = html.replace(/<[^>]+>/g, "");
	return calculate(textOnly, {
		lessThanOne: "1 min read",
		singular: "%{minute} min read",
		plural: "%{minute} min read",
	});
}
