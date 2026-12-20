// =============================================
// BESTIT TRAINING CENTER — COURSE CATALOGUE DATA
// =============================================
// Edit prices, titles, descriptions or add new courses here.
// Loaded by script.js. Exposed globally as window.BESTIT_COURSES.
// Prices are in Nigerian Naira (₦), integers only.

(function () {
  // Comprehensive 12-Week Cyber Security Curriculum (rich HTML for the modal)
  const cyberSecurityCurriculum = `
    <div class="curriculum-week">
      <div class="week-title"><i class="fas fa-laptop-code"></i> Weeks 1-3: Foundations</div>
      <ul>
        <li><strong>Week 1: Linux & Command Line</strong> — Linux file system, permissions, bash basics. Lab: TryHackMe "Linux Fundamentals". Project: Bash script for system info gathering. <span class="info-box" style="display:inline-block; padding:2px 8px; font-size:12px;">RAM note: 100% browser-based</span></li>
        <li><strong>Week 2: Networking Fundamentals</strong> — OSI model, TCP/IP, ports, DNS, HTTP. Tools: ping, traceroute, Wireshark basics. Lab: Packet capture analysis. Project: Map a local network & document open ports.</li>
        <li><strong>Week 3: Python for Security</strong> — Python syntax, requests library, file I/O. Projects: Port scanner + HTTP request tool (no VM needed).</li>
      </ul>
    </div>
    <div class="curriculum-week">
      <div class="week-title"><i class="fas fa-cogs"></i> Weeks 4-6: Core Security Skills</div>
      <ul>
        <li><strong>Week 4: Virtualization & Kali Setup</strong> — VirtualBox, Kali + Metasploitable2. RAM note: Only run 1 VM at a time (2GB for Kali).</li>
        <li><strong>Week 5: Information Gathering & Scanning</strong> — OSINT, Nmap, Masscan, Shodan. Lab: TryHackMe "Nmap". Project: Full recon report on test target.</li>
        <li><strong>Week 6: Web Fundamentals & OWASP Top 10</strong> — HTTP methods, cookies, Burp Suite, Dirb. Lab: OWASP Top 10 intro. Project: Map web app attack surface.</li>
      </ul>
    </div>
    <div class="curriculum-week">
      <div class="week-title"><i class="fas fa-bug"></i> Weeks 7-9: Hands-On Exploitation</div>
      <ul>
        <li><strong>Week 7: Web Exploitation Part 1</strong> — SQL Injection, XSS, File Upload. Tools: Burp Suite, SQLMap. Lab: PortSwigger Academy. Project: Exploit SQLi on DVWA.</li>
        <li><strong>Week 8: Web Exploitation Part 2</strong> — Auth bypass, CSRF, session hijacking, IDOR. Project: Python script to automate web test.</li>
        <li><strong>Week 9: Privilege Escalation & Post-Exploitation</strong> — Linux/Windows priv esc, LinPEAS, Metasploit. Labs: TryHackMe PrivEsc rooms. Project: Full chain exploit on vulnerable VM.</li>
      </ul>
    </div>
    <div class="curriculum-week">
      <div class="week-title"><i class="fas fa-rocket"></i> Weeks 10-12: Projects & Specialization</div>
      <ul>
        <li><strong>Week 10: Automation & Tooling</strong> — Build security tools with Python (argparse, threading). Project: Custom recon + scanning tool.</li>
        <li><strong>Week 11: Defensive Basics & Log Analysis</strong> — Log files, Splunk basics, hardening. Labs: Splunk Boss of the SOC. Project: Incident report from log analysis.</li>
        <li><strong>Week 12: Capstone Project & Exam</strong> — Options: Full pentest report on vulnerable VM / Python security tool demo / Web app security assessment. Final: 2-hour practical exam + presentation.</li>
      </ul>
    </div>
    <div class="info-box"><i class="fas fa-tools"></i> <strong>Tools Covered:</strong> Kali Linux, Nmap, Wireshark, Metasploit, Burp Suite, John the Ripper, Hydra, SQLMap, LinPEAS, Splunk<br>
    <i class="fas fa-microchip"></i> <strong>RAM Note:</strong> 100% browser-based for weeks 1-3, then light VM usage (2GB RAM for Kali). Only one VM runs at a time.</div>
    <div class="note-box"><i class="fas fa-flag-checkered"></i> <strong>Goal:</strong> Students finish able to do basic pentesting, write Python tools, understand web security, and be portfolio-ready for entry-level security roles (SOC Analyst, Junior Pen Tester).</div>
  `;

  // Categories shown in the filter buttons (label + icon)
  const categories = [
    { key: "all",    label: "All Courses",           icon: "fas fa-book-open" },
    { key: "data",   label: "Data & Analytics",      icon: "fas fa-chart-line" },
    { key: "webdev", label: "Web Development",       icon: "fas fa-code" },
    { key: "ai",     label: "AI & Machine Learning", icon: "fas fa-microchip" },
    { key: "cloud",  label: "Cloud & DevOps",        icon: "fas fa-cloud" },
    { key: "python", label: "Python Core",           icon: "fab fa-python" },
    { key: "corecs", label: "Core CS & Java",        icon: "fas fa-microchip" },
    { key: "cyber",  label: "Cyber Security",        icon: "fas fa-shield-halved" }
  ];

  // The courses themselves.
  // id: unique number
  // category: one of the keys above (except "all")
  // priceNgn / oldPriceNgn: numbers in Naira
  // tag / tagClass: badge shown at the top of the card
  // scope: HTML shown in the modal "Full Curriculum" section
  // opportunities: text shown in the modal "Career Opportunities" section
  const courses = [
    {
      id: 1,
      title: "Python Programming Mastery",
      desc: "From zero to hero: variables, OOP, error handling, file I/O, and real-world scripts.",
      category: "python",
      priceNgn: 150000,
      oldPriceNgn: 200000,
      tag: "Python",
      tagClass: "tag-dev",
      scope: "• Variables, Data Types, Loops, Functions\n• Object-Oriented Programming (Classes, Inheritance)\n• File Handling, Exception Handling\n• Modules, Packages, and Working with APIs\n• Final Project: Build a real-world Python application",
      opportunities: "Junior Python Developer, Automation Specialist, Backend Intern, Software Engineer Trainee. Average salary range: ₦150k - ₦450k/month."
    },
    {
      id: 2,
      title: "Advanced Python & Automation",
      desc: "Decorators, generators, async programming, and build automation tools.",
      category: "python",
      priceNgn: 200000,
      oldPriceNgn: 220000,
      tag: "Automation",
      tagClass: "tag-dev",
      scope: "• Decorators, Generators, Context Managers\n• Asynchronous Programming (asyncio)\n• Web Scraping with BeautifulSoup & Selenium\n• Automate Excel, Emails, and Reports\n• Build CLI Tools & Scripts",
      opportunities: "Automation Engineer, DevOps Assistant, Python Developer (Mid-level). Potential income: ₦250k - ₦700k/month."
    },
    {
      id: 3,
      title: "Data Analytics",
      desc: "Excel, SQL, Power BI, Tableau – turn data into actionable insights.",
      category: "data",
      priceNgn: 200000,
      oldPriceNgn: 250000,
      tag: "Analytics",
      tagClass: "tag-data",
      scope: "• Excel Advanced: Pivot Tables, Power Query\n• SQL for Data Analysis (Joins, Subqueries)\n• Power BI Dashboards & DAX\n• Tableau Storytelling\n• Real-world case studies",
      opportunities: "Data Analyst, BI Analyst, Reporting Analyst. Starting salary: ₦200k - ₦500k/month."
    },
    {
      id: 4,
      title: "Data Science with Python",
      desc: "Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn.",
      category: "data",
      priceNgn: 280000,
      oldPriceNgn: 320000,
      tag: "Data Science",
      tagClass: "tag-data",
      scope: "• Data Cleaning & Wrangling (Pandas)\n• Statistical Analysis & Visualization\n• Machine Learning: Regression, Classification\n• Model Evaluation & Feature Engineering\n• Capstone Project",
      opportunities: "Data Scientist, ML Analyst, Junior Data Scientist. Salary range: ₦350k - ₦900k/month."
    },
    {
      id: 5,
      title: "Frontend Development (React)",
      desc: "HTML5, CSS3, Tailwind, JavaScript ES6+, React hooks.",
      category: "webdev",
      priceNgn: 150000,
      oldPriceNgn: 200000,
      tag: "Frontend",
      tagClass: "tag-dev",
      scope: "• Modern HTML5/CSS3, Flexbox/Grid\n• JavaScript ES6+ (Promises, Async/Await)\n• React Components, State, Props, Hooks\n• Routing & State Management (Context/Redux)\n• Deploy on Vercel/Netlify",
      opportunities: "Frontend Developer, React Developer, UI Engineer. Salary: ₦250k - ₦600k/month."
    },
    {
      id: 6,
      title: "Backend Development (Node.js / Python-Django / FastAPI)",
      desc: "REST APIs, Express, MongoDB, authentication.",
      category: "webdev",
      priceNgn: 200000,
      oldPriceNgn: 250000,
      tag: "Backend",
      tagClass: "tag-dev",
      scope: "• Node.js & Express.js Fundamentals\n• RESTful API Design & Development\n• MongoDB & Mongoose ODM\n• Authentication (JWT, OAuth)\n• Deployment on Render/AWS",
      opportunities: "Backend Developer, API Engineer, Node.js Developer. Salary: ₦300k - ₦700k/month."
    },
    {
      id: 7,
      title: "Full-Stack Web Developer",
      desc: "MERN stack + GraphQL + CI/CD basics.",
      category: "webdev",
      priceNgn: 300000,
      oldPriceNgn: 350000,
      tag: "Full Stack",
      tagClass: "tag-dev",
      scope: "• MERN: MongoDB, Express, React, Node.js\n• GraphQL & Apollo\n• CI/CD with GitHub Actions\n• Docker basics\n• Complete e-commerce project",
      opportunities: "Full-Stack Developer, Software Engineer. Salary range: ₦450k - ₦1.2M/month."
    },
    {
      id: 8,
      title: "Machine Learning & AI",
      desc: "Supervised/unsupervised learning, feature engineering.",
      category: "ai",
      priceNgn: 270000,
      oldPriceNgn: 320000,
      tag: "ML & AI",
      tagClass: "tag-ai",
      scope: "• Supervised Learning (Linear Regression, Decision Trees)\n• Unsupervised Learning (K-Means, PCA)\n• Feature Engineering & Selection\n• Model Deployment with Flask\n• Real-world projects",
      opportunities: "Machine Learning Engineer, AI Intern. Salary: ₦400k - ₦900k/month."
    },
    {
      id: 9,
      title: "Deep Learning & TensorFlow",
      desc: "Neural networks, CNNs, RNNs, transfer learning.",
      category: "ai",
      priceNgn: 510000,
      oldPriceNgn: 850000,
      tag: "Deep Learning",
      tagClass: "tag-ai",
      scope: "• Neural Networks from Scratch\n• CNNs for Image Recognition\n• RNNs/LSTMs for Time Series\n• Transfer Learning (ResNet, BERT)\n• Deploy DL models",
      opportunities: "Deep Learning Engineer, Computer Vision Specialist. Salary: ₦500k - ₦1.2M/month."
    },
    {
      id: 10,
      title: "AWS Cloud Practitioner",
      desc: "Core services, IAM, EC2, S3, VPC, and solutions architect essentials.",
      category: "cloud",
      priceNgn: 360000,
      oldPriceNgn: 560000,
      tag: "AWS Cloud",
      tagClass: "tag-cloud",
      scope: "• AWS Global Infrastructure\n• Compute: EC2, Lambda\n• Storage: S3, EBS\n• Networking: VPC, Route53\n• Security & IAM\n• Certification prep",
      opportunities: "Cloud Associate, SysOps Admin, Cloud Support. Salary: ₦350k - ₦800k/month."
    },
    {
      id: 11,
      title: "DevOps with Docker & K8s",
      desc: "Containerization, orchestration, Jenkins, CI/CD.",
      category: "cloud",
      priceNgn: 410000,
      oldPriceNgn: 650000,
      tag: "DevOps",
      tagClass: "tag-cloud",
      scope: "• Docker: Images, Containers, Compose\n• Kubernetes: Pods, Services, Deployments\n• CI/CD with Jenkins/GitHub Actions\n• Infrastructure as Code (Terraform basics)\n• Monitoring with Prometheus",
      opportunities: "DevOps Engineer, Site Reliability Engineer. Salary: ₦500k - ₦1.1M/month."
    },
    {
      id: 12,
      title: "Generative AI & LLMs",
      desc: "Prompt engineering, LangChain, OpenAI API, chatbots.",
      category: "ai",
      priceNgn: 420000,
      oldPriceNgn: 680000,
      tag: "GenAI",
      tagClass: "tag-ai",
      scope: "• Prompt Engineering Mastery\n• LangChain & Hugging Face\n• Build AI Chatbots with GPT-4\n• Fine-tuning LLMs\n• RAG Applications",
      opportunities: "Prompt Engineer, GenAI Specialist, AI Product Developer. High demand: ₦600k - ₦1.5M/month."
    },
    {
      id: 13,
      title: "SQL for Data Analysis",
      desc: "Master complex queries, joins, window functions.",
      category: "data",
      priceNgn: 155000,
      oldPriceNgn: 270000,
      tag: "SQL",
      tagClass: "tag-data",
      scope: "• Advanced SELECT queries\n• Joins (INNER, LEFT, RIGHT)\n• Window Functions (ROW_NUMBER, RANK)\n• Subqueries & CTEs\n• Database optimization",
      opportunities: "Data Analyst, SQL Developer, Database Administrator. Salary: ₦180k - ₦500k/month."
    },
    {
      id: 14,
      title: "JavaScript Masterclass",
      desc: "ES6+, async patterns, DOM manipulation.",
      category: "webdev",
      priceNgn: 175000,
      oldPriceNgn: 310000,
      tag: "JavaScript",
      tagClass: "tag-dev",
      scope: "• ES6+ Features (Arrow functions, Destructuring, Spread)\n• Asynchronous JS (Promises, Async/Await)\n• DOM Manipulation & Events\n• Fetch API & AJAX\n• Build interactive web apps",
      opportunities: "JavaScript Developer, Frontend Engineer. Salary: ₦200k - ₦500k/month."
    },
    {
      id: 15,
      title: "Natural Language Processing",
      desc: "Text processing, sentiment analysis, transformers.",
      category: "ai",
      priceNgn: 400000,
      oldPriceNgn: 620000,
      tag: "NLP",
      tagClass: "tag-ai",
      scope: "• Text Preprocessing & Tokenization\n• Sentiment Analysis & NER\n• Transformers (BERT, GPT)\n• Text Classification\n• Chatbot Development",
      opportunities: "NLP Engineer, AI Research Assistant. Salary: ₦500k - ₦1.1M/month."
    },
    {
      id: 16,
      title: "Data Structures and Algorithms",
      desc: "Master DSA for coding interviews & efficient software: arrays, trees, graphs, sorting, dynamic programming.",
      category: "corecs",
      priceNgn: 220000,
      oldPriceNgn: 320000,
      tag: "DSA",
      tagClass: "tag-dev",
      scope: "• Complexity Analysis (Big O)\n• Arrays, Linked Lists, Stacks, Queues\n• Recursion, Trees (BST, AVL), Heaps\n• HashMaps, Graphs (BFS/DFS)\n• Sorting & Searching Algorithms\n• Dynamic Programming & Greedy Techniques\n• Hands-on LeetCode style challenges",
      opportunities: "Software Engineer, Backend Engineer, Technical Interview Prep. Raises problem-solving skills for top tech roles. Salary range: ₦400k - ₦1.5M/month depending on role."
    },
    {
      id: 17,
      title: "Java Programming (Core to Advanced)",
      desc: "Complete Java: OOP, multithreading, collections, streams, JDBC, and building enterprise-ready apps.",
      category: "corecs",
      priceNgn: 210000,
      oldPriceNgn: 300000,
      tag: "Java",
      tagClass: "tag-dev",
      scope: "• Java Fundamentals (JVM, Data Types, Control Flow)\n• Object-Oriented Programming (Inheritance, Polymorphism, Encapsulation)\n• Collections Framework (List, Set, Map)\n• Exception Handling & Generics\n• Multithreading & Concurrency\n• Lambda Expressions, Streams API\n• JDBC & Database Connectivity\n• Build a real-world CRUD application",
      opportunities: "Java Developer, Android Developer (Intro), Backend Engineer. Strong demand in banking, fintech, and large-scale systems. Salary range: ₦350k - ₦900k/month."
    },
    {
      id: 18,
      title: "Cyber Security (12-Week Mastery)",
      desc: "Ethical hacking, network security, penetration testing, OWASP, SOC analysis, CTF. Portfolio-ready for entry-level roles.",
      category: "cyber",
      priceNgn: 320000,
      oldPriceNgn: 450000,
      tag: "Cyber Security",
      tagClass: "tag-cyber",
      scope: cyberSecurityCurriculum,
      opportunities: "Cyber Security Analyst, Ethical Hacker, Penetration Tester, SOC Analyst, Security Engineer. Extremely high demand in banking, fintech & government. Salary range: ₦400k - ₦1.3M/month."
    }
  ];

  window.BESTIT_COURSES = { categories, courses };
})();