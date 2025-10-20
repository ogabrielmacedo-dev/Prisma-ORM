import { prisma } from "@/prisma";

async function seed() {
	await prisma.user.createMany({
		data: [
			{
				name: "Mônica de Macedo",
				email: "monica@email.com",
			},
			{
				name: "Graziela de Macedo",
				email: "graziela@email.com",
			},
		],
	});
}

seed().then(() => {
	console.log("Database seeded!");
	prisma.$disconnect;
});
