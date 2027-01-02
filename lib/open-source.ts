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
  role?: string;
  prNumber: string;
  title: string;
  status: "Merged";
  category: string;
  description: string;
  technicalContributions: string[];
  maintainerFeedback?: string;
  technologies: string[];
  repositoryUrl: string;
  pullRequestUrl: string;
}

export const openSourceStats: OpenSourceStat[] = [
  { value: "9", label: "Merged Pull Requests" },
  { value: "8", label: "Open Source Repositories" },
  { value: "1", label: "Kubernetes SIGs Contribution" },
  { value: "Cloud, Infra & Backend", label: "Contributions" },
];

export const openSourceContributions: OpenSourceContribution[] = [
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
  {
    id: "pyinfra-2300",
    project: "pyinfra",
    repositoryName: "pyinfra-dev/pyinfra",
    organization: "pyinfra-dev",
    organizationLabel: "Organization",
    prNumber: "#2300",
    title: "fix(facts.deb): fix DebPackage detection for removed Debian packages",
    status: "Merged",
    category: "Infrastructure Automation / Linux",
    description:
      "Fixed DebPackage incorrectly reporting removed Debian packages as installed by inspecting the Status field in dpkg -s output while preserving .deb archive inspection via dpkg -I.",
    technicalContributions: [
      "Updated DebPackage.process() to inspect the Status field in dpkg -s output.",
      "Ensured removed-but-configured and purged packages are accurately detected.",
      "Preserved Debian .deb archive inspection using dpkg -I.",
      "Added regression tests for installed, removed-but-configured, and purged package states (10 DebPackage, 2 DebPackages, and 569 facts tests passing; Ruff and lint checks passed).",
      "Merged into pyinfra-dev/pyinfra (commit f4467ae).",
    ],
    technologies: [
      "Python",
      "pytest",
      "Regex",
      "Linux Package Management",
      "Git",
    ],
    repositoryUrl: "https://github.com/pyinfra-dev/pyinfra",
    pullRequestUrl: "https://github.com/pyinfra-dev/pyinfra/pull/2300",
  },
  {
    id: "enterprise-rag-engine-22",
    project: "Enterprise RAG Engine",
    repositoryName: "CyberAli-eng/enterprise-rag-engine",
    organization: "CyberAli-eng",
    organizationLabel: "Maintainer",
    role: "Open Source Contributor",
    prNumber: "#22",
    title: "Pinecone Index Dimension Validation",
    status: "Merged",
    category: "AI / RAG & Vector Databases",
    description:
      "Implemented validation for mismatched Pinecone index and embedding dimensions, improved error handling, preserved existing index data, and maintained caching behaviour.",
    technicalContributions: [
      "Added descriptive validation errors.",
      "Added 9 passing tests.",
      "Resolved issue #19.",
      "Successfully merged PR #22.",
    ],
    maintainerFeedback:
      "Merged, thank you! Clear error, good tests, and two days early.",
    technologies: [
      "Python",
      "Pinecone",
      "RAG",
      "Vector Databases",
      "Testing",
    ],
    repositoryUrl: "https://github.com/CyberAli-eng/enterprise-rag-engine",
    pullRequestUrl:
      "https://github.com/CyberAli-eng/enterprise-rag-engine/pull/22",
  },
  {
    id: "http-release-gate-201",
    project: "HTTP Release Gate",
    repositoryName: "ppsudipta/HTTP-Release-Gate",
    organization: "ppsudipta",
    organizationLabel: "Maintainer",
    prNumber: "#201",
    title: "feat: support custom HTTP headers from environment variables",
    status: "Merged",
    category: "CLI / HTTP Security & Testing",
    description:
      "Added repeatable --header-env NAME=VARIABLE CLI support for work requests with strict HTTP header validation, reserved header blocking, secret-safe logging, and probe/redirect isolation.",
    technicalContributions: [
      "Implemented repeatable --header-env NAME=VARIABLE CLI support for work requests.",
      "Added HTTP header name and value validation and prevented case-insensitive duplicate headers.",
      "Blocked reserved authentication, routing, and framing headers.",
      "Prevented sensitive header values from appearing in logs and error reports, and excluded custom headers from readiness probes and redirects.",
      "Added documentation and automated tests (12 request tests and 4 new header tests passing; 421 total suite tests, regression, and healthy lab scenarios verified).",
      "Merged into ppsudipta/HTTP-Release-Gate (Closes #28; +192 / -5).",
    ],
    technologies: ["Python", "HTTP", "CLI", "Security", "Testing"],
    repositoryUrl: "https://github.com/ppsudipta/HTTP-Release-Gate",
    pullRequestUrl: "https://github.com/ppsudipta/HTTP-Release-Gate/pull/201",
  },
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
    id: "bondfoundry-303",
    project: "BondFoundry",
    repositoryName: "esploro-group/bondfoundry",
    organization: "esploro-group",
    organizationLabel: "Organization",
    prNumber: "#303",
    title: "fix: validate scenario shift types and custom shifts",
    status: "Merged",
    category: "Backend / API Validation",
    description:
      "Implemented strict Pydantic Literal validation for scenario shift types, required non-empty custom_shifts for custom scenarios, and ensured invalid requests return HTTP 422 instead of HTTP 500 across pricing and reports endpoints.",
    technicalContributions: [
      "Implemented strict Pydantic Literal validation for supported scenario shift types.",
      "Added validation requiring non-empty custom_shifts for custom scenarios.",
      "Fixed invalid request handling in both pricing and reports scenario endpoints (HTTP 422 instead of HTTP 500).",
      "Added API tests covering invalid shift types and missing, null, and empty custom shifts (22 API tests passing).",
      "Merged into esploro-group/bondfoundry (commit 0dd9783).",
    ],
    technologies: ["Python", "Pydantic", "FastAPI", "pytest"],
    repositoryUrl: "https://github.com/esploro-group/bondfoundry",
    pullRequestUrl: "https://github.com/esploro-group/bondfoundry/pull/303",
  },
  {
    id: "enforra-124",
    project: "Enforra",
    repositoryName: "enforra/enforra",
    organization: "enforra",
    organizationLabel: "Organization",
    prNumber: "#124",
    title: "ci: run build and python-sdk checks on Windows",
    status: "Merged",
    category: "CI/CD / Cross-Platform DevOps",
    description:
      "Added Windows CI coverage for the Enforra build and Python SDK, updating GitHub Actions to run relevant checks on both Ubuntu and Windows while preserving existing Linux Node.js and Python version coverage.",
    technicalContributions: [
      "Added Windows CI coverage for the Enforra build and Python SDK.",
      "Updated GitHub Actions to run relevant checks on both Ubuntu and Windows.",
      "Preserved existing Linux Node.js and Python version coverage.",
      "Improved Windows compatibility of Python SDK CI commands.",
      "Added Git line-ending configuration using .gitattributes.",
      "Merged into enforra/enforra on January 1, 2027 (commit 98dec87).",
    ],
    technologies: ["GitHub Actions", "CI/CD", "Python", "Windows", "Git"],
    repositoryUrl: "https://github.com/enforra/enforra",
    pullRequestUrl: "https://github.com/enforra/enforra/pull/124",
  },
  {
    id: "enforra-158",
    project: "Enforra",
    repositoryName: "enforra/enforra",
    organization: "enforra",
    organizationLabel: "Organization",
    prNumber: "#158",
    title: "docs: add Windows PowerShell activation instructions",
    status: "Merged",
    category: "Documentation / Developer Experience",
    description:
      "Added Windows PowerShell virtual environment creation and activation instructions across six Python integration and template READMEs, documenting the session-scoped execution policy workaround and validating on a real Windows environment.",
    technicalContributions: [
      "Added Windows PowerShell virtual environment creation and activation instructions across six Python integration and template READMEs.",
      "Documented the session-scoped PowerShell execution policy workaround.",
      "Validated the setup and activation instructions on a real Windows environment.",
      "Merged into enforra/enforra on January 1, 2027 (Resolves #123).",
    ],
    technologies: ["PowerShell", "Python", "Windows", "Documentation"],
    repositoryUrl: "https://github.com/enforra/enforra",
    pullRequestUrl: "https://github.com/enforra/enforra/pull/158",
  },
  {
    id: "foundry-3040",
    project: "Foundry",
    repositoryName: "original-solutions/foundry",
    organization: "original-solutions",
    organizationLabel: "Organization",
    prNumber: "#3040",
    title: "fix(ci): keep only newest pending main check",
    status: "Merged",
    category: "CI/CD / GitHub Actions",
    description:
      "Fixed main-branch CI check-run accumulation by ensuring only the newest pending commit gets tested. Added regression tests and supporting documentation.",
    technicalContributions: [
      "Prevented cancellation of already-running CI workflows on main while keeping only the newest pending main-branch commit in the CI queue.",
      "Preserved independent CI runs for release commits and kept pull-request cancellation scoped to individual PRs.",
      "Improved path-based test suite selection by traversing up to 20 first-parent commits to identify the latest fully successful commit, accounting for untested commit paths.",
      "Added regression tests for CI scheduling, Git history traversal, merge queue candidates, and edge cases (including fake GitHub CLI, YAML, and Bash syntax checks).",
      "Updated CI specifications and added Architecture Decision Record ADR 0219.",
      "Merged into original-solutions/foundry on January 2, 2027 (commit 807f209; 11 GitHub Actions checks passed).",
    ],
    maintainerFeedback:
      "Maintainer-confirmed fix; scheduled for the next release.",
    technologies: [
      "GitHub Actions",
      "CI/CD",
      "Bash",
      "Rust",
      "Git",
      "Automated Testing",
    ],
    repositoryUrl: "https://github.com/original-solutions/foundry",
    pullRequestUrl: "https://github.com/original-solutions/foundry/pull/3040",
  },
];
