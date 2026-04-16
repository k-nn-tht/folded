import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const demoUserId = "user_demo_recipelens";

  await prisma.step.deleteMany();
  await prisma.ingredient.deleteMany();
  await prisma.recipe.deleteMany();
  await prisma.importJob.deleteMany();

  const importJob = await prisma.importJob.create({
    data: {
      userId: demoUserId,
      sourceUrl: "https://www.instagram.com/reel/C_demo_pasta/",
      sourcePlatform: "instagram",
      status: "review_needed",
      extractorProvider: "mock",
      extractedText:
        "Creamy tomato pasta. Serves 2. 8 oz pasta, 2 tbsp olive oil, 3 garlic cloves, 1 can crushed tomatoes, 1/2 cup cream, basil, parmesan. Boil pasta, saute garlic, add tomatoes, stir in cream, toss together.",
      extractionConfidence: 0.88,
      warnings: ["Basil quantity not specified"],
      statusTimeline: [
        { status: "queued", label: "Import queued" },
        { status: "extracting", label: "Reel text extracted by mock provider" },
        { status: "normalizing", label: "Recipe schema generated" },
        { status: "review_needed", label: "Ready for human review" }
      ],
      recipe: {
        create: {
          userId: demoUserId,
          sourceUrl: "https://www.instagram.com/reel/C_demo_pasta/",
          sourcePlatform: "instagram",
          title: "Creamy Tomato Pasta",
          description: "A quick weeknight pasta pulled from a mock Reel import.",
          servings: 2,
          notes: ["Add pasta water if the sauce thickens too much."],
          extractionConfidence: 0.88,
          warnings: ["Basil quantity not specified"],
          rawExtractedText:
            "Creamy tomato pasta. Serves 2. 8 oz pasta, 2 tbsp olive oil, 3 garlic cloves, 1 can crushed tomatoes, 1/2 cup cream, basil, parmesan. Boil pasta, saute garlic, add tomatoes, stir in cream, toss together.",
          ingredients: {
            create: [
              {
                sortOrder: 1,
                quantity: "8",
                unit: "oz",
                ingredientName: "pasta"
              },
              {
                sortOrder: 2,
                quantity: "2",
                unit: "tbsp",
                ingredientName: "olive oil"
              },
              {
                sortOrder: 3,
                quantity: "3",
                unit: "cloves",
                ingredientName: "garlic",
                preparationNote: "minced"
              },
              {
                sortOrder: 4,
                quantity: "1",
                unit: "can",
                ingredientName: "crushed tomatoes"
              },
              {
                sortOrder: 5,
                quantity: "1/2",
                unit: "cup",
                ingredientName: "heavy cream"
              },
              {
                sortOrder: 6,
                ingredientName: "fresh basil",
                warnings: ["No quantity extracted"]
              }
            ]
          },
          steps: {
            create: [
              { stepNumber: 1, instruction: "Boil the pasta in salted water until al dente." },
              { stepNumber: 2, instruction: "Saute the garlic in olive oil until fragrant." },
              { stepNumber: 3, instruction: "Add crushed tomatoes and simmer for 5 minutes." },
              { stepNumber: 4, instruction: "Stir in cream, then toss with pasta and basil." }
            ]
          }
        }
      }
    }
  });

  await prisma.importJob.create({
    data: {
      userId: demoUserId,
      sourceUrl: "https://www.instagram.com/reel/C_demo_failed/",
      sourcePlatform: "instagram",
      status: "failed",
      extractorProvider: "placeholder",
      warnings: ["Real extraction provider not configured"],
      errorMessage: "Placeholder extractor intentionally does not fetch Instagram content.",
      statusTimeline: [
        { status: "queued", label: "Import queued" },
        { status: "extracting", label: "Awaiting real provider integration" },
        { status: "failed", label: "Import failed" }
      ]
    }
  });

  console.log(`Seeded RecipeLens demo data. Primary import job: ${importJob.id}`);
}

main()
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
