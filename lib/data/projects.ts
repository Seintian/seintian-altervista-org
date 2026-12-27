import { ProjectType } from "@/types/portfolio";

export const projects: ProjectType[] = [
    {
        id: "proj-yatal",
        slug: "yatal",
        titleKey: "projects.proj-yatal.title",
        descriptionKey: "projects.proj-yatal.description",
        url: "",
        repo: "", // Private repository
        technologies: ["Rust", "Linux Systems", "io_uring", "Tokio", "jemalloc", "InfluxDB"],
        category: "featured",
        origin: "university",
        collaboration: "solo",
        isPrivateRepo: true,
        themeColor: "indigo",
        roleKey: "projects.proj-yatal.role",
        durationKey: "projects.proj-yatal.duration",
        screenshots: [
            {
                src: "/images/projects/yatal/cli-telemetry.webp",
                width: 1200,
                height: 283,
                altKey: "projects.proj-yatal.screenshots.telemetry.alt",
                captionKey: "projects.proj-yatal.screenshots.telemetry.caption",
                kind: "cli"
            },
            {
                src: "/images/projects/yatal/cli-logs.webp",
                width: 1200,
                height: 541,
                altKey: "projects.proj-yatal.screenshots.logs.alt",
                captionKey: "projects.proj-yatal.screenshots.logs.caption",
                kind: "cli"
            }
        ]
    },
    {
        id: "proj-librbipc",
        slug: "librbipc",
        titleKey: "projects.proj-librbipc.title",
        descriptionKey: "projects.proj-librbipc.description",
        url: "",
        repo: "https://github.com/Seintian/librbipc",
        technologies: ["C23", "Linux Systems", "Shared Memory", "Lock-Free", "Futex", "AVX2 / SIMD"],
        category: "featured",
        origin: "personal",
        collaboration: "solo",
        themeColor: "cyan",
        roleKey: "projects.proj-librbipc.role",
        durationKey: "projects.proj-librbipc.duration",
        screenshots: [
            {
                src: "/images/projects/librbipc/cli-bench.webp",
                width: 1200,
                height: 519,
                altKey: "projects.proj-librbipc.screenshots.bench.alt",
                captionKey: "projects.proj-librbipc.screenshots.bench.caption",
                kind: "cli"
            }
        ],
        customLinks: [
            {
                labelKey: "projects.proj-librbipc.links.readme",
                url: "https://github.com/Seintian/librbipc/blob/main/ARCHITECTURE.md",
                icon: "document"
            },
            {
                labelKey: "projects.proj-librbipc.links.benchmarks",
                url: "https://github.com/Seintian/librbipc/blob/main/BENCHMARKS.md",
                icon: "external"
            },
            {
                labelKey: "projects.proj-librbipc.links.profiling",
                url: "https://github.com/Seintian/librbipc/blob/main/PROFILING_ANALYSIS.md",
                icon: "document"
            }
        ]
    },
    {
        id: "proj-anchuan",
        slug: "anchuan-sccii-linux",
        titleKey: "projects.proj-anchuan.title",
        descriptionKey: "projects.proj-anchuan.description",
        url: "",
        repo: "https://github.com/Seintian/anchuan-sccii-linux",
        technologies: ["Python", "Linux Systems", "SCSI / SG_IO", "Reverse Engineering", "Cryptography", "USB"],
        category: "featured",
        origin: "personal",
        collaboration: "solo",
        themeColor: "slate",
        roleKey: "projects.proj-anchuan.role",
        durationKey: "projects.proj-anchuan.duration",
        screenshots: [
            {
                src: "/images/projects/anchuan-sccii-linux/cli-tests.webp",
                width: 1200,
                height: 713,
                altKey: "projects.proj-anchuan.screenshots.tests.alt",
                captionKey: "projects.proj-anchuan.screenshots.tests.caption",
                kind: "cli"
            }
        ],
        customLinks: [
            {
                labelKey: "projects.proj-anchuan.links.protocol",
                url: "https://github.com/Seintian/anchuan-sccii-linux/blob/main/docs/PROTOCOL_SPEC.md",
                icon: "document"
            },
            {
                labelKey: "projects.proj-anchuan.links.architecture",
                url: "https://github.com/Seintian/anchuan-sccii-linux/blob/main/docs/ARCHITECTURE.md",
                icon: "document"
            },
            {
                labelKey: "projects.proj-anchuan.links.matrix",
                url: "https://github.com/Seintian/anchuan-sccii-linux/blob/main/docs/FEATURE_MATRIX.md",
                icon: "external"
            }
        ]
    },
    {
        id: "proj-privvault",
        slug: "privvault",
        titleKey: "projects.proj-privvault.title",
        descriptionKey: "projects.proj-privvault.description",
        url: "",
        repo: "https://github.com/Seintian/privvault",
        technologies: ["Python", "Cryptography", "AES-256-GCM", "Argon2id", "CLI"],
        category: "featured",
        origin: "personal",
        collaboration: "solo",
        themeColor: "blue",
        roleKey: "projects.proj-privvault.role",
        durationKey: "projects.proj-privvault.duration",
        screenshots: [
            {
                src: "/images/projects/privvault/cli-tests.webp",
                width: 1200,
                height: 756,
                altKey: "projects.proj-privvault.screenshots.tests.alt",
                captionKey: "projects.proj-privvault.screenshots.tests.caption",
                kind: "cli"
            }
        ],
        customLinks: [
            {
                labelKey: "projects.proj-privvault.links.security",
                url: "https://github.com/Seintian/privvault/blob/main/SECURITY.md",
                icon: "document"
            }
        ]
    },
    {
        id: "proj-4",
        slug: "libnumakit",
        titleKey: "projects.proj-4.title",
        descriptionKey: "projects.proj-4.description",
        url: "",
        repo: "https://github.com/Seintian/libnumakit",
        technologies: ["C", "CMake", "NUMA", "IPC"],
        category: "featured",
        origin: "personal",
        collaboration: "solo",
        themeColor: "red",
        roleKey: "projects.proj-4.role",
        durationKey: "projects.proj-4.duration",
        screenshots: [
            {
                src: "/images/projects/libnumakit/cli-topology.webp",
                width: 1200,
                height: 605,
                altKey: "projects.proj-4.screenshots.topology.alt",
                captionKey: "projects.proj-4.screenshots.topology.caption",
                kind: "cli"
            },
            {
                src: "/images/projects/libnumakit/cli-integration.webp",
                width: 1200,
                height: 820,
                altKey: "projects.proj-4.screenshots.integration.alt",
                captionKey: "projects.proj-4.screenshots.integration.caption",
                kind: "cli"
            }
        ],
        customLinks: [
            {
                labelKey: "projects.proj-4.links.testing",
                url: "https://github.com/Seintian/libnumakit/blob/master/docs/TESTING.md",
                icon: "document"
            }
        ]
    },
    {
        id: "proj-5",
        slug: "unito-formal-languages-and-compilers-25-26",
        titleKey: "projects.proj-5.title",
        descriptionKey: "projects.proj-5.description",
        url: "",
        repo: "https://github.com/Seintian/unito-formal-languages-and-compilers-25-26",
        technologies: ["Java", "Compilers", "JVM", "Parsers"],
        category: "featured",
        origin: "university",
        collaboration: "group",
        themeColor: "purple",
        roleKey: "projects.proj-5.role",
        durationKey: "projects.proj-5.duration",
        screenshots: [
            {
                src: "/images/projects/unito-formal-languages-and-compilers-25-26/cli-parser.webp",
                width: 1200,
                height: 648,
                altKey: "projects.proj-5.screenshots.parser.alt",
                captionKey: "projects.proj-5.screenshots.parser.caption",
                kind: "cli"
            },
            {
                src: "/images/projects/unito-formal-languages-and-compilers-25-26/cli-translator.webp",
                width: 1200,
                height: 950,
                altKey: "projects.proj-5.screenshots.translator.alt",
                captionKey: "projects.proj-5.screenshots.translator.caption",
                kind: "cli"
            }
        ],
        customLinks: [
            {
                labelKey: "projects.proj-5.links.grammar",
                url: "https://github.com/Seintian/unito-formal-languages-and-compilers-25-26/blob/master/GRAMMAR.md",
                icon: "document"
            },
            {
                labelKey: "projects.proj-5.links.study",
                url: "https://github.com/Seintian/unito-formal-languages-and-compilers-25-26/blob/master/STUDY_BRIEF.md",
                icon: "document"
            }
        ]
    },
    {
        id: "proj-6",
        slug: "unito-operating-systems-24-25",
        titleKey: "projects.proj-6.title",
        descriptionKey: "projects.proj-6.description",
        url: "",
        repo: "https://github.com/Seintian/unito-operating-systems-24-25",
        technologies: ["C", "POSIX", "IPC", "Multithreading", "Makefile"],
        category: "featured",
        origin: "university",
        collaboration: "group",
        themeColor: "indigo",
        roleKey: "projects.proj-6.role",
        durationKey: "projects.proj-6.duration",
        screenshots: [
            {
                src: "/images/projects/unito-operating-systems-24-25/sim-log.webp",
                width: 1200,
                height: 648,
                altKey: "projects.proj-6.screenshots.log.alt",
                captionKey: "projects.proj-6.screenshots.log.caption",
                kind: "cli"
            },
            {
                src: "/images/projects/unito-operating-systems-24-25/workers-stats.webp",
                width: 1200,
                height: 433,
                altKey: "projects.proj-6.screenshots.stats.alt",
                captionKey: "projects.proj-6.screenshots.stats.caption",
                kind: "cli"
            }
        ],
        customLinks: [
            {
                labelKey: "projects.proj-6.links.design",
                url: "https://github.com/Seintian/unito-operating-systems-24-25/blob/main/app/docs/design_report.md",
                icon: "document"
            }
        ]
    },
    {
        id: "proj-3",
        slug: "WinHUD",
        titleKey: "projects.proj-3.title",
        descriptionKey: "projects.proj-3.description",
        url: "",
        repo: "https://github.com/Seintian/WinHUD",
        technologies: ["C#", ".NET 10", "WPF"],
        category: "featured",
        origin: "personal",
        collaboration: "solo",
        themeColor: "slate",
        roleKey: "projects.proj-3.role",
        durationKey: "projects.proj-3.duration",
        screenshots: [
            {
                src: "/images/projects/WinHUD/overlay-dark.webp",
                width: 460,
                height: 204,
                altKey: "projects.proj-3.screenshots.dark.alt",
                captionKey: "projects.proj-3.screenshots.dark.caption"
            },
            {
                src: "/images/projects/WinHUD/overlay-light.webp",
                width: 460,
                height: 204,
                altKey: "projects.proj-3.screenshots.light.alt",
                captionKey: "projects.proj-3.screenshots.light.caption"
            }
        ]
    },
    {
        id: "proj-blockchain",
        slug: "unito-blockchain-25-26",
        titleKey: "projects.proj-blockchain.title",
        descriptionKey: "projects.proj-blockchain.description",
        url: "",
        repo: "https://github.com/Seintian/unito-blockchain-25-26",
        technologies: ["Python", "Solidity", "Bitcoin Script", "Ethereum", "Hardhat", "React"],
        category: "core-cs",
        origin: "university",
        collaboration: "solo",
        themeColor: "amber",
        roleKey: "projects.proj-blockchain.role",
        durationKey: "projects.proj-blockchain.duration",
        subprojects: [
            {
                id: "payment-communities",
                titleKey: "projects.proj-blockchain.subprojects.payment-communities.title",
                descriptionKey: "projects.proj-blockchain.subprojects.payment-communities.description",
                repo: "https://github.com/Seintian/unito-blockchain-25-26-payment-communities",
                durationKey: "projects.proj-blockchain.subprojects.payment-communities.duration",
                collaboration: "solo",
                technologies: ["Python", "Bitcoin Script", "SegWit v0", "Pydantic", "Typer", "Docker"],
                screenshots: [
                    {
                        src: "/images/projects/unito-blockchain-25-26/payment-communities-cli.webp",
                        width: 1200,
                        height: 993,
                        altKey: "projects.proj-blockchain.subprojects.payment-communities.screenshots.cli.alt",
                        captionKey: "projects.proj-blockchain.subprojects.payment-communities.screenshots.cli.caption",
                        kind: "cli"
                    }
                ],
                customLinks: [
                    {
                        labelKey: "projects.proj-blockchain.subprojects.payment-communities.docs_link",
                        url: "https://github.com/Seintian/unito-blockchain-25-26-payment-communities/tree/master/docs",
                        icon: "document"
                    }
                ]
            },
            {
                id: "crowdfunding-protocol",
                titleKey: "projects.proj-blockchain.subprojects.crowdfunding-protocol.title",
                descriptionKey: "projects.proj-blockchain.subprojects.crowdfunding-protocol.description",
                repo: "https://github.com/Seintian/unito-blockchain-25-26-crowdfunding-protocol",
                url: "https://crowdfunding-frontend-theta.vercel.app",
                durationKey: "projects.proj-blockchain.subprojects.crowdfunding-protocol.duration",
                collaboration: "solo",
                technologies: ["Solidity", "OpenZeppelin", "Hardhat", "TypeScript", "Ethers.js", "React"],
                screenshots: [
                    {
                        src: "/images/projects/unito-blockchain-25-26/crowdfunding-web.webp",
                        width: 1280,
                        height: 820,
                        altKey: "projects.proj-blockchain.subprojects.crowdfunding-protocol.screenshots.web.alt",
                        captionKey: "projects.proj-blockchain.subprojects.crowdfunding-protocol.screenshots.web.caption",
                        kind: "web"
                    }
                ],
                customLinks: [
                    {
                        labelKey: "projects.proj-blockchain.subprojects.crowdfunding-protocol.adr_link",
                        url: "https://github.com/Seintian/unito-blockchain-25-26-crowdfunding-protocol/tree/master/docs/decisions",
                        icon: "document"
                    }
                ]
            }
        ]
    },
    {
        id: "proj-qday",
        slug: "qday-aevum",
        titleKey: "projects.proj-qday.title",
        descriptionKey: "projects.proj-qday.description",
        url: "",
        repo: "https://github.com/Seintian/qday-aevum",
        technologies: ["Rust", "Solidity", "Foundry", "Axum", "Linux Systems", "Web3"],
        category: "core-cs",
        origin: "personal",
        collaboration: "solo",
        themeColor: "emerald",
        roleKey: "projects.proj-qday.role",
        durationKey: "projects.proj-qday.duration",
        screenshots: [
            {
                src: "/images/projects/qday-aevum/cop-spoof-detection.webp",
                width: 1280,
                height: 825,
                altKey: "projects.proj-qday.screenshots.web.alt",
                captionKey: "projects.proj-qday.screenshots.web.caption",
                kind: "web"
            },
            {
                src: "/images/projects/qday-aevum/cli-hw.webp",
                width: 1200,
                height: 584,
                altKey: "projects.proj-qday.screenshots.cli.alt",
                captionKey: "projects.proj-qday.screenshots.cli.caption",
                kind: "cli"
            }
        ],
        customLinks: [
            {
                labelKey: "projects.proj-qday.links.architecture",
                url: "https://github.com/Seintian/qday-aevum/blob/main/docs/ARCHITECTURE.md",
                icon: "document"
            },
            {
                labelKey: "projects.proj-qday.links.context",
                url: "https://github.com/Seintian/qday-aevum/blob/main/docs/HACKATHON_CONTEXT.md",
                icon: "document"
            }
        ]
    },
    {
        id: "proj-7",
        slug: "unito-algorithms-and-data-structures-24-25",
        titleKey: "projects.proj-7.title",
        descriptionKey: "projects.proj-7.description",
        url: "",
        repo: "https://github.com/Seintian/unito-algorithms-and-data-structures-24-25",
        technologies: ["C", "TDD", "Algorithms", "Data Structs"],
        category: "core-cs",
        origin: "university",
        collaboration: "group",
        themeColor: "cyan",
        roleKey: "projects.proj-7.role",
        durationKey: "projects.proj-7.duration",
        screenshots: [
            {
                src: "/images/projects/unito-algorithms-and-data-structures-24-25/cli-tests.webp",
                width: 1200,
                height: 713,
                altKey: "projects.proj-7.screenshots.tests.alt",
                captionKey: "projects.proj-7.screenshots.tests.caption",
                kind: "cli"
            }
        ]
    },
    {
        id: "proj-1",
        slug: "unito-web-technologies-25-26",
        titleKey: "projects.proj-1.title",
        descriptionKey: "projects.proj-1.description",
        url: "",
        repo: "https://github.com/Seintian/unito-web-technologies-25-26",
        technologies: ["Java", "Spring Boot", "React", "Docker", "PostgreSQL"],
        category: "core-cs",
        origin: "university",
        collaboration: "solo",
        themeColor: "emerald",
        roleKey: "projects.proj-1.role",
        durationKey: "projects.proj-1.duration",
        screenshots: [
            {
                src: "/images/projects/unito-web-technologies-25-26/greenhabits-perf.webp",
                width: 515,
                height: 228,
                altKey: "projects.proj-1.screenshots.perf.alt",
                captionKey: "projects.proj-1.screenshots.perf.caption",
                kind: "plot"
            },
            {
                src: "/images/projects/unito-web-technologies-25-26/greenhabits-ui-overview.webp",
                width: 1280,
                height: 487,
                altKey: "projects.proj-1.screenshots.components.alt",
                captionKey: "projects.proj-1.screenshots.components.caption",
                kind: "plot"
            }
        ],
        customLinks: [
            {
                labelKey: "projects.proj-1.docs",
                url: "https://github.com/Seintian/unito-web-technologies-25-26/blob/master/README.md",
                icon: "document"
            },
            {
                labelKey: "projects.proj-1.links.report",
                url: "https://github.com/Seintian/unito-web-technologies-25-26/blob/master/docs/report_en.md",
                icon: "document"
            }
        ]
    },
    {
        id: "proj-2",
        slug: "unito-human-computer-interaction-25-26",
        titleKey: "projects.proj-2.title",
        descriptionKey: "projects.proj-2.description",
        url: "https://seintian.github.io/unito-human-computer-interaction-25-26",
        repo: "https://github.com/Seintian/unito-human-computer-interaction-25-26",
        technologies: ["React", "TypeScript", "Vite", "Bootstrap", "UX/UI Design"],
        category: "core-cs",
        origin: "university",
        collaboration: "group",
        themeColor: "blue",
        roleKey: "projects.proj-2.role",
        durationKey: "projects.proj-2.duration",
        screenshots: [
            {
                src: "/images/projects/unito-human-computer-interaction-25-26/portal-home.webp",
                width: 1280,
                height: 820,
                altKey: "projects.proj-2.screenshots.portal.alt",
                captionKey: "projects.proj-2.screenshots.portal.caption",
                kind: "web"
            }
        ]
    },
    {
        id: "proj-8",
        slug: "unito-hci-data-analysis-25-26",
        titleKey: "projects.proj-8.title",
        descriptionKey: "projects.proj-8.description",
        url: "",
        repo: "https://github.com/Seintian/unito-hci-data-analysis-25-26",
        technologies: ["Python", "Pandas", "PyArrow", "Jupyter", "Data Analysis"],
        category: "core-cs",
        origin: "university",
        collaboration: "group",
        themeColor: "amber",
        roleKey: "projects.proj-8.role",
        durationKey: "projects.proj-8.duration",
        screenshots: [
            {
                src: "/images/projects/unito-hci-data-analysis-25-26/eda-plot-1.webp",
                width: 1005,
                height: 550,
                altKey: "projects.proj-8.screenshots.dist.alt",
                captionKey: "projects.proj-8.screenshots.dist.caption",
                kind: "plot"
            },
            {
                src: "/images/projects/unito-hci-data-analysis-25-26/eda-plot-2.webp",
                width: 819,
                height: 704,
                altKey: "projects.proj-8.screenshots.hexbin.alt",
                captionKey: "projects.proj-8.screenshots.hexbin.caption",
                kind: "plot"
            }
        ],
        customLinks: [
            {
                labelKey: "projects.proj-8.links.report",
                url: "https://github.com/Seintian/unito-hci-data-analysis-25-26/blob/master/report/project_report.md",
                icon: "document"
            }
        ]
    },
    {
        id: "proj-gym",
        slug: "gym-management-system",
        titleKey: "projects.proj-gym.title",
        descriptionKey: "projects.proj-gym.description",
        url: "http://avid3959134.altervista.org/",
        repo: "", // Private repository
        technologies: ["Vanilla PHP", "MySQL", "jQuery", "Bulma CSS", "Session API"],
        category: "web",
        origin: "freelance",
        collaboration: "solo",
        isPrivateRepo: true,
        themeColor: "rose",
        roleKey: "projects.proj-gym.role",
        durationKey: "projects.proj-gym.duration",
        screenshots: [
            {
                src: "/images/projects/gym-management-system/gym-home.webp",
                width: 1280,
                height: 820,
                altKey: "projects.proj-gym.screenshots.home.alt",
                captionKey: "projects.proj-gym.screenshots.home.caption",
                kind: "web"
            }
        ]
    }
];
