const translations = {
    en: {
        nav: {
            home: "Home",
            skills: "Skills",
            projects: "Projects",
            contact: "Contact",
            resources: "Resources"
        },
        hero: {
            greeting: "Hi, I'm PPY",
            role: "Backend Developer",
            description1: "Passionate about programming and creation",
            description2: "3 years of development experience, specializing in backend development and system architecture",
            viewSkills: "View Skills",
            contactMe: "Contact Me"
        },
        about: {
            title: "About Me",
            description: "I'm a backend developer with a passion for creating elegant solutions to complex problems. With 3 years of experience in system architecture and development, I specialize in building high-performance, scalable backend services. I'm also enthusiastic about AI technology and its applications in software development."
        },
        skills: {
            title: "Expertise",
            languages: "Programming Languages",
            devSkills: "Development Skills",
            categories: {
                database: "Database",
                cloud: "Cloud Services",
                tools: "Development Tools",
                ai: "AI",
                os: "Operating Systems"
            },
            descriptions: {
                java: "Enterprise development with Spring Boot, microservices architecture",
                javascript: "Modern JavaScript development with Node.js",
                python: "Data analysis with NumPy, Pandas, and visualization",
                go: "High-performance backend services with Go",
                git: "Version control and collaborative development",
                docker: "Containerization and deployment automation",
                ai: "LLM applications and AI integration",
                database: "MySQL, Redis, MongoDB optimization",
                cloud: "AWS, Alibaba Cloud, Tencent Cloud",
                os: "Proficient in Linux, Mac, and Win development environments"
            }
        },
        contact: {
            title: "Contact",
            email: "Email copied!",
            github: "View GitHub Profile",
            wechat: "WeChat ID copied!",
            gitee: "View Gitee Profile"
        },
        projects: {
            title: "Projects",
            stockAnalysis: {
                title: { en: "Stock Sector Data Correlation Analysis", zh: "股票板块数据相关性分析" },
                description: { en: "A Python-based stock market data analysis tool with features including data collection, correlation analysis, and clustering analysis.", zh: "基于Python的股票市场数据分析工具，实现了数据采集、相关性分析和聚类分析等功能。采用模块化设计，具有高扩展性和可维护性。" },
                feature1: { en: "Data Collection & Preprocessing", zh: "数据采集与预处理" },
                feature2: { en: "Correlation Analysis", zh: "相关性分析" },
                feature3: { en: "Clustering Analysis", zh: "聚类分析" }
            },
            ecommerce: {
                title: { en: "Distributed E-commerce Order Management System", zh: "分布式电商订单管理系统" },
                description: { en: "Developed and optimized a highly available distributed order management system supporting complete order lifecycle. Processing 50k+ daily orders.", zh: "开发并优化高可用分布式订单管理系统，支持订单创建、支付、库存管理等完整流程。系统日订单处理量5万+。" },
                feature1: { en: "Distributed Architecture", zh: "分布式架构设计" },
                feature2: { en: "Distributed Transaction", zh: "分布式事务处理" },
                feature3: { en: "High Performance", zh: "高性能优化" }
            },
            pythonTools: {
                title: { en: "Python Utility Tools", zh: "Python 实用工具集" },
                description: { en: "Developed a series of Python utility tools, including batch file renaming, PDF processing tools, image compression tools, etc. Adopts modular design with good extensibility.", zh: "开发了一系列Python实用工具，包括文件批量重命名、PDF处理工具、图片压缩工具等。采用模块化设计，具有良好的可扩展性。" },
                feature1: { en: "File Processing Tools", zh: "文件处理工具" },
                feature2: { en: "PDF Tools", zh: "PDF工具" },
                feature3: { en: "Image Processing Tools", zh: "图片处理工具" }
            },
            iwrite: {
                title: { en: "Iwrite - GRE Essay Grading System", zh: "慧作文Iwrite - 考研英语判卷系统" },
                description: { en: "An AI-powered WeChat Mini Program for automatic GRE essay grading. Features include handwritten/digital essay recognition, intelligent scoring, and correction suggestions. Built with a microservice architecture, integrating multiple AI services for efficient and accurate essay evaluation.", zh: "基于AI技术的考研英语作文自动评分小程序。支持手写/电子版作文识别、智能评分、批改建议生成等功能。采用前后端分离架构，整合多个AI服务接口，实现高效准确的作文评估。" },
                feature1: { en: "AI Scoring", zh: "AI智能评分" },
                feature2: { en: "OCR Recognition", zh: "OCR字迹识别" },
                feature3: { en: "History Tracking", zh: "历史记录追踪" }
            }
        },
        resources: {
            title: "Learning Resources",
            dataAnalyst: {
                title: "Data Analyst Career Guide",
                responsibilities: "Responsibilities and Skill Stack"
            },
            analysisProcess: {
                title: "Data Analysis Process",
                basic: { title: "Basic Data Analysis" },
                advanced: { title: "Advanced Data Mining" }
            },
            learningLinks: {
                title: { en: "Learning Resources", zh: "优秀学习资源" },
                python: { en: "Python Learning", zh: "Python 学习" },
                dataAnalysis: { en: "Data Analysis Tools", zh: "数据分析工具" },
                visualization: { en: "Data Visualization", zh: "数据可视化" }
            },
            sidebarTitle: "On this page",
            nav: { overview: "Overview", role: "Role & Skills", process: "Data Analysis Process", tools: "Toolbox", projects: "Projects" },
            eyebrow: "Study Notes",
            heading: "Learning Resources",
            lead: "From the concepts of data analysis and career paths to the full workflow and common tools — a handy starter reference.",
            backHome: "← Back to Home",
            sections: {
                overview: {
                    title: "Data Analysis Overview",
                    p1: 'As our world grows increasingly reliant on information technology, vast amounts of data are generated every day. We often feel that while there is more and more data, finding valuable information within it is getting harder. The "information" here refers to the result of processing a dataset — conclusions extracted from the data that can be used in other contexts.',
                    p2: "The <strong>process of extracting valuable information from raw data</strong> is called <strong>data analysis</strong>; it is part of the work of data science.",
                    quote: "Data analysis is the science of purposefully collecting, processing and organizing data, then using statistical and mining techniques to explore, analyze, present and interpret it."
                },
                role: {
                    title: "Responsibilities and Skills of a Data Analyst",
                    duties: "Key Responsibilities",
                    duties1: "Produce regular reports",
                    duties2: "Build and optimize metric systems",
                    duties3: "Monitor data fluctuations and anomalies, identify issues",
                    duties4: "Optimize and drive business, support digital operations",
                    duties5: "Identify potential market and product growth opportunities",
                    skills: "Core Skills",
                    skill1: "Computer science: analytical tools, programming languages, databases",
                    skill2: "Mathematics and statistics: data thinking, statistical thinking",
                    skill3: "Artificial intelligence: data mining algorithms in machine learning",
                    skill4: "Business understanding: communication, presentation, experience",
                    skill5: "Summarization and presentation: business slides, written reports"
                },
                process: {
                    title: "Data Analysis Process",
                    basic: "Basic Data Analysis",
                    b1: "<strong>Set the goal</strong>: understand the business, define metric definitions",
                    b2: "<strong>Acquire data</strong>: data warehouse (SQL), spreadsheets, third-party APIs, web crawlers, open datasets, etc.",
                    b3: "<strong>Clean data</strong>: handle missing values, duplicates, outliers, and related preprocessing",
                    b4: "<strong>Pivot data</strong>: sorting, statistics, grouping and aggregation, cross tabs, pivot tables",
                    b5: "<strong>Present data</strong>: data visualization, publish results",
                    b6: "<strong>Insights</strong>: explain changes in the data, propose solutions",
                    advanced: "Advanced Data Mining",
                    a1: "<strong>Set the goal</strong>: understand the business, clarify the mining objective",
                    a2: "<strong>Prepare data</strong>: collection, description, exploration, quality assessment",
                    a3: "<strong>Process data</strong>: extraction, cleaning, transformation, encoding, dimensionality reduction, feature selection",
                    a4: "<strong>Build models</strong>: model comparison, model selection, algorithm application",
                    a5: "<strong>Evaluate models</strong>: cross-validation, parameter tuning, result evaluation",
                    a6: "<strong>Deploy models</strong>: production, business improvement, operations monitoring, reporting"
                },
                tools: {
                    title: "Common Data Analysis Libraries",
                    main: "Main Libraries",
                    numpy: "Array and matrix operations with parallel computing",
                    pandas: "Core tool for tabular and time-series data",
                    matplotlib: "Create high-quality visualizations",
                    other: "Other Important Libraries",
                    scipy: "Scientific computing library",
                    seaborn: "Statistical data visualization",
                    sklearn: "Machine learning library",
                    statsmodels: "Statistical modeling and econometrics"
                }
            }
        }
    },
    zh: {
        nav: {
            home: "首页",
            skills: "技能",
            projects: "项目",
            contact: "联系",
            resources: "学习资源"
        },
        hero: {
            greeting: "你好，我是 PPY",
            role: "后端开发工程师",
            description1: "专注于构建高质量的系统与应用",
            description2: "3年研发经验，擅长全栈开发与架构设计",
            viewSkills: "查看技能",
            contactMe: "联系我"
        },
        about: {
            title: "关于我",
            description: "作为一名后端开发工程师，我热衷于用技术解决复杂问题。拥有3年系统研发经验，专注于构建高性能可扩展的应用服务。对AI技术充满热情，善于将其融入实际开发中。"
        },
        skills: {
            title: "技术栈",
            languages: "编程语言",
            devSkills: "开发技能",
            categories: {
                database: "数据库",
                cloud: "云服务",
                tools: "开发工具",
                ai: "AI",
                os: "操作系统"
            },
            descriptions: {
                java: "Spring Boot企业级开发，微服务架构",
                javascript: "现代 JavaScript 与 Node.js 开发",
                python: "数据分析，使用 NumPy、Pandas 和可视化工具",
                go: "Go语言高性能后端服务开发",
                git: "版本控制和协作开发",
                docker: "容器化和部署自动化",
                ai: "大语言模型应用与AI集成",
                database: "MySQL、Redis、MongoDB优化",
                cloud: "AWS、阿里云、腾讯云",
                os: "熟悉 Linux、Mac、Windows 操作系统开发环境"
            }
        },
        contact: {
            title: "联系方式",
            email: "邮箱已复制！",
            github: "查看 GitHub 主页",
            wechat: "微信号已复制！",
            gitee: "访问 Gitee 主页"
        },
        projects: {
            title: "项目展示",
            stockAnalysis: {
                title: { en: "Stock Sector Data Correlation Analysis", zh: "股票板块数据相关性分析" },
                description: { en: "A Python-based stock market data analysis tool with features including data collection, correlation analysis, and clustering analysis.", zh: "基于Python的股票市场数据分析工具，实现了数据采集、相关性分析和聚类分析等功能。采用模块化设计，具有高扩展性和可维护性。" },
                feature1: { en: "Data Collection & Preprocessing", zh: "数据采集与预处理" },
                feature2: { en: "Correlation Analysis", zh: "相关性分析" },
                feature3: { en: "Clustering Analysis", zh: "聚类分析" }
            },
            ecommerce: {
                title: { en: "Distributed E-commerce Order Management System", zh: "分布式电商订单管理系统" },
                description: { en: "Developed and optimized a highly available distributed order management system supporting complete order lifecycle. Processing 50k+ daily orders.", zh: "开发并优化高可用分布式订单管理系统，支持订单创建、支付、库存管理等完整流程。系统日订单处理量5万+。" },
                feature1: { en: "Distributed Architecture", zh: "分布式架构设计" },
                feature2: { en: "Distributed Transaction", zh: "分布式事务处理" },
                feature3: { en: "High Performance", zh: "高性能优化" }
            },
            pythonTools: {
                title: { en: "Python Utility Tools", zh: "Python 实用工具集" },
                description: { en: "Developed a series of Python utility tools, including batch file renaming, PDF processing tools, image compression tools, etc. Adopts modular design with good extensibility.", zh: "开发了一系列Python实用工具，包括文件批量重命名、PDF处理工具、图片压缩工具等。采用模块化设计，具有良好的可扩展性。" },
                feature1: { en: "File Processing Tools", zh: "文件处理工具" },
                feature2: { en: "PDF Tools", zh: "PDF工具" },
                feature3: { en: "Image Processing Tools", zh: "图片处理工具" }
            },
            iwrite: {
                title: { en: "Iwrite - GRE Essay Grading System", zh: "慧作文Iwrite - 考研英语判卷系统" },
                description: { en: "An AI-powered WeChat Mini Program for automatic GRE essay grading. Features include handwritten/digital essay recognition, intelligent scoring, and correction suggestions. Built with a microservice architecture, integrating multiple AI services for efficient and accurate essay evaluation.", zh: "基于AI技术的考研英语作文自动评分小程序。支持手写/电子版作文识别、智能评分、批改建议生成等功能。采用前后端分离架构，整合多个AI服务接口，实现高效准确的作文评估。" },
                feature1: { en: "AI Scoring", zh: "AI智能评分" },
                feature2: { en: "OCR Recognition", zh: "OCR字迹识别" },
                feature3: { en: "History Tracking", zh: "历史记录追踪" }
            }
        },
        resources: {
            title: "学习资源",
            dataAnalyst: {
                title: "数据分析师职业指南",
                responsibilities: "职责和技能栈"
            },
            analysisProcess: {
                title: "数据分析流程",
                basic: { title: "基础数据分析" },
                advanced: { title: "深入数据挖掘" }
            },
            learningLinks: {
                title: { en: "Learning Resources", zh: "优秀学习资源" },
                python: { en: "Python Learning", zh: "Python 学习" },
                dataAnalysis: { en: "Data Analysis Tools", zh: "数据分析工具" },
                visualization: { en: "Data Visualization", zh: "数据可视化" }
            },
            sidebarTitle: "本页目录",
            nav: { overview: "数据分析概述", role: "职责与技能", process: "分析流程", tools: "相关工具库", projects: "项目展示" },
            eyebrow: "学习笔记",
            heading: "学习资源",
            lead: "从数据分析的概念、职业路径，到完整流程与常用工具库，一份随手可查的入门笔记。",
            backHome: "← 返回首页",
            sections: {
                overview: {
                    title: "数据分析概述",
                    p1: "当今世界对信息技术的依赖程度在不断加深，每天都会有大量的数据产生，我们经常会感到数据越来越多，但是要从中发现有价值的信息却越来越难。这里所说的信息，可以理解为对数据集处理之后的结果，是从数据集中提炼出的可用于其他场合的结论性的东西。",
                    p2: "而<strong>从原始数据中抽取出有价值的信息</strong>的这个过程我们就称之为<strong>数据分析</strong>，它是数据科学工作的一部分。",
                    quote: "数据分析是有针对性的收集、加工、整理数据并采用统计、挖掘等技术对数据进行探索、分析、呈现和解释的科学。"
                },
                role: {
                    title: "数据分析师的职责和技能栈",
                    duties: "主要职责",
                    duties1: "负责相关报表的输出",
                    duties2: "建立和优化指标体系",
                    duties3: "监控数据波动和异常，找出问题",
                    duties4: "优化和驱动业务，推动数字化运营",
                    duties5: "找出潜在的市场和产品的上升空间",
                    skills: "核心技能",
                    skill1: "计算机科学：数据分析工具、编程语言、数据库",
                    skill2: "数学和统计学：数据思维、统计思维",
                    skill3: "人工智能：机器学习中的数据挖掘算法",
                    skill4: "业务理解能力：沟通、表达、经验",
                    skill5: "总结和表述能力：商业 PPT、文字总结"
                },
                process: {
                    title: "数据分析流程",
                    basic: "基础数据分析",
                    b1: "<strong>确定目标</strong>：理解业务，确定指标口径",
                    b2: "<strong>获取数据</strong>：数据仓库（SQL 提数）、电子表格、三方接口、网络爬虫、开放数据集等",
                    b3: "<strong>清洗数据</strong>：包括缺失值、重复值、异常值的处理以及相关的预处理",
                    b4: "<strong>数据透视</strong>：排序、统计、分组聚合、交叉表、透视表等",
                    b5: "<strong>数据呈现</strong>：数据可视化，发布工作成果",
                    b6: "<strong>分析洞察</strong>：解释数据的变化，提出对应的方案",
                    advanced: "深入数据挖掘",
                    a1: "<strong>确定目标</strong>：理解业务，明确挖掘目标",
                    a2: "<strong>数据准备</strong>：数据采集、数据描述、数据探索、质量判断等",
                    a3: "<strong>数据加工</strong>：提取、清洗、变换、特殊编码、降维、特征选择等",
                    a4: "<strong>数据建模</strong>：模型比较、模型选择、算法应用",
                    a5: "<strong>模型评估</strong>：交叉检验、参数调优、结果评价",
                    a6: "<strong>模型部署</strong>：模型落地、业务改进、运营监控、报告撰写"
                },
                tools: {
                    title: "数据分析相关库",
                    main: "主要工具库",
                    numpy: "支持常见的数组和矩阵操作，提供并行运算功能",
                    pandas: "处理表格和时间序列数据的核心工具",
                    matplotlib: "创建高质量数据可视化图表",
                    other: "其他重要工具库",
                    scipy: "科学计算工具库",
                    seaborn: "统计数据可视化工具",
                    sklearn: "机器学习工具库",
                    statsmodels: "统计建模和计量经济学"
                }
            }
        }
    }
};