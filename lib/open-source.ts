export interface OpenSourceStat {
  label: string;
  value: string;
}

export interface OpenSourceContribution {
  id: string;
  project: string;
  repositoryName: string;
  organization: string;
  organizationLabel: "Organization" | "Maintainer";
  prNumber: string;
  title: string;
  status: "Merged";
  category: string;
  description: string;
  technicalContributions: string[];
  technologies: string[];
  repositoryUrl: string;
  pullRequestUrl: string;
}

export const openSourceStats: OpenSourceStat[] = [
  { value: "2", label: "Merged Pull Requests" },
  { value: "2", label: "Open Source Repositories" },
  { value: "1", label: "Kubernetes SIGs Contribution" },
  { value: "Cloud & DevOps", label: "Contributions" },
];

export const openSourceContributions: OpenSourceContribution[] = [
  {
    id: "gitea-mq-165",
    project: "Gitea MQ",
    repositoryName: "Mic92/gitea-mq",
    organization: "Mic92",
    organizationLabel: "Maintainer",
    prNumber: "#165",
    title: "gitea: keep git gc and maintenance in the foreground",
    status: "Merged",
    category: "Backend / Containerization",
    description:
      "Prevented automatic git gc and maintenance processes from detaching into background zombie processes when gitea-mq runs as PID 1 in a container, keeping housekeeping within the per-repo lock.",
    technicalContributions: [
      "Passed gc.autoDetach=false and maintenance.autoDetach=false to every git command executed by the cache.",
      "Prevented detached git housekeeping processes from reparenting to PID 1 as zombies in containerized environments.",
      "Ensured git gc and maintenance remain bounded by the per-repo lock (Closes #162).",
      "Merged into Mic92/gitea-mq on December 22, 2026.",
    ],
    technologies: ["Git", "Gitea", "Containers", "Process Management"],
    repositoryUrl: "https://github.com/Mic92/gitea-mq",
    pullRequestUrl: "https://github.com/Mic92/gitea-mq/pull/165",
  },
  {
    id: "capi-ipam-432",
    project: "Kubernetes Cluster API IPAM Provider",
    repositoryName: "kubernetes-sigs/cluster-api-ipam-provider-in-cluster",
    organization: "Kubernetes SIGs",
    organizationLabel: "Organization",
    prNumber: "#432",
    title: "fix: declare metrics port on manager container",
    status: "Merged",
    category: "Kubernetes / Cloud Infrastructure",
    description:
      "Declared the HTTPS metrics port (8443) named https on the manager container so the metrics Service targets it properly, while preserving the existing 9443/webhook-server port.",
    technicalContributions: [
      "Added the 8443/https port declaration to the manager container while preserving 9443/webhook-server.",
      "Aligned the manager container named port with the metrics Service target.",
      "Verified rendered manifests using kubectl kustomize config/default.",
      "Confirmed both container ports, metrics Service targeting, and passing Go tests (go test ./...).",
      "Merged into kubernetes-sigs/cluster-api-ipam-provider-in-cluster on December 7, 2026 (Closes #431).",
    ],
    technologies: ["Kubernetes", "Go", "Kustomize", "YAML"],
    repositoryUrl:
      "https://github.com/kubernetes-sigs/cluster-api-ipam-provider-in-cluster",
    pullRequestUrl:
      "https://github.com/kubernetes-sigs/cluster-api-ipam-provider-in-cluster/pull/432",
  },
];
