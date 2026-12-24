export interface BenchmarkOrg {
    name: string;
    url: string;
}

export interface Benchmark {
    name: string;
    subtitle?: string;
    date: string;
    description: string;
    url: string;
    paperUrl?: string;
    orgs?: BenchmarkOrg[];
}

export const BENCHMARKS: Benchmark[] = [
    {
        name: "C2A Bench",
        date: "Nov 2026",
        description:
            "Can an AI agent learn and adapt to changing business context to resolve customer issues?",
        url: "https://c2abench.com/",
        paperUrl: "https://arxiv.org/pdf/2611.40555",
        orgs: [
            { name: "New Measure", url: "https://newmeasure.ai/" },
            { name: "Observe.AI", url: "https://www.observe.ai/" },
        ],
    },
    {
        name: "How do LLMs behave under time pressure?",
        date: "Dec 2026",
        description:
            "Does telling a coding model it has 15 seconds or 2 hours change how it works? Seven models, 15 tasks, 315 runs.",
        url: "https://newmeasure.ai/research/time-pressure",
        orgs: [{ name: "New Measure", url: "https://newmeasure.ai/" }],
    },
];
