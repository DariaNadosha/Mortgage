export async function fetchReviews() {
    try {
        const response = await fetch(
            "https://dummyjson.com" + "/comments?limit=10",
        );

        if (!response.ok) {
            throw new Error("Ошибка загрузки отзывов");
        }

        const data = await response.json();

        const customNames = ["Emily Pearson", "Michael Bronson"];

        const customTexts = [
            "Terms of your offer, how quickly you can turn things around and who your lenders is. advising, calling listing agents, to get your deal done, Offer-Stage advising, calling listing agents, to get your deal done.",
            "Terms of your offer, how quickly you can turn things around and who your lenders is. advising, calling listing agents, to get your deal done, Offer-Stage advising, calling listing agents, to get your deal done.",
        ];

        const cities = [
            "New York",
            "Los Angeles",
            "Chicago",
            "Miami",
            "Austin",
            "Seattle",
            "Boston",
            "Denver",
            "San Diego",
            "Atlanta",
        ];
        const jobs = [
            "Engineer",
            "Designer",
            "Product Manager",
            "Architect",
            "Doctor",
            "Teacher",
            "Entrepreneur",
            "Analyst",
            "Marketing Lead",
            "Developer",
        ];
        const photos = ["/src/img/emily.png", "/src/img/michael.png"];
        const sources = [
            "/src/img/icons/google.svg",
            "/src/img/icons/zillow.svg",
        ];

        return data.comments.map((item, index) => ({
            city: cities[index % cities.length],
            name: customNames[index] ?? item.user.fullName,
            position: jobs[index % jobs.length],
            photo: photos[index % photos.length],
            sourceIcon: sources[index % sources.length],
            text: customTexts[index] ?? item.body,
        }));
    } catch (error) {
        console.error("Не удалось загрузить отзывы", error);
        return [];
    }
}
