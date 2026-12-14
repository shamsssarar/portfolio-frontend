import { codeToHtml } from "shiki";
import type { ProjectArchitectureSpec } from "@/lib/architecture-data";
import { ChallengeSimulatorClient } from "./ChallengeSimulatorClient";

export async function ChallengeSimulator({
  spec,
}: {
  spec: ProjectArchitectureSpec;
}) {
  const [naiveHtml, engineeredHtml] = await Promise.all([
    codeToHtml(spec.challenge.naive.code, {
      lang: "typescript",
      theme: "github-dark-default",
    }),
    codeToHtml(spec.challenge.engineered.code, {
      lang: "typescript",
      theme: "github-dark-default",
    }),
  ]);

  return (
    <ChallengeSimulatorClient
      title={spec.challenge.title}
      context={spec.challenge.context}
      naive={spec.challenge.naive}
      engineered={spec.challenge.engineered}
      naiveHtml={naiveHtml}
      engineeredHtml={engineeredHtml}
    />
  );
}
