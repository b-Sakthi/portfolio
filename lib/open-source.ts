export interface OpenSourceStat {
  label: string;
  value: string;
}

export interface OpenSourceContribution {
  id: string;
  project: string;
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
    id: "capi-ipam-432",
    project: "Kubernetes Cluster API IPAM Provider In-Cluster",
    organization: "Kubernetes SIGs",
    organizationLabel: "Organization",
    prNumber: "#432",
    title: "Fix: Declare Metrics Port on Manager Container",
    status: "Merged",
    category: "Kubernetes / Cloud Infrastructure",
    description:
      "Resolved a Kubernetes metrics service configuration issue by declaring the HTTPS metrics port (8443) on the manager container while preserving the existing webhook port (9443).",
    technicalContributions: [
      "Fixed Kubernetes container port configuration.",
      "Corrected metrics service named-port targeting.",
      "Validated rendered manifests using Kustomize.",
      "Successfully executed Go unit tests.",
      "Received maintainer approval and merged into the upstream repository.",
    ],
    technologies: ["Kubernetes", "Go", "Kustomize", "YAML", "DevOps"],
    repositoryUrl:
      "https://github.com/kubernetes-sigs/cluster-api-ipam-provider-in-cluster",
    pullRequestUrl:
      "https://github.com/kubernetes-sigs/cluster-api-ipam-provider-in-cluster/pull/432",
  },
  {
    id: "gitea-mq-165",
    project: "Gitea MQ",
    organization: "Mic92",
    organizationLabel: "Maintainer",
    prNumber: "#165",
    title: "Gitea: Keep Git GC and Maintenance in the Foreground",
    status: "Merged",
    category: "Backend / DevOps",
    description:
      "Fixed a Git garbage collection and maintenance process issue affecting containerized environments by preventing background detachment and keeping maintenance operations within the repository lock.",
    technicalContributions: [
      "Addressed zombie process accumulation in containerized environments.",
      "Prevented Git garbage collection and maintenance from detaching.",
      "Improved repository maintenance process management.",
      "Added Git configuration parameters for automatic detachment prevention.",
      "Successfully passed all 11 pull request checks.",
      "Merged into the upstream repository.",
    ],
    technologies: [
      "Git",
      "Gitea",
      "Containerization",
      "Backend Engineering",
      "DevOps",
    ],
    repositoryUrl: "https://github.com/Mic92/gitea-mq",
    pullRequestUrl: "https://github.com/Mic92/gitea-mq/pull/165",
  },
];
