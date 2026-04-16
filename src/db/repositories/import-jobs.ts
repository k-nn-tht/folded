import { prisma } from "@/db/prisma";
import { mapImportJob } from "@/db/mappers";
import { importStatusSchema } from "@/schemas/recipe";

const importJobWithRecipe = {
  recipe: {
    select: {
      id: true
    }
  }
} as const;

type ImportStatus = typeof importStatusSchema._type;

export async function createImportJobRecord(input: {
  userId: string;
  sourceUrl: string;
  extractorProvider: string;
}) {
  const job = await prisma.importJob.create({
    data: {
      userId: input.userId,
      sourceUrl: input.sourceUrl,
      sourcePlatform: "instagram",
      extractorProvider: input.extractorProvider,
      statusTimeline: [{ status: "queued", label: "Import queued", at: new Date().toISOString() }]
    },
    include: importJobWithRecipe
  });

  return mapImportJob({ ...job, recipeId: job.recipe?.id ?? null });
}

export async function updateImportJobStatus(
  jobId: string,
  status: ImportStatus,
  eventLabel: string,
  data?: {
    extractedText?: string;
    extractionConfidence?: number;
    warnings?: string[];
    errorMessage?: string | null;
  }
) {
  const existing = await prisma.importJob.findUniqueOrThrow({
    where: { id: jobId }
  });

  const currentTimeline = Array.isArray(existing.statusTimeline) ? existing.statusTimeline : [];

  const updated = await prisma.importJob.update({
    where: { id: jobId },
    data: {
      status,
      extractedText: data?.extractedText ?? existing.extractedText,
      extractionConfidence: data?.extractionConfidence ?? existing.extractionConfidence,
      warnings: data?.warnings ?? existing.warnings,
      errorMessage: data?.errorMessage ?? existing.errorMessage,
      statusTimeline: [
        ...currentTimeline,
        { status, label: eventLabel, at: new Date().toISOString() }
      ]
    },
    include: importJobWithRecipe
  });

  return mapImportJob({ ...updated, recipeId: updated.recipe?.id ?? null });
}

export async function getImportJobsByUser(userId: string) {
  const jobs = await prisma.importJob.findMany({
    where: { userId },
    include: importJobWithRecipe,
    orderBy: { createdAt: "desc" },
    take: 10
  });

  return jobs.map((job) => mapImportJob({ ...job, recipeId: job.recipe?.id ?? null }));
}

export async function getImportJobById(jobId: string, userId: string) {
  const job = await prisma.importJob.findFirstOrThrow({
    where: { id: jobId, userId },
    include: importJobWithRecipe
  });

  return mapImportJob({
    ...job,
    recipeId: job.recipe?.id ?? null
  });
}
