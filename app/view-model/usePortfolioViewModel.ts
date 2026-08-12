"use client";

import { useEffect, useMemo, useState } from "react";
import {
  portfolioData,
  type PortfolioData,
  type ProjectCategory,
} from "../model/portfolio";

export type ProjectFilter = "all" | ProjectCategory;

export function usePortfolioViewModel() {
  const [data, setData] = useState<PortfolioData>(portfolioData);
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [activeProjectId, setActiveProjectId] = useState(portfolioData.projects[0].id);
  const [syncState, setSyncState] = useState<"loading" | "ready" | "offline">("loading");

  useEffect(() => {
    const controller = new AbortController();

    async function syncPortfolio() {
      try {
        const response = await fetch("/api/portfolio", {
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });

        if (!response.ok) throw new Error("Portfolio sync failed");

        const nextData = (await response.json()) as PortfolioData;
        setData(nextData);
        setSyncState("ready");
      } catch (error) {
        if ((error as Error).name !== "AbortError") setSyncState("offline");
      }
    }

    syncPortfolio();
    return () => controller.abort();
  }, []);

  const filteredProjects = useMemo(
    () =>
      filter === "all"
        ? data.projects
        : data.projects.filter((project) => project.category === filter),
    [data.projects, filter],
  );

  const activeProject =
    data.projects.find((project) => project.id === activeProjectId) ?? data.projects[0];

  return {
    data,
    filter,
    setFilter,
    filteredProjects,
    activeProject,
    setActiveProjectId,
    syncState,
  };
}
