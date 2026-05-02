import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const categories = ["Fresh Produce", "Street Food", "Textiles", "Handicrafts"];
  for (const name of categories) {
    await prisma.category.upsert({
      where: { slug: name.toLowerCase().replaceAll(" ", "-") },
      update: {},
      create: {
        name,
        slug: name.toLowerCase().replaceAll(" ", "-")
      }
    });
  }

  await prisma.marketLocation.upsert({
    where: { slug: "central-market" },
    update: {},
    create: {
      name: "Central Market",
      slug: "central-market",
      address: "Ward 4, Main Road",
      ward: "4",
      city: "Bengaluru",
      state: "Karnataka",
      capacity: 220,
      occupancy: 86,
      geoCoordinate: {
        create: {
          latitude: 12.9716,
          longitude: 77.5946
        }
      },
      utilities: {
        create: [
          { type: "Water", label: "Drinking water point", status: "available" },
          { type: "Toilet", label: "Public toilet block", status: "available" },
          { type: "Waste Disposal", label: "Segregated bins", status: "available" }
        ]
      }
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
