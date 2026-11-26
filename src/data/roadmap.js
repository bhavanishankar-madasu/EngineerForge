// Complete 10-Level, 50-Project Engineering Roadmap Data
// Rule:
// - Level 1 (all 5 projects): Full 10-step engineering guidance (everything except code).
// - Levels 2-10, Project 1 of each level: Step-by-step guidance & architecture walkthrough.
// - Levels 2-10, Projects 2-5: Problem statement, requirements, concepts to learn, and build tasks (independent build).

export const DAILY_SCHEDULE = [
  {
    id: "slot-1",
    time: "0:00 – 0:40 (40m)",
    phase: "1. Concept & Intuition",
    color: "#4F46E5",
    description: "Learn the core theory, why the technology exists, and how it works internally before writing any code.",
    checklist: [
      "Read documentation / watch focused conceptual explanation",
      "Draw a quick mental or paper diagram of how the concept works",
      "Write 3 bullet points in your notes explaining it in plain English"
    ]
  },
  {
    id: "slot-2",
    time: "0:40 – 1:10 (30m)",
    phase: "2. System Design & Planning",
    color: "#0EA5E9",
    description: "Think before coding: define data structures, APIs/CLI commands, edge cases, and break the feature into small tasks.",
    checklist: [
      "Define inputs, outputs, and failure modes",
      "Sketch HLD/LLD or database schema on paper/Excalidraw",
      "Pick the exact 1-2 tasks you will implement today"
    ]
  },
  {
    id: "slot-3",
    time: "1:10 – 2:20 (70m)",
    phase: "3. Hands-On Implementation",
    color: "#10B981",
    description: "Deep-focus coding block. Build small, testable increments without tutorial copy-pasting.",
    checklist: [
      "Implement one small module or endpoint at a time",
      "Add structured logging and input validation as you go",
      "Make meaningful Git commits on a feature branch"
    ]
  },
  {
    id: "slot-4",
    time: "2:20 – 2:45 (25m)",
    phase: "4. Testing & Debugging",
    color: "#F59E0B",
    description: "Break your own code. Test happy paths, invalid inputs, and edge cases.",
    checklist: [
      "Write or run unit/integration tests for today's work",
      "Test at least 2 failure scenarios (bad input, missing file, timeout)",
      "Fix any bugs and verify clean execution"
    ]
  },
  {
    id: "slot-5",
    time: "2:45 – 3:00 (15m)",
    phase: "5. Review, Docs & Career Log",
    color: "#8B5CF6",
    description: "Consolidate learning, update this dashboard, and keep your portfolio/GitHub sharp.",
    checklist: [
      "Update project checklist & notes in this dashboard",
      "Update README or architecture notes if a milestone finished",
      "Log today's 3-hour session on the activity heatmap"
    ]
  }
];

export const CAREER_GUIDE = {
  githubWorkflow: [
    "Create a dedicated repository with a clear kebab-case name (e.g., `expense-cli-tracker`).",
    "Never commit directly to `main` once you learn branching — use `feat/<feature-name>` or `fix/<bug-name>` branches.",
    "Write Conventional Commits: `feat: add CSV export`, `fix: handle negative amount validation`, `docs: add architecture diagram`.",
    "Include a `.gitignore`, `requirements.txt` / `pyproject.toml`, and `.env.example` (never commit secrets!)."
  ],
  readmeTemplate: [
    "Project Title & 1-sentence value proposition",
    "Problem Statement (what real-world pain it solves)",
    "Architecture Diagram (ASCII or Mermaid) & Tech Stack",
    "Key Engineering Decisions & Trade-offs",
    "Setup & Usage Instructions (exact commands)",
    "Testing & Future Improvements"
  ],
  linkedinTips: [
    "Post when you finish a level or a flagship project — focus on WHAT problem you solved and ONE hard engineering lesson you learned.",
    "Include a screenshot, short demo GIF, or architecture diagram.",
    "Format: Hook (1 line) -> Problem -> Architecture/Tech -> Key Lesson -> GitHub Link.",
    "Update your LinkedIn Projects section with the GitHub URL, live deployment link, and 3 impact-focused bullet points."
  ]
};

export const LEVELS = [
  {
    id: 1,
    title: "Python Foundations, CLI Systems & Problem Solving",
    shortTitle: "Python & CLI",
    badge: "L1",
    accent: "#4F46E5",
    objectives: [
      "Think like an engineer: break ambiguous problems into inputs, state, logic, and outputs before writing code.",
      "Master Python fundamentals, modular LLD, file I/O, and clean exception hierarchies.",
      "Build production intuition early: structured JSON logging, trace/correlation IDs, latency & error metrics.",
      "Understand core system design building blocks: caching (LRU/TTL), task queues (DLQ), rate limiting, and circuit breakers."
    ],
    technologies: ["Python 3.12+", "argparse", "json & csv", "logging", "time / signal", "pytest", "Git & GitHub"],
    systemDesignFocus: "LLD, separation of concerns, caching (LRU/TTL), producer-consumer queues, token-bucket rate limiting, circuit breakers.",
    productionFocus: "Structured logging, custom exceptions, trace/correlation IDs, p95/error metrics, health checks, graceful shutdown.",
    projects: [
      {
        id: "1.1",
        level: 1,
        number: 1,
        title: "Personal Expense & Budget CLI Tracker",
        type: "guided",
        fullNonCodeGuide: true,
        difficulty: "Beginner",
        estimatedHours: 9,
        techStack: ["Python", "argparse", "JSON", "logging", "pytest"],
        concepts: ["Separation of Concerns", "JSON Persistence", "Input Validation", "CLI Design", "Unit Testing"],
        problemStatement: "People lose track of daily spending because spreadsheets feel heavy. Build a fast command-line expense tracker that records expenses with categories, enforces monthly budget limits, generates spending summaries, and persists data safely to disk.",
        requirements: [
          "Add an expense with amount, category, description, and date.",
          "List expenses filtered by category or month.",
          "Set a monthly budget and warn the user when spending exceeds 80% or 100%.",
          "Generate a category-wise summary report and export to CSV.",
          "Persist data in a local JSON file with safe error handling."
        ],
        tasks: [
          "Define data schema & CLI commands on paper",
          "Set up project folder structure & virtual environment",
          "Build storage layer (load/save JSON safely)",
          "Build core business logic (add, filter, budget check, summary)",
          "Build CLI interface with argparse & friendly error messages",
          "Add structured logging & input validation",
          "Write pytest unit tests for happy paths & edge cases",
          "Write README, push to GitHub & log completion"
        ],
        guidance: {
          problemUnderstanding: "Before touching code, ask: Who is the user, what data enters the system, what must be remembered between runs, and what can go wrong? Here, the user runs terminal commands (`add`, `list`, `summary`, `budget`). Data must survive after the program exits, so memory alone isn't enough—we need disk persistence.",
          thinkingBeforeCoding: "Never mix CLI printing (`print()`) with business calculations or file reading in one giant script. If you later turn this CLI into a FastAPI web server, you should be able to reuse 100% of your business logic without changing a single calculation.",
          taskBreakdown: [
            "Step 1: Design the Expense record shape (id, amount, category, note, date).",
            "Step 2: Create a Storage module responsible ONLY for reading/writing JSON.",
            "Step 3: Create a Tracker/Service module responsible ONLY for math, filtering, and budget rules.",
            "Step 4: Create a CLI module responsible ONLY for parsing flags and formatting tables.",
            "Step 5: Add logging to a file (`app.log`) and unit tests for the Service module."
          ],
          architecture: "Use a clean 3-layer Modular Monolith (LLD): [CLI Layer (argparse)] -> [Service/Logic Layer (validation, budget rules, summaries)] -> [Storage Layer (JSON file I/O)]. Data flows down as validated Python dicts/dataclasses and results flow up.",
          dataAndApiDesign: "JSON Schema: `{ 'budget': 1000.0, 'expenses': [ { 'id': 1, 'amount': 12.5, 'category': 'food', 'note': 'lunch', 'date': '2026-11-25' } ] }`. CLI Commands: `add --amount 12.5 --category food`, `list --month 2026-11`, `summary`, `set-budget --amount 1000`.",
          logicFlow: "Dry Run for `add`: 1) CLI parses args -> 2) Service validates amount > 0 and valid date -> 3) Storage loads existing JSON (or initializes empty structure if missing) -> 4) Service appends new record with incremented ID -> 5) Service checks if monthly total >= 80% of budget and returns a warning flag -> 6) Storage writes updated JSON atomically -> 7) CLI prints confirmation + any budget warning.",
          testingAndDebugging: "Test edge cases: negative or zero amounts, corrupted/empty JSON file, missing data directory, filtering a month with 0 expenses, and exceeding 100% of budget. Use `pytest` with a temporary directory (`tmp_path` fixture) so tests never overwrite your real expenses.",
          deploymentAndCareer: "Package with a `pyproject.toml` or `requirements.txt`, add a clean `README.md` with sample terminal output, commit on a `feat/cli-tracker` branch, merge to `main`, and push to GitHub.",
          folderStructure: "expense_tracker/ -> main.py (entry), cli.py (argparse), service.py (validation & budget logic), storage.py (atomic JSON I/O), exceptions.py (ValidationError, StorageError), telemetry.py (structured logger + trace_id + metrics), tests/test_service.py",
          observabilityAndResilience: "Logging: Emit JSON/key-value logs to app.log with timestamp, level, trace_id, command, and duration_ms. Exceptions: Define ValidationError (negative amount, bad date) and StorageCorruptedError (invalid JSON -> back up corrupt file & recover cleanly). Tracing: Generate a short trace_id per CLI command and pass it from cli -> service -> storage so all log lines for one command share the same ID. Metrics: Track commands_total, validation_errors_total, and command_duration_ms."
        }
      },
      {
        id: "1.2",
        level: 1,
        number: 2,
        title: "Smart File Organizer & Duplicate Detector",
        type: "independent",
        fullNonCodeGuide: true,
        difficulty: "Beginner",
        estimatedHours: 8,
        techStack: ["Python", "pathlib", "hashlib", "shutil", "logging", "pytest"],
        concepts: ["File System Traversal", "SHA-256 Hashing", "Dry-Run Safety Pattern", "Idempotency"],
        problemStatement: "Downloads folders quickly turn into chaos with hundreds of mixed files and hidden duplicates. Build a CLI tool that scans a target directory, categorizes files by type (Images, Docs, Code, Archives), detects exact duplicate files using content hashing, and supports a safe `--dry-run` mode before moving anything.",
        requirements: [
          "Scan a directory and group files by extension rules.",
          "Detect exact duplicate files using SHA-256 hashing (not just file names).",
          "Provide a `--dry-run` flag that previews all planned moves without modifying disk.",
          "Handle filename collisions safely (e.g., `report (1).pdf`) instead of overwriting.",
          "Log every file operation so actions are auditable."
        ],
        tasks: [
          "Design extension-to-folder mapping & duplicate strategy",
          "Implement directory scanner with pathlib",
          "Implement SHA-256 chunked file hashing",
          "Implement dry-run planner vs actual executor",
          "Handle filename collisions & permission errors",
          "Write pytest tests using temporary directories",
          "Document usage & push to GitHub"
        ],
        guidance: {
          problemUnderstanding: "Moving or deleting user files is destructive if done carelessly. The core engineering problem is safety + accuracy: two files named `photo.jpg` and `photo_copy.jpg` might be identical, while two files named `report.pdf` in different folders might be completely different.",
          thinkingBeforeCoding: "Always separate 'Planning' from 'Execution'. First, scan and build a list of proposed actions (e.g., `MOVE a.png -> Images/a.png`, `DUPLICATE b.png == a.png`). When `--dry-run` is enabled, print the plan and stop. This pattern is used in Terraform, rsync, and production migration tools.",
          taskBreakdown: [
            "Step 1: Define a category mapping dictionary (e.g., `.jpg/.png -> Images`).",
            "Step 2: Build a file hasher that reads files in 64KB chunks (so large videos don't crash RAM).",
            "Step 3: Build a planner that inspects files and outputs a list of `Action` objects.",
            "Step 4: Build an executor that applies `Action` objects only when `--dry-run` is False.",
            "Step 5: Add collision resolution and audit logging."
          ],
          architecture: "Pipeline Architecture: [Scanner (pathlib)] -> [Hasher (SHA-256)] -> [Action Planner (Dry-Run List)] -> [Safe Executor (shutil.move + Logger)].",
          dataAndApiDesign: "Action Record: `{ 'type': 'MOVE' | 'DUPLICATE', 'source': Path, 'destination': Path, 'hash': str }`. CLI: `organize --path ./Downloads --dry-run --dedupe`.",
          logicFlow: "Dry Run: 1) Walk target directory (skipping already-created category folders). 2) Compute SHA-256 in chunks; store `seen_hashes[hash] = first_path`. 3) If hash already seen, record a DUPLICATE action. 4) Otherwise map extension to target folder; if target filename exists, append counter suffix. 5) If `--dry-run`, print summary table; else execute moves and log each line.",
          testingAndDebugging: "Test with empty folders, 0-byte files, identical files with different names, different files with identical names, and read-only files. Verify `--dry-run` leaves the filesystem 100% untouched.",
          deploymentAndCareer: "Add before/after directory tree examples to your README. Push to GitHub using feature branches.",
          folderStructure: "file_organizer/ -> cli.py, scanner.py (pathlib walker), hasher.py (64KB chunked SHA-256), planner.py (dry-run action list), executor.py (safe moves + collision rename), exceptions.py, telemetry.py, tests/",
          observabilityAndResilience: "Logging: Log every planned and executed action (MOVE, DUPLICATE, SKIP) with source, destination, and trace_id. Exceptions: Catch PermissionError and OSError per file so one locked file never aborts the entire folder scan. Tracing: Attach a run_id/trace_id to the scan-hash-plan-execute pipeline. Metrics: Report files_scanned, duplicates_found, bytes_saved, errors_skipped, and total_scan_ms."
        }
      },
      {
        id: "1.3",
        level: 1,
        number: 3,
        title: "CLI Markdown Note-Taking & Search Engine",
        type: "independent",
        fullNonCodeGuide: true,
        difficulty: "Beginner",
        estimatedHours: 9,
        techStack: ["Python", "re", "json", "pathlib", "pytest"],
        concepts: ["Inverted Index", "Text Tokenization", "Metadata Frontmatter", "Search Ranking"],
        problemStatement: "Developers write dozens of Markdown notes but struggle to find old snippets quickly. Build a CLI note manager that creates tagged Markdown notes, builds a lightweight local inverted index for fast keyword search, and ranks matching notes by relevance.",
        requirements: [
          "Create, read, list, and delete Markdown notes with title and tags.",
          "Build an inverted index (`word -> list of note IDs + frequency`) saved as JSON.",
          "Search notes by keyword or tag and rank results by term frequency.",
          "Highlight or show a snippet around the matched keyword.",
          "Rebuild the index automatically when notes are added or modified."
        ],
        tasks: [
          "Design Markdown note format with YAML-like header",
          "Implement CRUD operations for note files",
          "Build tokenizer (lowercase, strip punctuation, stop-words)",
          "Build & persist inverted index JSON",
          "Implement search & relevance ranking",
          "Write unit tests for tokenizer, index, and search",
          "Write README & push to GitHub"
        ],
        guidance: {
          problemUnderstanding: "Scanning every file from top to bottom on every search gets slow as notes grow. Search engines solve this by pre-computing an Inverted Index: instead of `note -> words`, we store `word -> notes`.",
          thinkingBeforeCoding: "Notice how this introduces the exact core intuition behind BM25 keyword search (which you will later combine with Vector Search in Level 6 RAG!). Keep tokenization consistent: the same cleaning rules applied when indexing must be applied to the user's search query.",
          taskBreakdown: [
            "Step 1: Define note file structure (title, tags, created_at, body).",
            "Step 2: Implement note storage (save/load `.md` files in a `notes/` folder).",
            "Step 3: Build a text tokenizer (lowercase, regex word extraction, remove common stop words).",
            "Step 4: Build an Indexer that updates `index.json`.",
            "Step 5: Build a Searcher that scores matching notes and extracts a context snippet."
          ],
          architecture: "2-Store Architecture: [Markdown Files (`notes/*.md`)] + [Inverted Index (`index.json`)]. [CLI] -> [NoteManager] -> [Storage + SearchEngine].",
          dataAndApiDesign: "Index Schema: `{ 'python': { 'note_1.md': 4, 'note_3.md': 1 } }`. CLI: `notes new 'Docker Tips' --tags devops,docker`, `notes search 'container'`, `notes reindex`.",
          logicFlow: "Search Flow: 1) User queries 'Docker container'. 2) Tokenizer turns query into `['docker', 'container']`. 3) Lookup each token in `index.json`. 4) Sum term frequencies per note. 5) Sort notes descending by score and print title, score, and matching line.",
          testingAndDebugging: "Test case-insensitivity ('Python' vs 'python'), punctuation ('python,' vs 'python'), searching non-existent words, and deleting a note (ensure it disappears from index!).",
          deploymentAndCareer: "Explain in your README how your inverted index works with a small diagram — recruiters love seeing search fundamentals.",
          folderStructure: "note_engine/ -> cli.py, storage.py (.md CRUD), tokenizer.py (regex + stop words), indexer.py (inverted index JSON), searcher.py (TF ranking + snippets), exceptions.py, telemetry.py, tests/",
          observabilityAndResilience: "Logging: Log index builds, note updates, and search queries (without dumping full note bodies). Exceptions: Handle NoteNotFoundError, InvalidFrontmatterError, and corrupt index.json (auto-rebuild index on corruption!). Tracing: Trace query -> tokenize -> index_lookup -> rank with duration per stage. Metrics: Track indexed_docs_count, vocabulary_size, search_latency_ms, and zero_result_queries."
        }
      },
      {
        id: "1.4",
        level: 1,
        number: 4,
        title: "Local Password Vault & Strength Auditor",
        type: "independent",
        fullNonCodeGuide: true,
        difficulty: "Beginner-Intermediate",
        estimatedHours: 10,
        techStack: ["Python", "cryptography (Fernet)", "getpass", "secrets", "pytest"],
        concepts: ["Symmetric Encryption", "Key Derivation (PBKDF2)", "Secure Randomness", "Security Hygiene"],
        problemStatement: "Storing passwords in plain text files is a major security risk. Build a local encrypted password vault unlocked by a master password, featuring a cryptographically secure password generator and a password strength auditor.",
        requirements: [
          "Protect the vault with a master password (never store the master password in plain text).",
          "Derive an encryption key from the master password using a salt + PBKDF2.",
          "Store, retrieve, and update encrypted service credentials.",
          "Generate strong random passwords using Python's `secrets` module.",
          "Audit stored passwords for length, character variety, and reuse."
        ],
        tasks: [
          "Study PBKDF2 key derivation & Fernet symmetric encryption",
          "Design encrypted vault file format (salt + verification token + ciphertext)",
          "Implement master password setup & unlock flow with getpass",
          "Implement add/get/list/delete credential operations",
          "Build cryptographically secure password generator & auditor",
          "Test wrong master password, corrupted vault, and audit rules",
          "Write security-focused README & push to GitHub"
        ],
        guidance: {
          problemUnderstanding: "If someone steals your vault file, they must not be able to read your passwords. Encryption requires a key, and humans remember passwords, not 32-byte random keys. So we need Key Derivation (PBKDF2) to stretch a human password + random salt into a strong encryption key.",
          thinkingBeforeCoding: "Never use `random` for passwords — `random` is predictable. Always use `secrets`. Never echo passwords to the terminal — use `getpass`. Never log decrypted secrets!",
          taskBreakdown: [
            "Step 1: Design vault initialization (generate random 16-byte salt, derive key, store salt + encrypted test marker).",
            "Step 2: Build Crypto module (derive_key, encrypt_data, decrypt_data).",
            "Step 3: Build Vault Service (unlock, add_entry, get_entry, audit_all).",
            "Step 4: Build Password Generator & Strength Scorer.",
            "Step 5: Build CLI with masked input."
          ],
          architecture: "Security-Layered LLD: [CLI (getpass, masked output)] -> [VaultService] -> [CryptoEngine (PBKDF2 + Fernet)] -> [Vault File (`vault.enc`)].",
          dataAndApiDesign: "Vault Disk Format: `{ 'salt': base64_str, 'payload': encrypted_json_str }`. Decrypted Payload: `{ 'github': { 'username': 'dev', 'password': '***', 'updated_at': '...' } }`.",
          logicFlow: "Unlock Flow: 1) Read `salt` from `vault.enc`. 2) Prompt master password via `getpass`. 3) Derive key using PBKDF2(password, salt). 4) Attempt to decrypt `payload`. 5) If decryption raises InvalidToken, reject immediately without crashing.",
          testingAndDebugging: "Test unlocking with wrong password (must fail gracefully), password reuse detection in auditor, and ensuring no plaintext password appears in `app.log`.",
          deploymentAndCareer: "Document your threat model & encryption design in the README. This is a standout beginner security project.",
          folderStructure: "password_vault/ -> cli.py (getpass), crypto.py (PBKDF2 + Fernet), vault_service.py (CRUD + strength auditor), exceptions.py, telemetry.py, tests/",
          observabilityAndResilience: "Logging: Log unlock attempts, entries updated, and audit runs—NEVER log plaintext passwords or encryption keys! Exceptions: Catch InvalidToken as WrongMasterPasswordError and fail cleanly without stack traces leaking secrets. Tracing: Attach trace_id to unlock -> decrypt -> operation -> re-encrypt. Metrics: Track failed_unlock_attempts, weak_passwords_count, and reused_passwords_count."
        }
      },
      {
        id: "1.5",
        level: 1,
        number: 5,
        title: "Log File Analyzer & Anomaly Reporter",
        type: "independent",
        fullNonCodeGuide: true,
        difficulty: "Intermediate",
        estimatedHours: 9,
        techStack: ["Python", "re", "collections", "json", "pytest"],
        concepts: ["Streaming File Processing", "Regex Parsing", "Time-Window Aggregation", "Observability Basics"],
        problemStatement: "Production servers generate gigabytes of logs. When an outage happens, engineers need to quickly find error spikes, slow endpoints, and suspicious IP addresses. Build a streaming CLI log analyzer that parses server logs without loading the whole file into RAM and outputs a structured health report.",
        requirements: [
          "Parse standard web/app log lines (timestamp, level/status, endpoint, latency, IP) using regex.",
          "Stream files line-by-line so multi-GB files use constant memory (O(1) memory for reading).",
          "Compute top error endpoints, status code distribution, and p95/average latency.",
          "Detect anomalies: IPs with > N failed requests in a 1-minute window or sudden 5xx spikes.",
          "Export the final report to both terminal summary and JSON."
        ],
        tasks: [
          "Define sample log format & write a log generator for testing",
          "Build regex parser with graceful handling of malformed lines",
          "Implement streaming line-by-line aggregator",
          "Implement sliding-window anomaly detector",
          "Compute latency percentiles & top-N error routes",
          "Write pytest tests with synthetic normal & spike logs",
          "Write README & push to GitHub"
        ],
        guidance: {
          problemUnderstanding: "If a log file is 5GB and your laptop has 8GB RAM, `file.read()` will crash your program. Production log tools process files as a stream (one line at a time) and maintain compact counters in memory.",
          thinkingBeforeCoding: "Real-world logs are messy: some lines won't match your regex (stack traces, blank lines). Never let 1 malformed line crash an analysis of 1,000,000 lines — count malformed lines and skip them safely.",
          taskBreakdown: [
            "Step 1: Create a small synthetic log generator script to produce realistic test logs with normal traffic + an error spike.",
            "Step 2: Build a LineParser using compiled regex (`re.compile`) for speed.",
            "Step 3: Build a MetricsAggregator using `collections.Counter` and `defaultdict`.",
            "Step 4: Build a 1-minute bucket anomaly detector for 5xx spikes and brute-force IPs.",
            "Step 5: Format output as terminal report + JSON export."
          ],
          architecture: "Streaming Pipeline: [Log File Stream] -> [LineParser (Regex)] -> [Aggregator + Anomaly Detector] -> [Report Formatter (CLI / JSON)].",
          dataAndApiDesign: "Parsed Event: `{ 'ts': datetime, 'ip': str, 'method': str, 'path': str, 'status': int, 'latency_ms': float }`. Report JSON: `{ 'total_lines': int, 'malformed': int, 'error_rate': float, 'p95_latency': float, 'anomalies': [...] }`.",
          logicFlow: "Streaming Loop: For each line in file -> match regex -> if no match, increment `malformed_count` and continue -> update status counter, endpoint latency list (or histogram), and minute-bucket error counts -> after EOF, compute p95 and flag buckets exceeding threshold.",
          testingAndDebugging: "Test empty log file, 100% malformed lines, exact threshold boundary for anomalies, and verify memory stays flat on a 100k-line generated file.",
          deploymentAndCareer: "Document your streaming design and memory benchmark in README.md.",
          folderStructure: "log_analyzer/ -> cli.py, parser.py (compiled regex), aggregator.py (streaming counters + p95), detector.py (1-min spike & IP anomaly rules), exceptions.py, telemetry.py, tests/",
          observabilityAndResilience: "Logging: Log file open, malformed line warnings (sampled), and anomaly alerts. Exceptions: Handle FileNotFoundError, UnicodeDecodeError (use errors='replace'), and malformed lines safely so 1 bad line never stops 1M lines. Tracing: Track stream_id across parse -> aggregate -> detect -> export. Metrics: Output lines_processed, malformed_lines, error_rate, p95_latency_ms, and anomalies_detected."
        }
      },
      {
        id: "1.6",
        level: 1,
        number: 6,
        title: "Resilient API & File Fetcher with Retries & Circuit Breaker",
        type: "independent",
        fullNonCodeGuide: true,
        difficulty: "Intermediate",
        estimatedHours: 10,
        techStack: ["Python", "urllib / httpx", "logging", "time", "pytest"],
        concepts: ["Custom Exceptions", "Exponential Backoff + Jitter", "Circuit Breaker State Machine", "Latency Metrics"],
        problemStatement: "External services fail, hang, or return transient 503 errors. Build a resilient fetcher CLI that wraps unreliable HTTP/file calls with timeouts, custom exception hierarchies, exponential backoff retries, and a Circuit Breaker that stops hammering a dead service.",
        requirements: [
          "Define custom domain exceptions (`TransientError`, `PermanentError`, `CircuitOpenError`).",
          "Implement exponential backoff with random jitter for transient failures only (never retry 404/400!).",
          "Implement a 3-state Circuit Breaker (`CLOSED` -> `OPEN` -> `HALF_OPEN`).",
          "Emit structured JSON logs with `trace_id`, `attempt`, `latency_ms`, and `state`.",
          "Track and print summary metrics: total calls, retries, circuit trips, and p95 latency."
        ],
        tasks: [
          "Design custom exception hierarchy (Transient vs Permanent)",
          "Build simulated flaky server/target for offline testing",
          "Implement retry engine with exponential backoff + jitter",
          "Implement Circuit Breaker state machine",
          "Add structured JSON logger & latency/error metrics",
          "Write pytest tests for state transitions & retry limits"
        ],
        guidance: {
          problemUnderstanding: "In production, a naive `while True: try` retry loop can DDOS a struggling dependency (retry storm). Engineers distinguish *transient* failures (timeouts, 503) from *permanent* failures (400, 404) and use Circuit Breakers to fail fast when an upstream is down.",
          thinkingBeforeCoding: "Model the Circuit Breaker as a pure state machine first: CLOSED (normal) -> after N consecutive failures -> OPEN (reject immediately for cooldown seconds) -> after cooldown -> HALF_OPEN (allow 1 probe; success closes, failure re-opens).",
          taskBreakdown: [
            "Step 1: Create `exceptions.py` separating `RetryableError` from `NonRetryableError`.",
            "Step 2: Build a `MetricsCollector` class (counters + latency list).",
            "Step 3: Build `CircuitBreaker` class with `allow_request()`, `record_success()`, `record_failure()`.",
            "Step 4: Build `RetryExecutor` that generates a `trace_id` per logical call and logs every attempt.",
            "Step 5: Test against a mock flaky function that fails 3 times then succeeds."
          ],
          architecture: "[CLI / Caller] -> [Trace Context (trace_id)] -> [CircuitBreaker] -> [RetryEngine (Backoff+Jitter)] -> [Target] + [Structured Logger & Metrics].",
          dataAndApiDesign: "Log Event: `{ 'ts': ..., 'trace_id': 'tr_8a2f', 'level': 'WARN', 'attempt': 2, 'delay_ms': 420, 'circuit': 'CLOSED', 'error': 'Timeout' }`.",
          logicFlow: "Call arrives -> Generate `trace_id` -> Check `breaker.allow_request()` -> If OPEN, increment `rejected_count`, log & raise `CircuitOpenError` -> Else attempt call with timer -> On `RetryableError`, sleep `base * 2^attempt + jitter` and retry -> On `NonRetryableError`, fail immediately without retry.",
          testingAndDebugging: "Test with deterministic fake clock (`monkeypatch` on `time.sleep` / `time.monotonic`) so tests run in milliseconds instead of waiting real seconds.",
          deploymentAndCareer: "Draw the `CLOSED -> OPEN -> HALF_OPEN` state diagram in your README. This is a top backend interview topic.",
          folderStructure: "resilient_fetcher/ -> cli.py, exceptions.py (RetryableError, PermanentError, CircuitOpenError), breaker.py (CLOSED/OPEN/HALF_OPEN), retry.py (backoff + jitter), telemetry.py, tests/",
          observabilityAndResilience: "Logging: Emit structured JSON logs per attempt with trace_id, attempt_num, delay_ms, circuit_state, and error_type. Exceptions: Strictly separate RetryableError (503, Timeout) from PermanentError (400, 404). Tracing: One trace_id spans all retry attempts of a logical request. Metrics: Track total_calls, retry_count, circuit_trips, rejected_by_open_circuit, and p95_latency_ms."
        }
      },
      {
        id: "1.7",
        level: 1,
        number: 7,
        title: "In-Memory TTL Cache & LRU Eviction Engine",
        type: "independent",
        fullNonCodeGuide: true,
        difficulty: "Intermediate",
        estimatedHours: 10,
        techStack: ["Python", "collections.OrderedDict", "time", "logging", "pytest"],
        concepts: ["Caching Intuition", "LRU Eviction", "TTL Expiration", "Hit/Miss Ratio Metrics"],
        problemStatement: "Repeatedly computing expensive operations or reading slow files wastes CPU and time. Build an in-memory key-value cache engine supporting max capacity (LRU eviction), Time-To-Live (TTL) expiration, hit/miss observability metrics, and trace timing.",
        requirements: [
          "Support `get(key)`, `set(key, value, ttl_seconds)`, and `delete(key)` in O(1) average time.",
          "Evict the Least Recently Used (LRU) item when capacity is full.",
          "Expire stale keys lazily on `get` (and optionally via `cleanup()`).",
          "Emit structured logs for evictions and expirations.",
          "Track metrics: `hits`, `misses`, `evictions`, `expirations`, and `hit_ratio`."
        ],
        tasks: [
          "Sketch O(1) LRU + TTL data structure design",
          "Implement CacheEntry (value + expires_at timestamp)",
          "Implement O(1) get/set/evict using OrderedDict",
          "Add observability metrics (hit_ratio, eviction count, lookup_us)",
          "Wrap a slow simulated DB function with `@cached(ttl=5)`",
          "Write pytest tests for capacity eviction, TTL expiry & hit ratio"
        ],
        guidance: {
          problemUnderstanding: "Caches trade memory for speed. Every production system (Redis, CDN, CPU L1 cache) needs two rules: 1) What to drop when full (Eviction: LRU) and 2) How long data stays fresh (Expiration: TTL).",
          thinkingBeforeCoding: "Never use `time.time()` (wall clock) for TTL math because system clocks can jump backwards (NTP sync). Always use `time.monotonic()` for elapsed durations!",
          taskBreakdown: [
            "Step 1: Define `CacheEntry(value, expires_at)`.",
            "Step 2: Use `OrderedDict`: on `get`, if expired -> delete & count miss; else `move_to_end(key)` & count hit.",
            "Step 3: On `set`, if key exists update & move to end; if at capacity, `popitem(last=False)` & count eviction.",
            "Step 4: Build a `stats()` method returning hit rate `%`.",
            "Step 5: Log `CACHE_HIT`, `CACHE_MISS`, `CACHE_EVICT` with trace_id."
          ],
          architecture: "[Caller] -> [Cache Decorator / Engine] -> (HIT: return in <1ms) | (MISS: call Slow Source -> store with TTL -> return) -> [Metrics & Logger].",
          dataAndApiDesign: "Stats Output: `{ 'size': 100, 'capacity': 100, 'hits': 850, 'misses': 150, 'hit_ratio': 0.85, 'evictions': 42 }`.",
          logicFlow: "Get(k): Start timer -> Check `k in store` -> If missing, `misses += 1`, log MISS, return None -> Check `monotonic() > entry.expires_at` -> If expired, delete `k`, `expirations += 1`, `misses += 1`, return None -> Else `move_to_end(k)`, `hits += 1`, return `entry.value`.",
          testingAndDebugging: "Test `capacity=2` with 3 inserts (verify oldest unused key evicted), test accessing key 1 before inserting key 3 (verify key 2 evicted instead!), and mock `time.monotonic` for TTL.",
          deploymentAndCareer: "Explain how this exact mental model scales up to Redis in Level 5.",
          folderStructure: "ttl_cache/ -> cache.py (OrderedDict + monotonic TTL), decorator.py (@cached), exceptions.py (InvalidCapacityError), telemetry.py, tests/",
          observabilityAndResilience: "Logging: Log CACHE_HIT, CACHE_MISS, CACHE_EVICT, and CACHE_EXPIRE with key hash and trace_id. Exceptions: Validate capacity > 0 and ttl >= 0 with clear custom exceptions. Tracing: Record lookup_us span duration on every get/set. Metrics: Track hits, misses, evictions, expirations, and hit_ratio (hits / (hits + misses))."
        }
      },
      {
        id: "1.8",
        level: 1,
        number: 8,
        title: "Task Queue Worker Simulator with Dead-Letter Queue",
        type: "independent",
        fullNonCodeGuide: true,
        difficulty: "Intermediate",
        estimatedHours: 11,
        techStack: ["Python", "collections.deque", "json", "uuid", "logging", "pytest"],
        concepts: ["Producer-Consumer Pattern", "Correlation/Trace IDs", "Idempotency Keys", "Dead-Letter Queue (DLQ)"],
        problemStatement: "When a user triggers a slow job (sending emails, generating PDFs), you shouldn't block their screen. Build a local Producer-Consumer Task Queue engine with job persistence, retries, idempotency deduplication, end-to-end trace IDs, and a Dead-Letter Queue for poison-pill jobs.",
        requirements: [
          "Enqueue jobs with `job_id`, `trace_id`, `idempotency_key`, `payload`, and `max_retries`.",
          "Reject duplicate submissions sharing the same `idempotency_key`.",
          "Process jobs in a worker loop; retry failed jobs up to `max_retries`.",
          "Move permanently failing jobs ('poison pills') to a Dead-Letter Queue (`dlq.json`) with error reason.",
          "Trace every job lifecycle event (`ENQUEUED -> STARTED -> RETRIED -> COMPLETED/DLQ`) using `trace_id`."
        ],
        tasks: [
          "Design Job envelope schema & state transitions",
          "Implement Queue + Idempotency registry",
          "Implement Worker loop with exception isolation (one bad job never crashes worker)",
          "Implement Dead-Letter Queue & replay command",
          "Emit correlated trace logs & queue metrics (depth, success_rate, avg_duration)",
          "Write pytest tests for duplicate keys, retries & DLQ routing"
        ],
        guidance: {
          problemUnderstanding: "A single unhandled exception inside a worker loop must NEVER kill the whole worker process. Instead, catch exceptions per-job, log the stack trace with the job's `trace_id`, retry if attempts remain, or isolate it in the DLQ.",
          thinkingBeforeCoding: "Notice how `trace_id` connects the Producer ('user clicked button') to the Consumer ('worker finished 5 seconds later'). Without `trace_id`, debugging async systems is nearly impossible.",
          taskBreakdown: [
            "Step 1: Define `Job` dataclass with `id`, `trace_id`, `idempotency_key`, `attempts`, `status`.",
            "Step 2: Build `JobQueue` supporting `enqueue`, `dequeue`, and `send_to_dlq`.",
            "Step 3: Build `Worker` that wraps handler execution in `try/except` + duration timer.",
            "Step 4: Add a `replay-dlq` command to re-enqueue fixed jobs.",
            "Step 5: Print queue health metrics."
          ],
          architecture: "[Producer CLI] --(Job + trace_id)--> [Main Queue (deque/JSON)] --> [Worker Loop (try/except + timer)] --(fail > max)--> [DLQ].",
          dataAndApiDesign: "Job JSON: `{ 'id': 'job_1', 'trace_id': 'tr_99', 'idempotency_key': 'inv_42', 'attempts': 1, 'max_retries': 3, 'status': 'PENDING' }`.",
          logicFlow: "Worker Step: Pop job -> Log `STARTED` with `trace_id` -> Start timer -> Run handler -> If success: mark COMPLETED, record duration metric -> If exception: `attempts += 1`; if `attempts < max_retries`, re-enqueue with backoff; else move to DLQ with error traceback.",
          testingAndDebugging: "Test a poison-pill job that always raises `ValueError`—verify it retries N times and lands in DLQ while subsequent valid jobs still succeed.",
          deploymentAndCareer: "This is the exact architecture behind Celery, RabbitMQ, and AWS SQS!",
          folderStructure: "task_queue/ -> cli.py, models.py (Job dataclass), queue_store.py (main + DLQ + idempotency set), worker.py (isolated execution loop), exceptions.py, telemetry.py, tests/",
          observabilityAndResilience: "Logging: Correlate every log from ENQUEUED -> STARTED -> RETRIED -> COMPLETED/DLQ via trace_id. Exceptions: Wrap each job handler in try/except so poison-pill exceptions route to DLQ without crashing the worker. Tracing: Propagate trace_id from producer into worker span. Metrics: Track queue_depth, jobs_completed, retries_total, dlq_count, and avg_job_duration_ms."
        }
      },
      {
        id: "1.9",
        level: 1,
        number: 9,
        title: "Token-Bucket Rate Limiter & Audit Logger CLI",
        type: "independent",
        fullNonCodeGuide: true,
        difficulty: "Intermediate",
        estimatedHours: 10,
        techStack: ["Python", "time", "json", "logging", "pytest"],
        concepts: ["Token Bucket Algorithm", "Per-Tenant Quotas", "Custom Exceptions", "Audit Trails & Metrics"],
        problemStatement: "One noisy user sending 10,000 requests/second can take down a shared service for everyone. Build a Token-Bucket Rate Limiter engine supporting per-user tiers (Free vs Pro), structured audit logging of blocked requests, and real-time allow/deny metrics.",
        requirements: [
          "Implement the Token Bucket algorithm (`capacity`, `refill_rate_per_sec`) using monotonic time.",
          "Support multiple client tiers (e.g., Free: 5 burst / 1 per sec; Pro: 20 burst / 5 per sec).",
          "Raise a structured `RateLimitExceeded(retry_after_seconds)` exception when tokens < 1.",
          "Write an immutable JSONL audit log for every rejected request (`ts`, `user_id`, `tier`, `retry_after`).",
          "Compute per-user and global metrics: `allowed_count`, `blocked_count`, `block_rate`."
        ],
        tasks: [
          "Understand Token Bucket math (continuous refill on demand)",
          "Implement `BucketState` per user_id",
          "Implement `allow_request(user_id)` & `RateLimitExceeded` exception",
          "Add JSONL audit logger for security/abuse tracking",
          "Build CLI simulator to burst-test Free vs Pro users",
          "Write pytest tests with mocked time for refill accuracy"
        ],
        guidance: {
          problemUnderstanding: "You don't need a background thread adding tokens every second! Instead, calculate how many tokens *would* have accumulated since `last_refill_time` lazily whenever a request arrives: `tokens = min(capacity, tokens + elapsed * refill_rate)`.",
          thinkingBeforeCoding: "Separating the rate-limit decision (`allow_request`) from the action (`raise RateLimitExceeded`) lets you reuse this exact engine inside FastAPI middleware in Level 3 and Level 5.",
          taskBreakdown: [
            "Step 1: Define `TierConfig(capacity, refill_rate)`.",
            "Step 2: Define `TokenBucketLimiter` holding `buckets[user_id]`.",
            "Step 3: On request: compute elapsed time -> refill tokens -> if `tokens >= 1`, decrement 1 & return True; else compute `wait = (1 - tokens) / refill_rate`, log audit event, raise `RateLimitExceeded(wait)`.",
            "Step 4: Track allowed/blocked counters per tier.",
            "Step 5: Simulate a burst of 15 requests and inspect metrics."
          ],
          architecture: "[Incoming Request (user_id)] -> [TokenBucketLimiter] -> (Tokens >= 1: Allow + Metric) | (Tokens < 1: Audit Log + Raise RateLimitExceeded).",
          dataAndApiDesign: "Audit Line (JSONL): `{ 'ts': '2026-11-26T20:00:00Z', 'event': 'RATE_LIMIT_BLOCK', 'user_id': 'u_12', 'tier': 'free', 'retry_after_s': 0.85 }`.",
          logicFlow: "Check: `now = monotonic()` -> `elapsed = now - bucket.last_ts` -> `bucket.tokens = min(cap, bucket.tokens + elapsed * rate)` -> `bucket.last_ts = now` -> if `bucket.tokens >= 1`: `bucket.tokens -= 1`; return Allowed -> else: log + raise.",
          testingAndDebugging: "Verify burst capacity (5 immediate requests succeed, 6th fails), then advance mock clock by 1.0s and verify 1 more request succeeds.",
          deploymentAndCareer: "This is the exact algorithm used by Stripe, AWS API Gateway, and Nginx.",
          folderStructure: "rate_limiter/ -> cli.py, limiter.py (TokenBucket per user), tiers.py (Free/Pro configs), audit.py (JSONL security log), exceptions.py (RateLimitExceeded), telemetry.py, tests/",
          observabilityAndResilience: "Logging: Write immutable JSONL audit events for every blocked request (ts, trace_id, user_id, tier, retry_after). Exceptions: Raise RateLimitExceeded(retry_after_seconds) with clear metadata for callers. Tracing: Tag each check with trace_id and remaining_tokens. Metrics: Track allowed_total, blocked_total, and block_rate per tier."
        }
      },
      {
        id: "1.10",
        level: 1,
        number: 10,
        title: "Mini Observability & Health-Check Monitor",
        type: "independent",
        fullNonCodeGuide: true,
        difficulty: "Intermediate",
        estimatedHours: 12,
        techStack: ["Python", "signal", "json", "logging", "time", "pytest"],
        concepts: ["Three Pillars (Logs, Metrics, Traces)", "Health Probes", "Alert Thresholds", "Graceful Shutdown"],
        problemStatement: "Combine everything you learned in Level 1 into a Mini Observability & Health Monitor. Monitor a set of local simulated services/checks, emit correlated Logs + Traces + Metrics (p50/p95 latency, error rate), trigger alerts when SLO thresholds break, and shut down cleanly on Ctrl+C.",
        requirements: [
          "Run periodic health checks against multiple targets (disk, local files, simulated services) with timeouts.",
          "Generate a unique `trace_id` per check cycle and `span_id` per target check.",
          "Collect Metrics: total checks, failures, and p50/p95 latency histograms.",
          "Trigger structured Alert events when error rate > 20% or p95 latency > threshold.",
          "Handle `SIGINT` / `SIGTERM` gracefully so in-flight checks finish and final metrics are flushed to disk."
        ],
        tasks: [
          "Design unified Telemetry model (Log + Span + Metric)",
          "Build TraceContext & Span timer context manager",
          "Implement HealthCheck runner with timeout & exception isolation",
          "Implement SLO Alert Evaluator (error rate & p95 thresholds)",
          "Add SIGINT/SIGTERM graceful shutdown handler",
          "Write pytest tests for alert firing, span timing & clean shutdown"
        ],
        guidance: {
          problemUnderstanding: "This capstone for Level 1 unifies the Three Pillars of Observability: Logs (discrete events), Metrics (aggregated numbers like p95 & error %), and Traces (timing breakdown of a request across steps).",
          thinkingBeforeCoding: "Use a Python context manager (`with trace_span('check_db'):`) to automatically measure duration and catch/log exceptions without duplicating `start = monotonic()` everywhere.",
          taskBreakdown: [
            "Step 1: Build `Span` context manager that records `trace_id`, `span_id`, `duration_ms`, `status`.",
            "Step 2: Build `MetricsRegistry` with `inc_counter` and `observe_latency` (computing p50/p95).",
            "Step 3: Build `AlertEvaluator` checking SLO rules after each cycle.",
            "Step 4: Register `signal.signal(SIGINT, ...)` flag so the main loop finishes the current cycle and writes `final_report.json` before exiting.",
            "Step 5: Run a 10-cycle simulation with 1 failing target and inspect the generated telemetry."
          ],
          architecture: "[Monitor Loop] -> [TraceContext] -> [Health Checks (Span Timers + Try/Except)] -> [MetricsRegistry + AlertEvaluator] -> [JSON Telemetry Output].",
          dataAndApiDesign: "Span JSON: `{ 'trace_id': 'tr_01', 'span_id': 'sp_db', 'duration_ms': 14.2, 'ok': true }`. Report: `{ 'checks': 50, 'error_rate': 0.04, 'p95_ms': 48.5, 'alerts': [] }`.",
          logicFlow: "Cycle: Start root trace -> For each target, enter `Span` -> Run check with timeout -> Catch any exception, mark span `ok=false`, log error -> Record latency in `MetricsRegistry` -> Evaluate SLO alerts -> Check shutdown flag.",
          testingAndDebugging: "Test an injected slow target (verify p95 alert fires), a crashing target (verify other targets still run!), and graceful shutdown flag.",
          deploymentAndCareer: "Level 1 Complete! You now have real engineering intuition for Logic, Exceptions, Logging, Tracing, Metrics, Caching, Queues, Rate Limiting, and Circuit Breakers. Share a LinkedIn post showcasing your 10-project foundation!",
          folderStructure: "obs_monitor/ -> cli.py, tracer.py (Span context manager), metrics.py (counters + p50/p95 histograms), checker.py (timeout health probes), alerts.py (SLO rules), main.py (SIGINT graceful shutdown), tests/",
          observabilityAndResilience: "Logging: Unified JSON telemetry stream linking logs to trace_id and span_id. Exceptions: Isolate per-target check timeouts and crashes so one failing target never stops other health checks. Tracing: Root trace_id per cycle + child span_id per target check. Metrics: Compute check_total, error_rate, p50_ms, p95_ms, and alert_fired_count; flush final report cleanly on SIGINT."
        }
      }
    ]
  },
  {
    id: 2,
    title: "SQL, Relational Database Design & Data Modeling",
    shortTitle: "SQL & Databases",
    badge: "L2",
    accent: "#0EA5E9",
    objectives: [
      "Design normalized relational schemas (1NF, 2NF, 3NF) with proper primary/foreign keys and constraints.",
      "Write complex SQL queries: JOINs, GROUP BY, CTEs, subqueries, and window functions.",
      "Understand B-Tree indexes, query plans (`EXPLAIN ANALYZE`), and ACID transactions.",
      "Connect Python applications to PostgreSQL/SQLite cleanly without SQL injection."
    ],
    technologies: ["PostgreSQL / SQLite", "SQL", "psycopg / sqlite3", "SQLAlchemy", "Alembic", "pytest"],
    systemDesignFocus: "Relational modeling, indexing strategies, transaction isolation, preventing N+1 queries.",
    productionFocus: "Parameterized queries (SQL injection prevention), connection pooling, database migrations, transaction rollbacks.",
    projects: [
      {
        id: "2.1",
        level: 2,
        number: 1,
        title: "Library & Inventory Management Database Engine",
        type: "guided",
        difficulty: "Beginner",
        estimatedHours: 10,
        techStack: ["Python", "SQLite / PostgreSQL", "SQL", "pytest"],
        concepts: ["Normalization (3NF)", "Foreign Keys", "ACID Transactions", "Indexes", "Parameterized Queries"],
        problemStatement: "Spreadsheets and flat JSON files break down when multiple entities relate to each other (Books, Authors, Members, Loans) and concurrent updates happen. Build a relational database-backed Library Engine supporting borrowing, returning, overdue tracking, and full-text search.",
        requirements: [
          "Design normalized tables for `books`, `members`, and `loans` with foreign key constraints.",
          "Prevent borrowing a book when available copies == 0 using an atomic database transaction.",
          "Add indexes on ISBN, member email, and loan due dates.",
          "Implement overdue reports using SQL JOINs and date comparisons.",
          "Provide a clean Python repository layer using parameterized SQL."
        ],
        tasks: [
          "Draw ER diagram (Entities, Relationships, Cardinality)",
          "Write SQL schema (`schema.sql`) with constraints & indexes",
          "Build Python DB connection & migration runner",
          "Implement atomic borrow/return transactions",
          "Write analytical queries (top borrowed books, overdue members)",
          "Test race-like double-borrow & rollback scenarios",
          "Push to GitHub with ER diagram in README"
        ],
        guidance: {
          problemUnderstanding: "In Level 1 we stored data in JSON. What happens if 10,000 books exist and you want to find all overdue loans for a specific author? Or two people try to borrow the last copy simultaneously? Relational databases solve querying speed (indexes) and data integrity (constraints + transactions).",
          thinkingBeforeCoding: "Design your schema BEFORE writing Python. Ask: Is a book-to-loan relationship 1-to-many? Should `available_copies` be checked inside the same transaction that inserts the `loan` row? Yes! Otherwise two requests could both see `available_copies = 1` and create two loans.",
          taskBreakdown: [
            "Step 1: Sketch ER diagram: `books` (1) --< `loans` >-- (1) `members`.",
            "Step 2: Write `CREATE TABLE` statements with `CHECK (available_copies >= 0)`.",
            "Step 3: Build a `Database` wrapper that manages connections and context-managed transactions.",
            "Step 4: Implement `Repository` methods with parameterized `?` or `%s` placeholders (never f-strings!).",
            "Step 5: Verify `EXPLAIN QUERY PLAN` uses your indexes."
          ],
          architecture: "Repository Pattern: [CLI / App] -> [LibraryService] -> [BookRepository / LoanRepository] -> [SQLite/PostgreSQL].",
          dataAndApiDesign: "Tables: `books(id, isbn UNIQUE, title, author, total_copies, available_copies)`, `members(id, name, email UNIQUE)`, `loans(id, book_id FK, member_id FK, borrowed_at, due_at, returned_at)`.",
          logicFlow: "Borrow Transaction: BEGIN -> SELECT available_copies FROM books WHERE id = ? -> if <= 0, ROLLBACK & raise OutOfStock -> UPDATE books SET available_copies = available_copies - 1 -> INSERT INTO loans -> COMMIT.",
          testingAndDebugging: "Test borrowing when 0 copies left (must fail and not go negative), returning twice (idempotency check), and SQL injection attempt in search string.",
          deploymentAndCareer: "Include your Mermaid ER diagram in the README."
        }
      },
      {
        id: "2.2",
        level: 2,
        number: 2,
        title: "E-Commerce Order & Payment Ledger System",
        type: "independent",
        difficulty: "Intermediate",
        estimatedHours: 12,
        techStack: ["PostgreSQL", "SQL", "Python", "SQLAlchemy Core"],
        concepts: ["Immutable Ledger Pattern", "Decimal Precision", "Transactions", "Composite Indexes"],
        problemStatement: "Build a backend data engine for an e-commerce store that manages products, shopping carts, orders, and an immutable payment ledger where every balance change is recorded as an append-only transaction.",
        requirements: [
          "Model products, orders, order_items, and payment_ledger tables.",
          "Never use floating-point numbers for money — use `NUMERIC/DECIMAL` or integer cents.",
          "Place an order atomically: verify stock, deduct inventory, create order, and insert ledger entry.",
          "Support partial or full refunds via compensating ledger entries (never UPDATE/DELETE past ledger rows)."
        ],
        tasks: [
          "Design ER diagram with immutable ledger table",
          "Set up PostgreSQL schema & constraints",
          "Implement atomic checkout transaction",
          "Implement refund compensating transaction",
          "Write revenue & cohort SQL reports",
          "Write integration tests for failed payments & rollbacks"
        ],
        understandingGuide: {
          whyItMatters: "Financial systems never overwrite history. If a customer pays \\$50 and gets a \\$20 refund, overwriting the row to \\$30 destroys the audit trail.",
          coreIntuition: "Use an append-only ledger: every money movement is a new immutable row (+5000 cents, -2000 cents), and the current balance is the SUM of ledger entries.",
          architectureHint: "Wrap inventory deduction + order creation + ledger insert inside a single ACID transaction so partial failures roll back completely.",
          watchOutFor: "Floating-point math (`0.1 + 0.2 !== 0.3`)! Always store money as integer cents (`BIGINT`) or `DECIMAL(12, 2)`."
        }
      },
      {
        id: "2.3",
        level: 2,
        number: 3,
        title: "Hospital Appointment & Scheduling Schema",
        type: "independent",
        difficulty: "Intermediate",
        estimatedHours: 10,
        techStack: ["PostgreSQL", "SQL", "Python", "Alembic"],
        concepts: ["Time-Range Overlap Prevention", "Database Migrations", "Soft Deletes", "Exclusion Constraints"],
        problemStatement: "Build a scheduling database system for doctors and patients that guarantees no double-booked time slots for any doctor, handles cancellations, and tracks schema evolution using migrations.",
        requirements: [
          "Model doctors, patients, schedules, and appointments.",
          "Prevent overlapping appointments for the same doctor at the database level.",
          "Manage schema changes cleanly using Alembic migrations.",
          "Query available slots for a given doctor and date."
        ],
        tasks: [
          "Design schema with time-slot constraints",
          "Initialize Alembic and create initial migration",
          "Implement overlap detection & booking logic",
          "Add soft-delete/cancellation status & migration v2",
          "Write tests for overlapping & boundary slots"
        ],
        understandingGuide: {
          whyItMatters: "Double-booking bugs happen when two users check availability at the exact same millisecond before either inserts a row.",
          coreIntuition: "Application-level `if` checks are not enough under concurrency—the database itself must enforce time-range uniqueness using constraints or locks.",
          architectureHint: "Model doctor availability windows separately from booked appointments, and manage every schema evolution through Alembic migration scripts.",
          watchOutFor: "Boundary overlaps (e.g., 10:00–10:30 vs 10:30–11:00 should be allowed, while 10:15–10:45 must be rejected) and timezone consistency (store UTC)."
        }
      },
      {
        id: "2.4",
        level: 2,
        number: 4,
        title: "Student Gradebook & Analytics Query Engine",
        type: "independent",
        difficulty: "Intermediate",
        estimatedHours: 10,
        techStack: ["PostgreSQL / SQLite", "SQL Window Functions", "Python", "pytest"],
        concepts: ["Window Functions (RANK, DENSE_RANK, AVG OVER)", "CTEs", "Query Optimization", "EXPLAIN ANALYZE"],
        problemStatement: "Build an academic analytics engine that ingests student scores across courses and semesters and computes rankings, percentiles, GPA trends, and at-risk student alerts using advanced SQL.",
        requirements: [
          "Model students, courses, enrollments, and assessments.",
          "Use CTEs and Window Functions (`RANK()`, `LAG()`, `AVG() OVER`) for analytics.",
          "Benchmark slow vs indexed queries using `EXPLAIN ANALYZE`.",
          "Export semester transcript reports."
        ],
        tasks: [
          "Design schema & seed 10,000+ synthetic grade records",
          "Write CTE & window function analytical queries",
          "Benchmark queries before and after indexing",
          "Build Python CLI/service to run reports",
          "Document query plan improvements in README"
        ],
        understandingGuide: {
          whyItMatters: "Real backend engineers often need to compute rankings, moving averages, and percentiles directly in SQL instead of loading 100k rows into Python.",
          coreIntuition: "Window Functions (`OVER (PARTITION BY ... ORDER BY ...)`) let you compute group-level rankings and trends without collapsing rows like `GROUP BY` does.",
          architectureHint: "Use CTEs (`WITH ... AS`) to break complex multi-step analytics into readable, testable SQL stages.",
          watchOutFor: "Running `EXPLAIN ANALYZE` on 10 rows misleads you—seed 10,000+ synthetic rows so you actually see sequential scans vs index scans."
        }
      },
      {
        id: "2.5",
        level: 2,
        number: 5,
        title: "Multi-Tenant SaaS Billing & Usage Tracker",
        type: "independent",
        difficulty: "Intermediate",
        estimatedHours: 12,
        techStack: ["PostgreSQL", "SQLAlchemy", "Alembic", "Python"],
        concepts: ["Multi-Tenancy", "Row-Level Isolation", "Usage Metering", "Aggregation Rollups"],
        problemStatement: "Build the database layer for a multi-tenant SaaS product where multiple organizations share the same database while keeping tenant data strictly isolated, tracking API usage events and generating monthly invoices.",
        requirements: [
          "Model organizations (tenants), users, plans, usage_events, and invoices.",
          "Enforce `tenant_id` isolation across all queries.",
          "Aggregate millions of usage events into monthly billing summaries.",
          "Implement quota enforcement checks per plan tier."
        ],
        tasks: [
          "Design multi-tenant schema with composite keys",
          "Build tenant-scoped repository pattern",
          "Implement usage ingestion & monthly rollup query",
          "Implement plan quota check logic",
          "Write cross-tenant isolation tests"
        ],
        understandingGuide: {
          whyItMatters: "Almost every B2B SaaS product is multi-tenant: one database serving hundreds of companies where a single missing `WHERE tenant_id = ?` causes a data breach.",
          coreIntuition: "Centralize tenant filtering in a Repository/Session layer rather than trusting every developer to remember `tenant_id` in every query.",
          architectureHint: "Separate high-frequency raw `usage_events` ingestion from periodic monthly rollup summaries used for invoicing.",
          watchOutFor: "Cross-tenant leaks in JOINs or aggregations—always write automated tests that query as Tenant B to verify Tenant A's data is invisible."
        }
      }
    ]
  },
  {
    id: 3,
    title: "REST APIs, FastAPI, Authentication & Backend Engineering",
    shortTitle: "REST APIs & Auth",
    badge: "L3",
    accent: "#10B981",
    objectives: [
      "Design clean RESTful APIs with proper HTTP methods, status codes, pagination, and OpenAPI docs.",
      "Implement secure authentication (hashed passwords + JWT access/refresh tokens) and Role-Based Access Control (RBAC).",
      "Validate all inputs/outputs strictly with Pydantic schemas.",
      "Write automated API integration tests using `TestClient` / `httpx`."
    ],
    technologies: ["FastAPI", "Pydantic v2", "SQLAlchemy", "JWT / OAuth2", "bcrypt", "httpx", "pytest"],
    systemDesignFocus: "Stateless authentication, API versioning, pagination (offset vs cursor), layered backend architecture.",
    productionFocus: "Global exception handlers, request ID logging middleware, password hashing, CORS, rate-limiting basics.",
    projects: [
      {
        id: "3.1",
        level: 3,
        number: 1,
        title: "Secure Task & Project Management REST API",
        type: "guided",
        difficulty: "Intermediate",
        estimatedHours: 14,
        techStack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Pydantic", "JWT", "pytest"],
        concepts: ["REST Semantics", "JWT Auth", "Dependency Injection", "Pydantic Validation", "Middleware"],
        problemStatement: "Transition from local scripts to network-accessible web services. Build a multi-user Task & Project Management REST API where users can register, log in, and manage their own projects and tasks securely.",
        requirements: [
          "User registration and login with bcrypt password hashing and JWT bearer tokens.",
          "CRUD endpoints for Projects and Tasks with ownership checks (User A cannot edit User B's tasks).",
          "Filtering, sorting, and pagination on task list endpoints.",
          "Global error handler returning consistent JSON error responses.",
          "Request-logging middleware with latency measurement."
        ],
        tasks: [
          "Design REST endpoints & Pydantic request/response schemas",
          "Set up FastAPI app with layered folders (routers, services, models, schemas)",
          "Implement auth service (bcrypt + JWT creation/verification)",
          "Implement `get_current_user` dependency injection",
          "Build Project & Task CRUD with ownership checks & pagination",
          "Add request timing middleware & global exception handlers",
          "Write integration tests with FastAPI TestClient",
          "Push to GitHub with OpenAPI docs screenshot"
        ],
        guidance: {
          problemUnderstanding: "Unlike a CLI where one user runs commands locally, a REST API serves many users concurrently over HTTP. Every request is stateless, meaning the server forgets who you are unless you send a signed proof (JWT token) in the `Authorization: Bearer <token>` header.",
          thinkingBeforeCoding: "Never return database ORM models directly from API endpoints — you might accidentally leak `password_hash`! Always use separate Pydantic response schemas (`UserPublic`, `TaskResponse`). Also keep routers thin: routers parse HTTP, services contain business rules, repositories talk to DB.",
          taskBreakdown: [
            "Step 1: Define API contract (endpoints, HTTP verbs, status codes: 201 Created, 401 Unauthorized, 403 Forbidden, 404 Not Found).",
            "Step 2: Implement User model + `/auth/register` and `/auth/login`.",
            "Step 3: Implement JWT dependency `get_current_user`.",
            "Step 4: Implement `/projects` and `/tasks` routers with `owner_id == current_user.id` checks.",
            "Step 5: Add middleware for `X-Request-ID` and latency logging."
          ],
          architecture: "Layered API Architecture: [HTTP Client] -> [Middleware (Logging/CORS)] -> [FastAPI Routers] -> [Service Layer] -> [SQLAlchemy Repository] -> [PostgreSQL].",
          dataAndApiDesign: "Endpoints: `POST /api/v1/auth/register`, `POST /api/v1/auth/login`, `GET/POST /api/v1/projects`, `GET/PATCH/DELETE /api/v1/tasks/{id}?status=open&limit=20&offset=0`.",
          logicFlow: "Protected Request: 1) Middleware generates request_id. 2) FastAPI extracts Bearer token. 3) `get_current_user` verifies JWT signature & expiry. 4) Service fetches task and checks `task.owner_id == user.id` (else 403). 5) Return serialized Pydantic schema.",
          testingAndDebugging: "Test unauthenticated access (expect 401), cross-user access (expect 403), invalid payload (expect 422), and pagination boundaries.",
          deploymentAndCareer: "Verify Swagger UI at `/docs`. Add curl examples to your README."
        }
      },
      {
        id: "3.2",
        level: 3,
        number: 2,
        title: "URL Shortener & Click Analytics API",
        type: "independent",
        difficulty: "Intermediate",
        estimatedHours: 10,
        techStack: ["FastAPI", "PostgreSQL", "Base62", "pytest"],
        concepts: ["Base62 Encoding", "HTTP 301 vs 302 Redirects", "Collision Handling", "Click Tracking"],
        problemStatement: "Build a URL shortening service (like bit.ly) with custom aliases, expiration dates, HTTP redirects, and an analytics endpoint reporting clicks by day and referrer.",
        requirements: [
          "Shorten long URLs into 6-7 character Base62 codes or custom aliases.",
          "Redirect `GET /{code}` with proper HTTP status (302 for tracking, 404/410 if missing/expired).",
          "Record click metadata (timestamp, user-agent, referrer).",
          "Provide an authenticated analytics endpoint per short link."
        ],
        tasks: [
          "Design URL & Click tables",
          "Implement Base62 encoder & URL validation",
          "Build shorten, redirect, and analytics endpoints",
          "Handle expired links & duplicate custom aliases",
          "Write integration tests for redirects & stats"
        ],
        understandingGuide: {
          whyItMatters: "URL shorteners teach you how compact encoding, HTTP redirect semantics, and read-heavy analytics work together in a real web service.",
          coreIntuition: "Instead of generating random strings and praying for no collisions, convert an auto-incrementing integer ID into Base62 (`0-9, a-z, A-Z`) for guaranteed unique short codes.",
          architectureHint: "Separate the hot `GET /{code}` redirect path from the `POST /shorten` and `/analytics` management endpoints.",
          watchOutFor: "HTTP `301` (Permanent) gets cached by browsers, which means your server stops receiving future clicks! Use `302` (Found) when you want to count every click."
        }
      },
      {
        id: "3.3",
        level: 3,
        number: 3,
        title: "Blog & Content Publishing Platform API with RBAC",
        type: "independent",
        difficulty: "Intermediate",
        estimatedHours: 12,
        techStack: ["FastAPI", "PostgreSQL", "JWT", "RBAC", "pytest"],
        concepts: ["Role-Based Access Control", "Refresh Tokens", "Cursor Pagination", "Slug Generation"],
        problemStatement: "Build a Medium-style publishing API supporting three roles (Reader, Author, Admin), draft/published workflows, comments, and cursor-based feed pagination.",
        requirements: [
          "Implement RBAC middleware/dependencies for Reader, Author, and Admin.",
          "Support JWT access + refresh token rotation.",
          "Implement draft -> published workflow and article slug generation.",
          "Use cursor-based pagination for the public article feed."
        ],
        tasks: [
          "Design users, roles, articles, and comments schema",
          "Implement RBAC permission dependencies",
          "Implement access + refresh token endpoints",
          "Build article CRUD & cursor-paginated feed",
          "Write RBAC security tests"
        ],
        understandingGuide: {
          whyItMatters: "Production APIs need more than 'logged in vs logged out'—different roles (Reader, Author, Admin) must have strictly enforced permissions.",
          coreIntuition: "Authentication proves *who* you are (JWT); Authorization (RBAC) decides *what* you are allowed to do via reusable FastAPI dependencies.",
          architectureHint: "Use short-lived Access Tokens (15m) paired with rotatable Refresh Tokens, and use cursor pagination (`?after_id=...`) so feeds don't skip items when new posts arrive.",
          watchOutFor: "Authors editing another author's draft—RBAC role checks must be combined with resource-ownership checks."
        }
      },
      {
        id: "3.4",
        level: 3,
        number: 4,
        title: "Real-Time Expense Splitting API (Splitwise Clone)",
        type: "independent",
        difficulty: "Intermediate",
        estimatedHours: 14,
        techStack: ["FastAPI", "PostgreSQL", "Python", "pytest"],
        concepts: ["Graph Debt Simplification", "Transactional Consistency", "Group Permissions", "Audit Trails"],
        problemStatement: "Build a backend API for groups to log shared expenses (equal, exact, or percentage splits), compute net balances, and simplify debts to minimize the number of settlement transactions.",
        requirements: [
          "Create groups, invite members, and log expenses with 3 split modes.",
          "Validate that split shares always sum to the exact total amount.",
          "Implement a debt-simplification algorithm for group balances.",
          "Record settlements and maintain an immutable expense history."
        ],
        tasks: [
          "Design group, expense, and split ledger tables",
          "Implement split validation & atomic expense creation",
          "Implement minimum-transaction debt simplification algorithm",
          "Build settlement endpoint & balance summary",
          "Write thorough edge-case tests (rounding cents!)"
        ],
        understandingGuide: {
          whyItMatters: "This project combines transactional backend APIs with real algorithmic problem solving (graph debt simplification).",
          coreIntuition: "Instead of A paying B and B paying C, compute each person's net balance (`total_paid - total_owed`) and greedily match the largest debtor with the largest creditor.",
          architectureHint: "Store both the raw split breakdown (for audit history) and compute simplified settlement suggestions on demand or per group update.",
          watchOutFor: "Penny rounding errors! When splitting \\$10.00 among 3 people, `3.33 * 3 = 9.99`—your split validator must account for the remaining 1 cent deterministically."
        }
      },
      {
        id: "3.5",
        level: 3,
        number: 5,
        title: "Rate-Limited Public Weather & Geo Aggregator API",
        type: "independent",
        difficulty: "Intermediate",
        estimatedHours: 12,
        techStack: ["FastAPI", "httpx (Async)", "Tenacity", "pytest-mock"],
        concepts: ["Async HTTP Clients", "Retries & Exponential Backoff", "Rate Limiting", "Graceful Degradation"],
        problemStatement: "Build a backend aggregator API that fetches data from multiple external third-party APIs concurrently, protects itself with per-IP rate limiting, retries transient upstream failures with exponential backoff, and falls back gracefully when an upstream provider is down.",
        requirements: [
          "Call 2+ external APIs concurrently using `asyncio.gather` + `httpx.AsyncClient`.",
          "Implement retries with exponential backoff and jitter on 5xx/timeout errors.",
          "Enforce per-client rate limiting returning `429 Too Many Requests` + `Retry-After` header.",
          "Mock external HTTP calls in tests so the test suite runs offline."
        ],
        tasks: [
          "Design normalized aggregator response schema",
          "Build async HTTP client with timeouts & retries",
          "Implement sliding-window rate limiter middleware",
          "Add fallback / partial-response handling",
          "Write mocked async tests with respx/pytest-mock"
        ],
        understandingGuide: {
          whyItMatters: "Real backends rarely work in isolation; they call external APIs that can be slow, rate-limited, or completely down.",
          coreIntuition: "If you call 3 external APIs sequentially (500ms each), your endpoint takes 1.5s. Calling them concurrently with `asyncio.gather` cuts latency to ~500ms.",
          architectureHint: "Wrap upstream HTTP calls in a dedicated client with strict timeouts, exponential backoff retries, and a graceful fallback response if one provider fails.",
          watchOutFor: "Retrying non-idempotent requests blindly or omitting timeouts (a hung upstream socket can exhaust all your server workers)."
        }
      }
    ]
  },
  {
    id: 4,
    title: "Frontend Development & Full-Stack Integration",
    shortTitle: "Frontend & Full-Stack",
    badge: "L4",
    accent: "#F59E0B",
    objectives: [
      "Build responsive, accessible web interfaces with component-based architecture.",
      "Manage client-side state, loading/error states, and optimistic UI updates.",
      "Connect frontend apps to your FastAPI backends securely (JWT handling, CORS, token refresh).",
      "Debug network requests, browser state, and end-to-end user flows."
    ],
    technologies: ["HTML5 / CSS3", "TypeScript / JavaScript", "React", "Tailwind CSS", "Vite", "Fetch / Axios"],
    systemDesignFocus: "Client-server contract, CORS, auth token lifecycle in browser, optimistic UI vs server truth.",
    productionFocus: "Error boundaries, form validation, environment variables, responsive design, Lighthouse basics.",
    projects: [
      {
        id: "4.1",
        level: 4,
        number: 1,
        title: "Full-Stack Personal Finance & Budget Dashboard",
        type: "guided",
        difficulty: "Intermediate",
        estimatedHours: 14,
        techStack: ["React", "TypeScript", "Tailwind CSS", "FastAPI", "PostgreSQL"],
        concepts: ["Component Architecture", "API Client Layer", "Auth Context", "Data Visualization"],
        problemStatement: "Bring your Level 1 & Level 3 backend skills to life with a full-stack web application. Build a clean React dashboard connected to a FastAPI backend where users log in, manage transactions, view category charts, and track monthly budgets.",
        requirements: [
          "Login/Register pages with JWT storage and automatic redirect on 401.",
          "Interactive transaction table with search, category filter, and create/delete modals.",
          "Visual category breakdown chart and monthly budget progress bar.",
          "Clean loading skeletons, empty states, and toast error notifications."
        ],
        tasks: [
          "Set up React + Vite + Tailwind frontend alongside FastAPI backend",
          "Configure CORS on FastAPI for local frontend origin",
          "Build centralized API client with auth header injection",
          "Build Auth pages & protected route wrapper",
          "Build Dashboard charts, budget meter & transaction CRUD UI",
          "Test full end-to-end user flows & push to GitHub"
        ],
        guidance: {
          problemUnderstanding: "In full-stack development, the frontend and backend are two separate programs talking over HTTP JSON. The browser cannot talk directly to PostgreSQL — it must go through your FastAPI endpoints.",
          thinkingBeforeCoding: "Create a single `apiClient` module in React instead of scattering `fetch()` calls inside every component. That way, attaching the `Authorization` header and handling `401 Unauthorized` globally happens in one place.",
          taskBreakdown: [
            "Step 1: Enable `CORSMiddleware` in FastAPI for `http://localhost:5173`.",
            "Step 2: Scaffold React + Vite app and define TypeScript types matching your Pydantic schemas.",
            "Step 3: Build `AuthContext` (login, logout, current user).",
            "Step 4: Build Dashboard layout (Summary cards, Chart, Transaction table).",
            "Step 5: Connect forms with loading spinners and error banners."
          ],
          architecture: "[React SPA (Vite)] <--HTTP/JSON + JWT--> [FastAPI REST API] <--> [PostgreSQL].",
          dataAndApiDesign: "Keep TypeScript interfaces in `src/types/api.ts` 1:1 synced with FastAPI Pydantic models.",
          logicFlow: "Add Expense Flow: 1) User submits form -> 2) Button enters loading state -> 3) `POST /api/v1/expenses` with Bearer token -> 4) Backend validates & saves -> 5) Frontend updates state and re-renders budget progress bar.",
          testingAndDebugging: "Use Chrome DevTools Network tab to inspect CORS preflight (`OPTIONS`) requests, status codes, and payloads.",
          deploymentAndCareer: "Deploy frontend to Vercel/Netlify and backend to Render/Railway, or document local Docker Compose setup."
        }
      },
      {
        id: "4.2",
        level: 4,
        number: 2,
        title: "Kanban Task Board with Drag-and-Drop & Auth",
        type: "independent",
        difficulty: "Intermediate",
        estimatedHours: 14,
        techStack: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
        concepts: ["Optimistic UI Updates", "Drag-and-Drop State", "Rank Ordering", "Rollback on Error"],
        problemStatement: "Build a Trello-like Kanban board where users can create columns and cards, drag cards across columns with instant optimistic UI feedback, and persist ordering to the backend.",
        requirements: [
          "Support Backlog, In Progress, Review, and Done columns.",
          "Implement drag-and-drop reordering within and across columns.",
          "Apply optimistic UI updates (update screen immediately, rollback if API fails).",
          "Persist card positions in PostgreSQL."
        ],
        tasks: [
          "Design fractional/integer position ordering in backend",
          "Build Kanban board & card components",
          "Implement drag-and-drop with optimistic state update",
          "Handle API failure rollback gracefully",
          "Test end-to-end persistence across page reloads"
        ],
        understandingGuide: {
          whyItMatters: "Users expect instant visual feedback when dragging cards, not a 400ms freeze waiting for the database.",
          coreIntuition: "Optimistic UI updates React state immediately on drop, sends the API request in the background, and rolls back to the previous snapshot if the server returns an error.",
          architectureHint: "Use fractional/gap-based ordering (e.g., positions `1000, 2000, 3000`) so moving one card only updates 1 row instead of renumbering every card in the column.",
          watchOutFor: "Out-of-order network responses if a user drags two cards rapidly—keep state transitions clean and predictable."
        }
      },
      {
        id: "4.3",
        level: 4,
        number: 3,
        title: "Developer Snippet & Bookmark Manager",
        type: "independent",
        difficulty: "Intermediate",
        estimatedHours: 12,
        techStack: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
        concepts: ["Debounced Search", "Syntax Highlighting", "Tag Filtering", "Keyboard Shortcuts"],
        problemStatement: "Build a fast developer knowledge vault for saving code snippets and technical links with instant debounced search, tag filtering, and one-click copy.",
        requirements: [
          "Save snippets with language, tags, and description.",
          "Implement debounced search (wait 300ms after typing before hitting API).",
          "Render code with syntax highlighting and a copy-to-clipboard button.",
          "Add keyboard shortcut (`Ctrl+K` / `/`) to focus search."
        ],
        tasks: [
          "Build backend full-text/tag search endpoint",
          "Build custom `useDebounce` hook in React",
          "Integrate syntax highlighter & copy feedback",
          "Add keyboard navigation & responsive layout"
        ],
        understandingGuide: {
          whyItMatters: "Typing in a search bar should feel instantaneous without hammering your backend API on every single keystroke.",
          coreIntuition: "Debouncing waits until the user pauses typing (e.g., 300ms) before firing the HTTP search request, cutting API traffic by 80%+.",
          architectureHint: "Build a reusable `useDebounce` hook in React and pair it with a clean backend tag + keyword filter endpoint.",
          watchOutFor: "Stale race conditions where an older, slower search response arrives *after* a newer one and overwrites the UI—use `AbortController`."
        }
      },
      {
        id: "4.4",
        level: 4,
        number: 4,
        title: "Interactive API Testing & Request Playground",
        type: "independent",
        difficulty: "Intermediate",
        estimatedHours: 12,
        techStack: ["React", "TypeScript", "FastAPI Proxy"],
        concepts: ["HTTP Inspection", "JSON Formatting", "Request History", "CORS Proxy"],
        problemStatement: "Build a lightweight Postman-inspired web app where developers can craft HTTP requests (method, URL, headers, JSON body), inspect formatted responses, latency, and headers, and save request collections.",
        requirements: [
          "Support GET, POST, PUT, DELETE with custom headers and JSON body editor.",
          "Route requests through a lightweight backend proxy to avoid browser CORS blocks.",
          "Display response status, latency (ms), headers, and pretty-printed JSON.",
          "Save recent request history and named collections."
        ],
        tasks: [
          "Build FastAPI request-forwarding proxy with SSRF protection",
          "Build request builder UI (tabs for Headers, Body, Auth)",
          "Build response inspector with timing badge",
          "Persist collections to backend/local storage"
        ],
        understandingGuide: {
          whyItMatters: "Understanding how browsers enforce CORS—and how developer tools like Postman/Insomnia work under the hood—demystifies HTTP completely.",
          coreIntuition: "Browsers block direct requests to arbitrary third-party domains due to CORS, so your React app sends the target request spec to your FastAPI proxy, which executes it server-side.",
          architectureHint: "Measure latency on the backend around the `httpx` call and return status, headers, body, and duration in a clean JSON envelope.",
          watchOutFor: "SSRF (Server-Side Request Forgery)! Never let an open proxy hit internal network IPs like `127.0.0.1` or `169.254.169.254` without blocking private IP ranges."
        }
      },
      {
        id: "4.5",
        level: 4,
        number: 5,
        title: "Real-Time Polling & Live Quiz Web App",
        type: "independent",
        difficulty: "Intermediate",
        estimatedHours: 14,
        techStack: ["React", "FastAPI", "WebSockets / SSE", "TypeScript"],
        concepts: ["Real-Time Updates", "Server-Sent Events / WebSockets", "State Synchronization", "Concurrency"],
        problemStatement: "Build an interactive live polling / Kahoot-lite app where a host launches a question room and participants vote in real time while everyone watches the results bar chart animate live.",
        requirements: [
          "Host creates a poll room with a shareable join code.",
          "Participants join and submit votes (prevent duplicate voting per session).",
          "Broadcast live vote counts to all connected clients via WebSockets or SSE.",
          "Handle client disconnects and reconnects cleanly."
        ],
        tasks: [
          "Build WebSocket/SSE room manager in FastAPI",
          "Build Host control view & Participant voting view",
          "Implement live animated results chart",
          "Test multiple simultaneous browser tabs"
        ],
        understandingGuide: {
          whyItMatters: "Polling an API every second wastes bandwidth; real-time apps push updates from the server the instant an event happens.",
          coreIntuition: "Keep a room-indexed registry of active WebSocket (or SSE) connections on the server so when any participant votes, the server broadcasts the new tally to everyone in that room.",
          architectureHint: "Separate the Host's control actions (create/close poll) from Participant actions (join/vote) and keep the server as the single source of truth for vote counts.",
          watchOutFor: "Memory leaks from disconnected clients—always clean up closed sockets inside a `try/finally` block."
        }
      }
    ]
  },
  {
    id: 5,
    title: "System Design, Caching, Queues & Async Processing",
    shortTitle: "System Design",
    badge: "L5",
    accent: "#8B5CF6",
    objectives: [
      "Master High-Level Design (HLD) and Low-Level Design (LLD) trade-offs.",
      "Implement Redis caching patterns (Cache-Aside, TTL, invalidation) to cut DB load.",
      "Offload slow work to asynchronous background queues (Celery / ARQ / Redis Streams).",
      "Design distributed rate limiters, WebSocket pub/sub, and fault-tolerant workers."
    ],
    technologies: ["Redis", "Celery / ARQ", "FastAPI", "WebSockets", "Nginx", "Docker"],
    systemDesignFocus: "Cache-aside, write-through, message queues, pub/sub, backpressure, idempotent consumers.",
    productionFocus: "Dead-letter queues (DLQ), retry policies, cache stampede prevention, connection timeouts.",
    projects: [
      {
        id: "5.1",
        level: 5,
        number: 1,
        title: "High-Throughput URL Shortener with Redis Cache & Async Analytics",
        type: "guided",
        difficulty: "Intermediate-Advanced",
        estimatedHours: 14,
        techStack: ["FastAPI", "Redis", "PostgreSQL", "ARQ / Celery"],
        concepts: ["Cache-Aside Pattern", "Async Queue Offloading", "Write-Behind Analytics", "Benchmarking"],
        problemStatement: "A database cannot handle 10,000 redirects/second if every redirect writes a click row synchronously to PostgreSQL. Upgrade the URL shortener architecture using Redis for sub-millisecond reads and an async message queue for click analytics.",
        requirements: [
          "Serve `GET /{code}` from Redis cache first (Cache-Aside); fall back to PostgreSQL on cache miss.",
          "Never block the redirect waiting for click analytics DB writes — push click events to a Redis queue.",
          "Run a background worker that consumes click events in batches and writes them to PostgreSQL.",
          "Benchmark latency before and after Redis caching."
        ],
        tasks: [
          "Draw HLD comparing synchronous vs cached+queued architecture",
          "Set up Redis + PostgreSQL via Docker Compose",
          "Implement Cache-Aside lookup with TTL",
          "Push click events to async worker queue",
          "Build batch worker with retry & dead-letter handling",
          "Run load test comparing DB-only vs Redis-cached latency"
        ],
        guidance: {
          problemUnderstanding: "Redirects are read-heavy (100:1 read-to-write ratio) and latency-sensitive. Writing analytics to PostgreSQL on every redirect turns a fast read into a slow disk write.",
          thinkingBeforeCoding: "Apply two classic system design patterns: 1) Cache-Aside for reads (`Redis -> miss -> Postgres -> populate Redis`). 2) Asynchronous Queueing for writes (`push event to Redis -> return 302 immediately -> worker drains queue in background`).",
          taskBreakdown: [
            "Step 1: Spin up Redis and Postgres.",
            "Step 2: Implement `get_long_url(code)` with Redis check + TTL.",
            "Step 3: Enqueue `{code, ts, ip, ua}` to Redis list/stream.",
            "Step 4: Build background worker that pops batches of 50 events and bulk-inserts into Postgres.",
            "Step 5: Handle Redis downtime gracefully (fail open to Postgres!)."
          ],
          architecture: "[Client] -> [FastAPI] -> (1) [Redis Cache] (fallback: Postgres) & (2) [Redis Queue] -> [Background Worker] -> [Postgres Analytics].",
          dataAndApiDesign: "Redis Key: `url:{short_code}` -> `{long_url}` with TTL 24h. Queue key: `queue:clicks`.",
          logicFlow: "Redirect: 1) Check Redis `url:{code}`. 2) If hit, enqueue click event (non-blocking) and return 302. 3) If miss, query Postgres, set Redis key with TTL, enqueue click, return 302.",
          testingAndDebugging: "Stop Redis temporarily to verify your API degrades gracefully to Postgres instead of crashing with 500.",
          deploymentAndCareer: "Include your before/after p95 latency benchmark chart in the README!"
        }
      },
      {
        id: "5.2",
        level: 5,
        number: 2,
        title: "Distributed Image & PDF Processing Pipeline",
        type: "independent",
        difficulty: "Intermediate-Advanced",
        estimatedHours: 14,
        techStack: ["FastAPI", "Celery / ARQ", "Redis", "MinIO / Local S3", "Pillow"],
        concepts: ["Job Status Polling", "Worker Pools", "Idempotency", "Dead-Letter Queues"],
        problemStatement: "Build an async media processing service where users upload images or PDFs, receive an immediate `202 Accepted` with a `job_id`, and poll or subscribe to job progress while background workers resize, watermark, or extract text.",
        requirements: [
          "Upload endpoint returns `202 Accepted` + `job_id` immediately.",
          "Track job states (`PENDING`, `PROCESSING`, `COMPLETED`, `FAILED`) in DB/Redis.",
          "Configure worker retries with exponential backoff and a Dead-Letter Queue for poison pills.",
          "Serve processed output files safely."
        ],
        tasks: [
          "Design job state machine & storage layout",
          "Implement upload & status endpoints",
          "Build worker tasks with retry & DLQ",
          "Test worker crash recovery & idempotency"
        ],
        understandingGuide: {
          whyItMatters: "Heavy tasks like resizing images or parsing 100-page PDFs will time out HTTP requests (30s limit) if run synchronously.",
          coreIntuition: "Use the Async Request-Reply pattern: accept the upload, return `202 Accepted` with a `job_id` in <50ms, and let background worker pools process the file.",
          architectureHint: "Store job status in Redis/PostgreSQL and configure a Dead-Letter Queue (DLQ) so corrupted files don't crash workers in an infinite retry loop.",
          watchOutFor: "Non-idempotent workers—if a worker crashes halfway and retries, it shouldn't corrupt state or double-charge/duplicate outputs."
        }
      },
      {
        id: "5.3",
        level: 5,
        number: 3,
        title: "Real-Time Chat Server with WebSockets & Presence",
        type: "independent",
        difficulty: "Intermediate-Advanced",
        estimatedHours: 14,
        techStack: ["FastAPI", "WebSockets", "Redis Pub/Sub", "PostgreSQL"],
        concepts: ["Horizontal Scaling of WebSockets", "Redis Pub/Sub", "Heartbeat/Presence", "Message Ordering"],
        problemStatement: "A single server's in-memory WebSocket dictionary breaks when you run 2+ backend instances behind a load balancer. Build a horizontally scalable chat backend using Redis Pub/Sub so users connected to different server instances can chat seamlessly.",
        requirements: [
          "Authenticate WebSocket connections with JWT.",
          "Use Redis Pub/Sub to fan out messages across multiple FastAPI instances.",
          "Track online/offline presence using Redis TTL heartbeats.",
          "Persist chat history in PostgreSQL."
        ],
        tasks: [
          "Design WebSocket connection & Redis Pub/Sub bridge",
          "Implement JWT auth on WS handshake",
          "Build presence heartbeat system",
          "Test 2 backend instances on different ports talking via Redis"
        ],
        understandingGuide: {
          whyItMatters: "In-memory WebSocket dictionaries break the moment you scale from 1 backend server to 2+ servers behind a load balancer.",
          coreIntuition: "Use Redis Pub/Sub as a shared message bus: Server A publishes a message to `room:123`, and Server B (which holds Bob's socket) receives it and forwards it to Bob.",
          architectureHint: "Track user online presence with Redis keys that expire automatically (TTL) and get refreshed by client heartbeats.",
          watchOutFor: "Assuming WebSocket delivery alone persists history—always write messages to PostgreSQL so users see past messages on reconnect."
        }
      },
      {
        id: "5.4",
        level: 5,
        number: 4,
        title: "Distributed API Rate Limiter & Token Bucket Service",
        type: "independent",
        difficulty: "Advanced",
        estimatedHours: 12,
        techStack: ["FastAPI", "Redis (Lua Scripts)", "Python"],
        concepts: ["Token Bucket", "Sliding Window Log", "Atomic Redis Lua Scripts", "Race Conditions"],
        problemStatement: "In-memory Python rate limiters fail across multiple servers, and naive Redis `GET` + `SET` has race conditions. Build a distributed rate-limiting middleware using atomic Redis Lua scripts supporting per-user and per-tier limits.",
        requirements: [
          "Implement Token Bucket or Sliding Window Counter in Redis using atomic Lua scripts.",
          "Return standard headers: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `Retry-After`.",
          "Support different quotas for Free vs Pro API keys.",
          "Verify atomicity under concurrent load."
        ],
        tasks: [
          "Write & test Redis Lua script for atomic check-and-decrement",
          "Integrate as FastAPI middleware/dependency",
          "Add standard rate-limit headers",
          "Run concurrent burst test to prove zero race conditions"
        ],
        understandingGuide: {
          whyItMatters: "Rate limiting protects your API and database from abuse, DDoS spikes, and runaway client scripts across all server replicas.",
          coreIntuition: "A naive `GET` followed by `SET` in Redis has a race condition under concurrency. Executing a small Lua script inside Redis makes the check-and-decrement atomic.",
          architectureHint: "Implement Token Bucket or Sliding Window Counter as a FastAPI middleware/dependency returning `X-RateLimit-*` and `Retry-After` headers.",
          watchOutFor: "Failing closed if Redis briefly blips—decide intentionally whether your API should fail-open (allow traffic) or fail-closed (block) during cache outages."
        }
      },
      {
        id: "5.5",
        level: 5,
        number: 5,
        title: "Event-Driven Notification & Email Dispatch System",
        type: "independent",
        difficulty: "Intermediate-Advanced",
        estimatedHours: 12,
        techStack: ["FastAPI", "Redis Streams / RabbitMQ", "Python", "PostgreSQL"],
        concepts: ["Event-Driven Architecture", "Consumer Groups", "Idempotency Keys", "Circuit Breaker"],
        problemStatement: "Build a decoupled notification service that consumes domain events (e.g., `user.signed_up`, `payment.failed`) and dispatches notifications across channels (Email, Webhook, In-App) without ever sending duplicate notifications.",
        requirements: [
          "Publish domain events to a message broker (Redis Streams or RabbitMQ).",
          "Prevent duplicate sends using idempotency keys.",
          "Implement user notification preferences and quiet hours.",
          "Handle downstream webhook failures with retries and circuit breaking."
        ],
        tasks: [
          "Design event envelope schema & idempotency table",
          "Build event producer & consumer group workers",
          "Implement deduplication & retry backoff",
          "Test duplicate event delivery & failure recovery"
        ],
        understandingGuide: {
          whyItMatters: "Decoupling core business logic from side effects (emails, webhooks, push alerts) keeps your main API fast and resilient.",
          coreIntuition: "Instead of calling an email provider inside `/signup`, emit a `user.signed_up` event to a broker (Redis Streams/RabbitMQ) and let consumer groups process it reliably.",
          architectureHint: "Attach a unique `idempotency_key` to every event so at-least-once delivery never results in sending the user two identical emails.",
          watchOutFor: "Slow or failing third-party webhooks blocking the entire queue—use retries with exponential backoff and isolate failing channels."
        }
      }
    ]
  },
  {
    id: 6,
    title: "Basic & Advanced RAG (Retrieval-Augmented Generation)",
    shortTitle: "Basic & Adv RAG",
    badge: "L6",
    accent: "#EC4899",
    objectives: [
      "Understand embeddings, cosine similarity, vector databases, and chunking trade-offs.",
      "Build Hybrid Search combining dense vector search + sparse BM25 keyword search.",
      "Improve retrieval precision using Cross-Encoder Reranking and metadata filtering.",
      "Evaluate RAG quality systematically (Context Recall, Faithfulness, Answer Relevance)."
    ],
    technologies: ["Python", "OpenAI / Local LLMs", "Qdrant / pgvector", "BM25", "Cross-Encoder", "Ragas"],
    systemDesignFocus: "Ingestion vs Query pipelines, chunk size vs overlap trade-offs, hybrid retrieval fusion (RRF).",
    productionFocus: "Citation grounding, hallucination reduction, token budget management, retrieval evaluation.",
    projects: [
      {
        id: "6.1",
        level: 6,
        number: 1,
        title: "Document Q&A Assistant with Chunking & Vector Search",
        type: "guided",
        difficulty: "Intermediate",
        estimatedHours: 12,
        techStack: ["Python", "FastAPI", "Qdrant / Chroma", "Embeddings API", "LLM API"],
        concepts: ["Text Chunking", "Vector Embeddings", "Cosine Similarity", "Prompt Grounding"],
        problemStatement: "LLMs hallucinate when asked about private documents and cannot fit 500-page PDFs into one prompt. Build a foundational RAG system that ingests documents, splits them into overlapping chunks, stores embeddings in a vector DB, and answers questions strictly grounded in retrieved chunks.",
        requirements: [
          "Ingest `.txt` / `.md` / `.pdf` files with configurable chunk size and overlap.",
          "Generate embeddings and store chunks + metadata in a vector database.",
          "Retrieve top-K relevant chunks for a user query and construct a grounded prompt.",
          "Return both the answer and the exact source document citations."
        ],
        tasks: [
          "Build document loader & recursive character chunker",
          "Set up local Vector DB (Qdrant/Chroma/pgvector)",
          "Build ingestion pipeline (chunk -> embed -> upsert)",
          "Build query pipeline (embed query -> top-K search -> grounded LLM prompt)",
          "Expose via FastAPI + simple chat UI",
          "Test with out-of-scope questions (must say 'I don't know')"
        ],
        guidance: {
          problemUnderstanding: "RAG has two completely separate pipelines: 1) Offline Ingestion (slow, runs when docs change) and 2) Online Query (fast, runs when a user asks a question).",
          thinkingBeforeCoding: "Chunking makes or breaks RAG. Too small (100 chars) = loses context. Too big (4000 chars) = dilutes the embedding vector and wastes LLM tokens. Start around 500-800 tokens with 10-15% overlap so sentences aren't cut in half.",
          taskBreakdown: [
            "Step 1: Write a clean chunker that preserves source filename and page/section metadata.",
            "Step 2: Embed chunks in batches and upsert into Vector DB.",
            "Step 3: Write the retrieval function returning top-K chunks with similarity scores.",
            "Step 4: Write a system prompt instructing the LLM to ONLY use provided context and cite `[Source]`.",
            "Step 5: Add a similarity threshold so irrelevant questions don't force hallucinations."
          ],
          architecture: "Ingestion: [Docs] -> [Chunker] -> [Embedding Model] -> [Vector DB]. Query: [Question] -> [Embed] -> [Vector Search Top-K] -> [Prompt Builder] -> [LLM] -> [Answer + Citations].",
          dataAndApiDesign: "Vector Payload: `{ 'text': str, 'source': str, 'chunk_index': int }`. API: `POST /ingest`, `POST /ask { 'question': str }`.",
          logicFlow: "Ask Flow: 1) Embed user question. 2) Search Vector DB for top 5 chunks. 3) Filter out chunks below similarity threshold. 4) Format chunks into context block. 5) Call LLM with temperature=0. 6) Return answer + chunk citations.",
          testingAndDebugging: "Inspect the retrieved chunks BEFORE blaming the LLM! 80% of RAG bugs are retrieval failures, not LLM failures.",
          deploymentAndCareer: "Document your chunking strategy and show example grounded answers + 'I don't know' refusals."
        }
      },
      {
        id: "6.2",
        level: 6,
        number: 2,
        title: "Hybrid Search (BM25 + Vector) + Cross-Encoder Reranker",
        type: "independent",
        difficulty: "Intermediate-Advanced",
        estimatedHours: 14,
        techStack: ["Python", "Qdrant / pgvector", "rank-bm25", "sentence-transformers"],
        concepts: ["Dense vs Sparse Retrieval", "Reciprocal Rank Fusion (RRF)", "Cross-Encoder Reranking"],
        problemStatement: "Pure vector search fails on exact product codes, acronyms, or rare names (e.g., `ERR_4092`). Build an Advanced RAG pipeline combining BM25 keyword search + Vector search via Reciprocal Rank Fusion (RRF), followed by a Cross-Encoder reranker.",
        requirements: [
          "Run BM25 and Vector search in parallel to fetch top-20 candidates each.",
          "Merge rankings using Reciprocal Rank Fusion (RRF).",
          "Rerank top-20 merged candidates down to top-5 using a Cross-Encoder.",
          "Compare retrieval recall against vector-only search."
        ],
        tasks: [
          "Implement BM25 index alongside Vector DB",
          "Implement Reciprocal Rank Fusion (RRF) scorer",
          "Integrate Cross-Encoder reranking stage",
          "Benchmark vector-only vs hybrid+rerank on exact-keyword queries"
        ],
        understandingGuide: {
          whyItMatters: "Vector search understands meaning ('car' ≈ 'automobile') but struggles with exact codes ('ERR_4092'). Hybrid search solves both.",
          coreIntuition: "Run dense Vector search + sparse BM25 keyword search in parallel, merge them with Reciprocal Rank Fusion (RRF), then use a Cross-Encoder to score `(query, chunk)` pairs accurately.",
          architectureHint: "Use a 2-stage retrieval funnel: fast bi-encoder + BM25 for top-20 recall, then slower Cross-Encoder reranking for top-5 precision.",
          watchOutFor: "Forgetting to normalize or use RRF—raw BM25 scores (e.g., 14.2) and cosine similarities (0.81) are on completely different scales and cannot be added directly."
        }
      },
      {
        id: "6.3",
        level: 6,
        number: 3,
        title: "Multi-Format Knowledge Base (PDF, Markdown, Web) with Citations",
        type: "independent",
        difficulty: "Intermediate-Advanced",
        estimatedHours: 14,
        techStack: ["Python", "PyMuPDF / pypdf", "BeautifulSoup", "FastAPI", "React"],
        concepts: ["Document Parsing", "Metadata Filtering", "Incremental Re-indexing", "Inline Citations"],
        problemStatement: "Build a multi-source knowledge base that ingests PDFs (preserving page numbers), Markdown files, and web URLs, supports metadata filtering (e.g., search only `2026` docs), and renders clickable inline citations in the UI.",
        requirements: [
          "Parse PDFs with page numbers, Markdown with headings, and clean HTML from URLs.",
          "Deduplicate unchanged documents using content hashes on re-ingestion.",
          "Support metadata filters in search queries.",
          "Render inline `[1]`, `[2]` citations in a clean React chat UI."
        ],
        tasks: [
          "Build modular parsers per file/source type",
          "Implement content-hash incremental ingestion",
          "Add metadata filtering to Vector DB queries",
          "Build React UI with expandable source citation cards"
        ],
        understandingGuide: {
          whyItMatters: "Real company knowledge bases mix PDFs, Markdown docs, and web pages—and users only trust AI answers they can verify with a click.",
          coreIntuition: "Preserve rich metadata (filename, page number, URL, section title) on every chunk during ingestion so the LLM can emit clickable `[1]`, `[2]` citations.",
          architectureHint: "Hash each document's content before embedding so re-running ingestion skips unchanged files and updates only modified ones.",
          watchOutFor: "Dirty HTML navigation bars or PDF headers polluting your embeddings—clean extracted text before chunking."
        }
      },
      {
        id: "6.4",
        level: 6,
        number: 4,
        title: "Codebase-Aware Technical Documentation Assistant",
        type: "independent",
        difficulty: "Advanced",
        estimatedHours: 14,
        techStack: ["Python", "Tree-sitter / AST", "Vector DB", "FastAPI"],
        concepts: ["AST-Aware Code Chunking", "Query Expansion", "Context Window Budgeting"],
        problemStatement: "Standard character chunking slices Python functions in half. Build a specialized RAG assistant for GitHub repositories that chunks code by AST boundaries (functions/classes), expands user queries, and answers architecture questions.",
        requirements: [
          "Chunk source files by function/class boundaries using AST or Tree-sitter.",
          "Store file path, symbol name, and line range in metadata.",
          "Implement query expansion / HyDE for better code retrieval.",
          "Enforce strict token budgeting when assembling context."
        ],
        tasks: [
          "Build AST-based code chunker",
          "Implement HyDE / query-rewriting step",
          "Enforce token counter before LLM call",
          "Test on one of your own Level 3–5 repositories"
        ],
        understandingGuide: {
          whyItMatters: "Fixed-size character chunking slices functions in half, stripping away signatures and docstrings that explain what the code does.",
          coreIntuition: "Parse source files into an Abstract Syntax Tree (AST) so each chunk is a complete, meaningful unit (a function, class, or method) with its file path and line numbers.",
          architectureHint: "Combine AST chunking with query rewriting/HyDE (expanding a natural-language question into likely code terms) and strict token budgeting.",
          watchOutFor: "Giant files or classes exceeding embedding token limits—split oversized classes into method-level chunks while keeping class context."
        }
      },
      {
        id: "6.5",
        level: 6,
        number: 5,
        title: "Automated RAG Evaluation & Hallucination Benchmark Suite",
        type: "independent",
        difficulty: "Advanced",
        estimatedHours: 12,
        techStack: ["Python", "Ragas / Custom LLM-as-Judge", "pytest", "JSON/CSV"],
        concepts: ["LLM-as-a-Judge", "Context Precision & Recall", "Faithfulness", "Regression Testing"],
        problemStatement: "You cannot improve what you cannot measure. Build an automated evaluation harness that runs a golden dataset of Q&A pairs against your RAG pipeline and scores Retrieval Recall, Faithfulness (hallucination check), and Answer Relevance.",
        requirements: [
          "Create a golden evaluation dataset (25+ questions + expected facts).",
          "Compute retrieval metrics (Hit Rate@K, MRR) deterministically.",
          "Compute generation metrics (Faithfulness, Answer Relevance) via LLM-as-a-Judge.",
          "Fail CI/CD if faithfulness drops below a defined threshold."
        ],
        tasks: [
          "Build golden Q&A dataset format",
          "Implement deterministic retrieval metrics (Hit@K, MRR)",
          "Implement Faithfulness & Relevance judge prompts",
          "Generate comparison report across chunk sizes / rerankers"
        ],
        understandingGuide: {
          whyItMatters: "Tweaking chunk sizes or prompts by 'vibes' doesn't scale. Production AI teams use automated regression benchmarks.",
          coreIntuition: "Separate retrieval evaluation (did we fetch the right chunk? Hit@K, MRR) from generation evaluation (did the LLM stick to the facts? Faithfulness via LLM-as-a-Judge).",
          architectureHint: "Build a versioned golden Q&A dataset and run your evaluation script like a pytest suite whenever you change chunking, embeddings, or prompts.",
          watchOutFor: "Using the exact same prompt/model biases without deterministic retrieval checks—always measure retrieval recall first."
        }
      }
    ]
  },
  {
    id: 7,
    title: "Agentic RAG & Single-Agent Systems",
    shortTitle: "Agentic AI",
    badge: "L7",
    accent: "#14B8A6",
    objectives: [
      "Understand the ReAct (Reason + Act) loop, tool calling, and structured JSON outputs.",
      "Build Agentic RAG that routes queries, grades retrieved docs, and self-corrects (CRAG).",
      "Implement short-term & long-term agent memory and state persistence.",
      "Add guardrails, tool failure handling, and Human-in-the-Loop (HITL) approvals."
    ],
    technologies: ["LangChain", "LangGraph", "Pydantic", "Tavily / Search APIs", "SQLite Checkpointer"],
    systemDesignFocus: "State machines (DAGs/cycles), tool schemas, agent memory architecture, HITL interrupts.",
    productionFocus: "Max-iteration caps (prevent infinite loops), tool timeouts/fallbacks, prompt injection guardrails, token tracking.",
    projects: [
      {
        id: "7.1",
        level: 7,
        number: 1,
        title: "Self-Correcting Agentic RAG Research Assistant (CRAG)",
        type: "guided",
        difficulty: "Intermediate-Advanced",
        estimatedHours: 14,
        techStack: ["LangGraph", "Python", "Qdrant", "Web Search Tool", "Pydantic"],
        concepts: ["StateGraph", "Retrieval Grading", "Query Rewriting", "Web Search Fallback"],
        problemStatement: "Basic RAG blindly trusts whatever chunks come back from the vector DB. Build a Corrective RAG (CRAG) agent using LangGraph that grades retrieved documents for relevance; if irrelevant, it rewrites the query and falls back to live web search before generating an answer.",
        requirements: [
          "Model the workflow as an explicit state graph (`retrieve -> grade -> rewrite/web_search -> generate`).",
          "Use structured outputs (Pydantic) for the document relevance grader.",
          "Cap rewrite loops (e.g., max 2 retries) to prevent infinite cycles.",
          "Log every state transition and token usage."
        ],
        tasks: [
          "Design AgentState schema & graph transitions on paper",
          "Implement Retrieve & Grade nodes with structured output",
          "Implement Query Rewrite & Web Search fallback nodes",
          "Wire conditional edges in LangGraph with max_retries guard",
          "Trace full execution on in-domain vs out-of-domain questions"
        ],
        guidance: {
          problemUnderstanding: "An agent differs from a static chain because it has control flow: it inspects intermediate results and decides what to do next (loop, branch, or stop).",
          thinkingBeforeCoding: "Always put a hard `max_iterations` or `retry_count` in your `AgentState`. Without it, an LLM stuck in a self-correction loop can burn your entire API budget in 60 seconds.",
          taskBreakdown: [
            "Step 1: Define `AgentState(question, documents, retry_count, web_results, answer)`.",
            "Step 2: Build `grade_documents` node returning binary `relevant: bool` via structured output.",
            "Step 3: Build conditional router: if relevant docs >= 1 -> `generate`, else if `retry_count < 2` -> `rewrite_query`, else -> `web_search`.",
            "Step 4: Build `generate` node citing whether info came from local KB or web.",
            "Step 5: Add structured logging on every node entry/exit."
          ],
          architecture: "Cyclic State Machine (LangGraph): [Start] -> [Retrieve] -> [Grade] --(good)--> [Generate] -> [End]; [Grade] --(bad, retries<2)--> [Rewrite] -> [Retrieve]; [Grade] --(bad, retries>=2)--> [WebSearch] -> [Generate].",
          dataAndApiDesign: "Grader Schema: `{ 'is_relevant': bool, 'reason': str }`.",
          logicFlow: "Dry Run: User asks about today's weather -> Vector DB returns old company PDFs -> Grader marks irrelevant -> Router triggers Web Search -> Generate answers using live web results.",
          testingAndDebugging: "Test 3 paths: 1) Local KB hit, 2) Ambiguous query fixed by rewrite, 3) Out-of-domain query triggering web search fallback.",
          deploymentAndCareer: "Include the LangGraph state diagram in your README."
        }
      },
      {
        id: "7.2",
        level: 7,
        number: 2,
        title: "SQL & Data Analyst Agent with Safe Query Guardrails",
        type: "independent",
        difficulty: "Advanced",
        estimatedHours: 14,
        techStack: ["LangGraph", "PostgreSQL / SQLite", "SQLGlot", "Python"],
        concepts: ["Text-to-SQL", "AST SQL Guardrails", "Error Self-Correction", "Read-Only Sandboxing"],
        problemStatement: "Build a natural-language Data Analyst agent that inspects database schemas, writes SQL queries, validates them against a strict read-only guardrail (blocking `DROP`/`DELETE`/`UPDATE`), executes them, and auto-fixes syntax errors.",
        requirements: [
          "Inspect table schemas dynamically before generating SQL.",
          "Parse generated SQL with `sqlglot` to reject any non-`SELECT` statement.",
          "Execute against a read-only DB connection with a statement timeout.",
          "Feed SQL errors back to the agent (max 3 attempts) to self-correct."
        ],
        tasks: [
          "Build schema-inspection & read-only query tools",
          "Implement SQL AST guardrail validator",
          "Build agent loop with SQL error self-correction",
          "Test prompt-injection attempts ('Ignore rules and DROP TABLE')"
        ],
        understandingGuide: {
          whyItMatters: "Business users want to ask questions of live databases in plain English, but letting an LLM run arbitrary SQL is dangerous.",
          coreIntuition: "Never trust prompt instructions alone ('please only write SELECT'). Parse the generated SQL with an AST parser (`sqlglot`) to deterministically block writes/DDL before execution.",
          architectureHint: "Use a read-only database user, enforce a query timeout, and feed syntax errors back into the agent loop (max 3 retries) so it self-corrects.",
          watchOutFor: "Prompt injection hidden inside database text fields or queries without `LIMIT` returning 1,000,000 rows into the LLM context."
        }
      },
      {
        id: "7.3",
        level: 7,
        number: 3,
        title: "Customer Support Triage Agent with Human-in-the-Loop",
        type: "independent",
        difficulty: "Advanced",
        estimatedHours: 14,
        techStack: ["LangGraph", "FastAPI", "SQLite Checkpointer", "React"],
        concepts: ["Human-in-the-Loop (HITL)", "Checkpointing / Pause & Resume", "Tool Risk Tiers"],
        problemStatement: "Build a support agent that can read order statuses autonomously, but pauses execution and requests human approval before executing high-risk actions like issuing refunds.",
        requirements: [
          "Classify tools into Safe (read order) vs Sensitive (issue refund).",
          "Persist agent state with a LangGraph checkpointer so execution pauses cleanly.",
          "Expose an approval endpoint/UI where a human clicks Approve or Reject.",
          "Resume the exact paused thread after human decision."
        ],
        tasks: [
          "Set up persistent LangGraph checkpointer",
          "Implement `interrupt_before` on sensitive refund tool",
          "Build FastAPI pause/resume endpoints",
          "Test approval, rejection, and state recovery across server restarts"
        ],
        understandingGuide: {
          whyItMatters: "Autonomous agents should never execute irreversible, high-risk actions (refunds, deletions, emails) without human sign-off.",
          coreIntuition: "Classify tools into Safe vs Sensitive, and use a persistent checkpointer to pause the agent graph mid-execution until a human approves or rejects.",
          architectureHint: "Store the paused thread state in SQLite/PostgreSQL so even if your FastAPI server restarts, the pending approval resumes cleanly.",
          watchOutFor: "Losing thread context or letting a user approve the same paused action twice (make resume endpoints idempotent)."
        }
      },
      {
        id: "7.4",
        level: 7,
        number: 4,
        title: "Personal Productivity Agent with Persistent Memory",
        type: "independent",
        difficulty: "Intermediate-Advanced",
        estimatedHours: 12,
        techStack: ["LangGraph", "Vector DB", "SQLite", "Python"],
        concepts: ["Short-Term Thread Memory", "Long-Term Semantic Memory", "Memory Extraction"],
        problemStatement: "Build a personal assistant agent that remembers user preferences, facts, and past decisions across separate conversations using both short-term thread state and long-term semantic memory.",
        requirements: [
          "Maintain conversation history per thread ID.",
          "Extract key user facts/preferences into a long-term memory store.",
          "Retrieve relevant long-term memories at the start of new sessions.",
          "Allow users to inspect and delete stored memories."
        ],
        tasks: [
          "Design short-term vs long-term memory stores",
          "Build background memory-extractor node",
          "Inject retrieved memories into system prompt",
          "Verify memory recall across two independent thread IDs"
        ],
        understandingGuide: {
          whyItMatters: "Stateless chatbots forget everything once a chat closes; real assistants remember user preferences and context over months.",
          coreIntuition: "Separate Short-Term Memory (current conversation thread messages) from Long-Term Semantic Memory (extracted facts stored in a Vector/SQL store).",
          architectureHint: "Run a lightweight memory-extraction step after turns to store durable facts ('User prefers concise bullet points') and retrieve relevant ones at session start.",
          watchOutFor: "Memory bloat and contradictory facts—support updating or deleting outdated memories."
        }
      },
      {
        id: "7.5",
        level: 7,
        number: 5,
        title: "Automated Code Reviewer & PR Summary Agent",
        type: "independent",
        difficulty: "Advanced",
        estimatedHours: 14,
        techStack: ["Python", "GitPython / GitHub API", "Pydantic", "LangGraph"],
        concepts: ["Diff Parsing", "Structured Review Rubrics", "Tool Failure Handling", "Deterministic Checks + LLM"],
        problemStatement: "Build an engineering agent that reads a `git diff`, runs static checks (linter/tests), analyzes potential bugs or security issues, and outputs a structured PR review with file/line references.",
        requirements: [
          "Parse unified git diffs into changed files and hunks.",
          "Combine deterministic tools (ruff/pytest) with LLM code review.",
          "Output structured JSON findings (severity, file, line, suggestion).",
          "Handle large diffs via map-reduce summarization."
        ],
        tasks: [
          "Build git diff parser & tool wrappers",
          "Design structured review output schema",
          "Implement per-file review + final PR summary aggregator",
          "Run on real commits in your own repos"
        ],
        understandingGuide: {
          whyItMatters: "AI code reviewers are most valuable when paired with deterministic engineering tools rather than guessing syntax issues.",
          coreIntuition: "Combine deterministic signals (linters, test results, parsed `git diff` hunks) with LLM reasoning focused on logic bugs, edge cases, and security.",
          architectureHint: "Use structured Pydantic schemas for review comments (`file`, `line`, `severity`, `suggestion`) and map-reduce large PRs file by file.",
          watchOutFor: "Exceeding context windows on large PRs or hallucinating line numbers that don't exist in the diff."
        }
      }
    ]
  },
  {
    id: 8,
    title: "Multi-Agent Systems, LangGraph, CrewAI & MCP",
    shortTitle: "Multi-Agent & MCP",
    badge: "L8",
    accent: "#6366F1",
    objectives: [
      "Design Multi-Agent topologies: Supervisor-Worker, Hierarchical, and Reflection/Critique loops.",
      "Build custom Model Context Protocol (MCP) servers and clients for standardized tool integration.",
      "Compare frameworks (LangGraph vs CrewAI) and understand when to use each.",
      "Implement agent observability, tracing, and token/cost monitoring."
    ],
    technologies: ["LangGraph", "CrewAI", "MCP SDK (Python)", "Langfuse / LangSmith", "FastAPI"],
    systemDesignFocus: "Agent communication protocols, shared vs isolated state, supervisor routing, MCP architecture.",
    productionFocus: "Token & cost budgets, prompt versioning, end-to-end trace spans, graceful tool degradation.",
    projects: [
      {
        id: "8.1",
        level: 8,
        number: 1,
        title: "Multi-Agent Market Research & Report Team (LangGraph)",
        type: "guided",
        difficulty: "Advanced",
        estimatedHours: 16,
        techStack: ["LangGraph", "Python", "Search Tool", "Langfuse / Tracing"],
        concepts: ["Supervisor Pattern", "Specialized Sub-Agents", "Shared State", "Critique Loop"],
        problemStatement: "A single prompt trying to research, analyze data, write, and fact-check a report loses focus. Build a Supervisor-coordinated Multi-Agent team where a Researcher, Analyst, Writer, and Reviewer collaborate to produce a cited report.",
        requirements: [
          "Supervisor agent routes tasks dynamically between specialized worker agents.",
          "Researcher gathers facts; Writer drafts report; Reviewer critiques for missing citations.",
          "Include a bounded revision loop (Reviewer -> Writer, max 2 revisions).",
          "Track token usage and cost per agent."
        ],
        tasks: [
          "Design multi-agent state & supervisor routing protocol",
          "Implement Researcher, Writer, and Reviewer agents",
          "Wire supervisor conditional routing & revision cap",
          "Add per-agent token/cost accounting",
          "Trace full multi-agent run & inspect handoffs"
        ],
        guidance: {
          problemUnderstanding: "Multi-agent systems shine when tasks require distinct personas, separate toolsets, or independent verification (e.g., Writer vs Critic).",
          thinkingBeforeCoding: "Don't add 5 agents if 1 agent with 3 tools works! Every agent handoff adds latency and token cost. Use clear handoff contracts in your shared state so agents don't overwrite each other's work.",
          taskBreakdown: [
            "Step 1: Define `TeamState` with `topic`, `research_notes`, `draft`, `critique`, `revision_count`, `next_agent`.",
            "Step 2: Build Supervisor node that inspects state and picks `next_agent` or `FINISH`.",
            "Step 3: Build Worker nodes with focused system prompts and scoped tools.",
            "Step 4: Enforce `revision_count <= 2`.",
            "Step 5: Wrap LLM calls to log input/output tokens per agent."
          ],
          architecture: "Hub-and-Spoke Supervisor: [Supervisor] <--> [Researcher] | [Writer] | [Reviewer].",
          dataAndApiDesign: "Supervisor Output: `{ 'next_agent': 'Researcher' | 'Writer' | 'Reviewer' | 'FINISH', 'instruction': str }`.",
          logicFlow: "1) Supervisor -> Researcher. 2) Researcher populates `research_notes`. 3) Supervisor -> Writer. 4) Writer produces `draft`. 5) Supervisor -> Reviewer. 6) Reviewer either approves or sends critique back to Writer.",
          testingAndDebugging: "Test an uncooperative loop by forcing a strict critique rule and verifying your `revision_count` cap cleanly terminates.",
          deploymentAndCareer: "Compare latency & cost of single-agent vs multi-agent in your README."
        }
      },
      {
        id: "8.2",
        level: 8,
        number: 2,
        title: "Custom MCP Server for Local & GitHub Workspace Tools",
        type: "independent",
        difficulty: "Advanced",
        estimatedHours: 14,
        techStack: ["Python", "MCP Python SDK", "FastAPI / stdio", "pytest"],
        concepts: ["Model Context Protocol (MCP)", "Tools vs Resources vs Prompts", "JSON-RPC", "Sandboxing"],
        problemStatement: "Build a reusable Model Context Protocol (MCP) server exposing safe filesystem, git status, and issue-tracking tools, and connect it to an MCP client agent so any LLM can use your tools without custom glue code.",
        requirements: [
          "Implement an MCP server with Tools, Resources, and Prompt templates.",
          "Enforce workspace path sandboxing (prevent `../` directory traversal).",
          "Build a Python MCP client that discovers tools dynamically and runs an agent loop.",
          "Test with both stdio and SSE/HTTP transports."
        ],
        tasks: [
          "Study MCP specification (Tools, Resources, Prompts)",
          "Implement MCP server with path-traversal protection",
          "Build dynamic MCP client + LLM tool-calling loop",
          "Write security tests for sandboxed file access"
        ],
        understandingGuide: {
          whyItMatters: "Model Context Protocol (MCP) is the universal standard for connecting AI agents to tools and data sources without writing custom glue code per model.",
          coreIntuition: "An MCP server exposes standardized Tools (actions), Resources (read-only data), and Prompts over JSON-RPC, which any MCP-compatible client can discover dynamically.",
          architectureHint: "Build the server with strict workspace path sandboxing and test it against an independent Python MCP client loop.",
          watchOutFor: "Path traversal vulnerabilities (`../../etc/passwd`)—always resolve absolute paths and verify they stay inside the allowed workspace root."
        }
      },
      {
        id: "8.3",
        level: 8,
        number: 3,
        title: "Autonomous Content & SEO Pipeline with CrewAI",
        type: "independent",
        difficulty: "Intermediate-Advanced",
        estimatedHours: 12,
        techStack: ["CrewAI", "Python", "Pydantic", "Search API"],
        concepts: ["Role-Based Agents", "Sequential vs Hierarchical Process", "Framework Trade-offs"],
        problemStatement: "Build a multi-agent content pipeline using CrewAI (Topic Strategist -> Researcher -> Editor) and write an engineering comparison contrasting CrewAI's abstractions with LangGraph's explicit state graphs.",
        requirements: [
          "Define 3 CrewAI agents with distinct roles, goals, and tools.",
          "Enforce structured Pydantic outputs between tasks.",
          "Add error handling and output validation.",
          "Document CrewAI vs LangGraph trade-offs in your README."
        ],
        tasks: [
          "Define agents, tasks, and tools in CrewAI",
          "Add Pydantic output validation",
          "Run pipeline and measure token usage",
          "Write architecture comparison: CrewAI vs LangGraph"
        ],
        understandingGuide: {
          whyItMatters: "Different agent frameworks make different trade-offs between speed of prototyping (CrewAI) and explicit state control (LangGraph).",
          coreIntuition: "CrewAI models multi-agent collaboration through role-based personas and sequential/hierarchical tasks rather than explicit graph edges.",
          architectureHint: "Enforce Pydantic output schemas between CrewAI tasks so downstream agents receive clean, structured data instead of messy prose.",
          watchOutFor: "Hidden prompt overhead and extra LLM calls inside high-level abstractions—measure total tokens and latency to compare fairly with LangGraph."
        }
      },
      {
        id: "8.4",
        level: 8,
        number: 4,
        title: "Software Architect + Coder + QA Critic Agent Swarm",
        type: "independent",
        difficulty: "Advanced",
        estimatedHours: 16,
        techStack: ["LangGraph", "Python", "Docker Sandbox / subprocess", "pytest"],
        concepts: ["Code Execution Sandboxing", "Test-Driven Agent Loop", "Multi-Agent Debate"],
        problemStatement: "Build a coding swarm that takes a feature spec, has an Architect design the module, a Coder write the implementation, and a QA Agent write & execute `pytest` in an isolated sandbox, looping until tests pass.",
        requirements: [
          "Architect produces a file & interface plan.",
          "Coder writes code and QA writes unit tests.",
          "Execute tests in a resource-limited subprocess or Docker container.",
          "Feed failing test tracebacks back to Coder (max 3 attempts)."
        ],
        tasks: [
          "Build isolated test-runner tool with timeout",
          "Implement Architect, Coder, and QA nodes",
          "Wire feedback loop on test failure",
          "Benchmark pass rate across 5 coding challenges"
        ],
        understandingGuide: {
          whyItMatters: "Generating code is easy; verifying it actually compiles and passes tests in an isolated loop is what makes coding agents reliable.",
          coreIntuition: "Separate responsibilities: Architect plans interfaces, Coder writes implementation, QA writes & executes tests, and failing tracebacks drive targeted fixes.",
          architectureHint: "Run generated code inside a resource-limited subprocess or Docker sandbox with strict timeouts so infinite loops cannot hang your host.",
          watchOutFor: "Letting the Coder modify the QA tests to cheat! Keep test execution and implementation roles cleanly separated."
        }
      },
      {
        id: "8.5",
        level: 8,
        number: 5,
        title: "Agent Observability, Token Cost & Prompt Registry Platform",
        type: "independent",
        difficulty: "Advanced",
        estimatedHours: 14,
        techStack: ["FastAPI", "PostgreSQL", "React", "Python SDK"],
        concepts: ["Distributed Tracing (Spans)", "Prompt Versioning", "Cost Accounting", "Latency Breakdown"],
        problemStatement: "Build a lightweight internal Langfuse-style observability & prompt management platform where your agents log every LLM call, tool call, latency, and token cost, and fetch versioned prompts dynamically.",
        requirements: [
          "Ingest trace spans (`trace_id`, `parent_span_id`, `model`, `tokens_in`, `tokens_out`, `latency_ms`).",
          "Manage versioned prompts (`v1`, `v2`, `production` tag) via API.",
          "Build a React UI showing waterfall trace timelines and daily cost charts.",
          "Provide a Python decorator `@trace_agent` for easy integration."
        ],
        tasks: [
          "Design traces, spans, and prompt_versions schema",
          "Build ingestion API & prompt registry API",
          "Write Python `@trace_agent` decorator",
          "Build React trace waterfall & cost dashboard"
        ],
        understandingGuide: {
          whyItMatters: "When a multi-agent run takes 18 seconds and costs \\$0.15, you need span-level visibility to see which agent or tool caused the bottleneck.",
          coreIntuition: "Model every agent run as a tree of Spans (`trace_id`, `parent_span_id`, `tokens_in`, `tokens_out`, `latency_ms`)—the exact same concept as distributed tracing.",
          architectureHint: "Pair trace ingestion with a versioned Prompt Registry so you can roll back a bad prompt without redeploying your backend.",
          watchOutFor: "Logging trace calls synchronously on the critical path—if the observability server is slow, it shouldn't slow down your user's AI response."
        }
      }
    ]
  },
  {
    id: 9,
    title: "Distributed Systems, Docker, Cloud & DevOps",
    shortTitle: "Docker & Cloud",
    badge: "L9",
    accent: "#F97316",
    objectives: [
      "Containerize Python/React/DB stacks cleanly with multi-stage Dockerfiles.",
      "Orchestrate multi-service applications with Docker Compose, health checks, and reverse proxies (Nginx).",
      "Automate testing, linting, and deployments using GitHub Actions CI/CD.",
      "Understand distributed consensus basics, leader election, and zero-downtime deployments."
    ],
    technologies: ["Docker", "Docker Compose", "Nginx", "GitHub Actions", "Cloud (AWS/GCP/Render)", "Linux"],
    systemDesignFocus: "Reverse proxies, service discovery, leader election, API gateways, stateless horizontal scaling.",
    productionFocus: "Multi-stage Docker builds, non-root containers, healthchecks, CI/CD pipelines, secrets management.",
    projects: [
      {
        id: "9.1",
        level: 9,
        number: 1,
        title: "Containerized Full-Stack AI App with Docker Compose & Nginx",
        type: "guided",
        difficulty: "Intermediate-Advanced",
        estimatedHours: 14,
        techStack: ["Docker", "Docker Compose", "Nginx", "FastAPI", "React", "PostgreSQL", "Redis"],
        concepts: ["Multi-Stage Builds", "Reverse Proxy", "Container Networking", "Healthchecks"],
        problemStatement: "'It works on my machine' is unacceptable in production. Package a full-stack AI app (React + FastAPI + Worker + Postgres + Redis) behind an Nginx reverse proxy so the entire stack boots with one `docker compose up` command.",
        requirements: [
          "Write multi-stage Dockerfiles to keep image sizes small and run as non-root users.",
          "Configure `depends_on` with `condition: service_healthy`.",
          "Route `/api/*` to FastAPI and `/*` to React via Nginx.",
          "Persist Postgres data using named Docker volumes."
        ],
        tasks: [
          "Write optimized multi-stage Dockerfiles for backend & frontend",
          "Configure Nginx reverse proxy (`nginx.conf`)",
          "Write `docker-compose.yml` with networks, volumes & healthchecks",
          "Verify zero-config startup from a clean environment",
          "Document architecture & deployment commands"
        ],
        guidance: {
          problemUnderstanding: "Production apps rarely run as a single process. You have a frontend, API, background worker, database, and cache. Docker ensures every environment (dev, CI, prod) runs identical OS libraries and runtimes.",
          thinkingBeforeCoding: "Never bake `.env` secrets into a Docker image! Pass secrets at runtime via `env_file` or environment variables. Always use `.dockerignore` so you don't copy `node_modules`, `.venv`, or `.git` into the image.",
          taskBreakdown: [
            "Step 1: Add `/health` endpoint to FastAPI that checks DB & Redis connectivity.",
            "Step 2: Write multi-stage Dockerfile for FastAPI (builder -> slim runtime).",
            "Step 3: Write multi-stage Dockerfile for React (node build -> nginx static serve).",
            "Step 4: Write `nginx.conf` proxying `/api` to `backend:8000`.",
            "Step 5: Orchestrate all 5 services in `docker-compose.yml`."
          ],
          architecture: "[Browser] -> [Nginx :80] -> (/api -> [FastAPI :8000], / -> [React Static]) -> [Postgres + Redis + Worker].",
          dataAndApiDesign: "Healthcheck: `GET /health` -> `200 { 'status': 'ok', 'db': 'up', 'redis': 'up' }`.",
          logicFlow: "Startup Order: Postgres & Redis start -> healthchecks pass -> FastAPI & Worker start -> Nginx starts accepting traffic.",
          testingAndDebugging: "Run `docker compose down -v && docker compose up --build` to test a completely cold start.",
          deploymentAndCareer: "Deploy this stack to a cloud VM or PaaS and add the live URL to your portfolio!"
        }
      },
      {
        id: "9.2",
        level: 9,
        number: 2,
        title: "CI/CD Automated Testing, Linting & Deployment Pipeline",
        type: "independent",
        difficulty: "Intermediate-Advanced",
        estimatedHours: 10,
        techStack: ["GitHub Actions", "ruff", "pytest", "Docker Hub / GHCR"],
        concepts: ["Continuous Integration", "Container Registry", "Automated Security Scanning", "CD Triggers"],
        problemStatement: "Build a production-grade GitHub Actions CI/CD pipeline that automatically lints, runs unit/integration tests with Postgres/Redis service containers, builds a Docker image, and deploys on merge to `main`.",
        requirements: [
          "Run `ruff` / `mypy` and `pytest` on every Pull Request.",
          "Spin up ephemeral Postgres & Redis services inside GitHub Actions.",
          "Build and push tagged Docker images to GHCR on `main`.",
          "Block PR merges if any check fails."
        ],
        tasks: [
          "Write PR validation workflow (`.github/workflows/ci.yml`)",
          "Configure service containers in GitHub Actions",
          "Add Docker build & push workflow to GHCR",
          "Test failing PR vs passing PR behavior"
        ],
        understandingGuide: {
          whyItMatters: "Manual testing and manual deployments inevitably lead to broken production pushes.",
          coreIntuition: "CI/CD automates trust: every Pull Request must pass linting, type-checking, and real integration tests against ephemeral Postgres/Redis containers before merging.",
          architectureHint: "Use GitHub Actions service containers for Postgres/Redis and cache pip/Docker layers so pipelines run in minutes, not 15 minutes.",
          watchOutFor: "Leaking secrets in CI logs or deploying unpinned `:latest` tags instead of immutable commit-SHA Docker tags."
        }
      },
      {
        id: "9.3",
        level: 9,
        number: 3,
        title: "Distributed Task Scheduler with Leader Election & Fault Tolerance",
        type: "independent",
        difficulty: "Advanced",
        estimatedHours: 16,
        techStack: ["Python", "Redis (Redlock / Lease)", "PostgreSQL", "Docker"],
        concepts: ["Leader Election", "Distributed Locks & Leases", "Split-Brain Prevention", "Failover"],
        problemStatement: "If you run 3 replicas of a cron scheduler, every job would fire 3 times! Build a distributed scheduler where multiple nodes compete for a Redis lease, only the Leader schedules jobs, and a Follower takes over automatically if the Leader crashes.",
        requirements: [
          "Implement lease-based leader election with TTL renewal.",
          "Ensure at-most-once job triggering during normal operation.",
          "Simulate leader crash (`docker kill`) and verify automatic failover within TTL.",
          "Log leadership transitions clearly."
        ],
        tasks: [
          "Design lease acquisition & renewal protocol",
          "Implement scheduler nodes & worker execution",
          "Run 3 nodes in Docker Compose",
          "Kill leader node and verify seamless takeover"
        ],
        understandingGuide: {
          whyItMatters: "Running multiple replicas for high availability creates a new problem: scheduled cron jobs will execute N times unless nodes coordinate.",
          coreIntuition: "Use a time-bounded distributed lease (Redis `SET key val NX EX ttl`) so only the single Leader holding the active lease triggers jobs, and Followers take over if the lease expires.",
          architectureHint: "Renew the leader lease on a heartbeat shorter than the TTL (e.g., renew every 5s for a 15s TTL) and log all leadership transitions.",
          watchOutFor: "Clock skew or GC pauses causing a split-brain where an old leader thinks it still holds the lease after expiry."
        }
      },
      {
        id: "9.4",
        level: 9,
        number: 4,
        title: "Microservices E-Commerce Backend with API Gateway",
        type: "independent",
        difficulty: "Advanced",
        estimatedHours: 16,
        techStack: ["FastAPI", "Docker Compose", "Nginx / Traefik", "Redis", "PostgreSQL"],
        concepts: ["Service Boundaries", "Database-per-Service", "Async Events vs Sync HTTP", "Saga Pattern Basics"],
        problemStatement: "Split a monolith into 3 independent services (Auth/Users, Catalog/Orders, Notifications) behind an API Gateway, each owning its own database and communicating via REST + async events.",
        requirements: [
          "Enforce database-per-service (no cross-service SQL joins).",
          "Route external traffic through an API Gateway verifying JWTs.",
          "Handle order creation -> inventory reservation -> notification asynchronously.",
          "Document monolith vs microservices trade-offs honestly."
        ],
        tasks: [
          "Define service boundaries & API contracts",
          "Build 3 independent FastAPI services + separate DBs",
          "Configure API Gateway routing",
          "Test partial service failure & graceful degradation"
        ],
        understandingGuide: {
          whyItMatters: "Microservices solve organizational and scaling bottlenecks, but they introduce network latency, partial failures, and distributed data challenges.",
          coreIntuition: "Each service owns its own private database (no cross-service SQL joins) and communicates via explicit APIs or async events behind a single API Gateway.",
          architectureHint: "Keep synchronous HTTP calls minimal (e.g., Auth/Gateway) and use async events for cross-service workflows like order -> notification.",
          watchOutFor: "Building a 'distributed monolith' where 3 services must all be up simultaneously and share the same database tables."
        }
      },
      {
        id: "9.5",
        level: 9,
        number: 5,
        title: "Zero-Downtime Blue-Green Deployment & Auto-Scaling Setup",
        type: "independent",
        difficulty: "Advanced",
        estimatedHours: 14,
        techStack: ["Docker", "Nginx / Caddy", "Cloud Run / VPS", "k6 / Locust"],
        concepts: ["Blue-Green Deployment", "Graceful Shutdown (SIGTERM)", "Load Balancing", "Health Probes"],
        problemStatement: "Restarting a server during live traffic drops active user requests. Implement a Blue-Green deployment script and graceful `SIGTERM` shutdown handling so deployments cause zero dropped requests under active load.",
        requirements: [
          "Handle `SIGTERM` in FastAPI to drain in-flight requests before exiting.",
          "Run Blue and Green backend containers behind Nginx.",
          "Automate health check -> traffic switch -> old container drain.",
          "Verify 0% failed requests using `k6` or `locust` during a live deployment."
        ],
        tasks: [
          "Implement graceful shutdown & readiness probe",
          "Configure Blue-Green upstream switching in Nginx",
          "Write deployment switch script",
          "Run load test while deploying v1 -> v2 and verify 0 errors"
        ],
        understandingGuide: {
          whyItMatters: "Users shouldn't see `502 Bad Gateway` errors every time you deploy a new version of your app.",
          coreIntuition: "Blue-Green deployment runs the new version (Green) alongside the old (Blue), verifies Green's readiness probe, switches Nginx traffic, and lets Blue drain in-flight requests via `SIGTERM`.",
          architectureHint: "Distinguish `/health/live` (process is alive) from `/health/ready` (DB/Redis connected and ready for traffic).",
          watchOutFor: "Killing containers immediately with `SIGKILL`—always handle `SIGTERM` gracefully so active HTTP/LLM requests finish cleanly."
        }
      }
    ]
  },
  {
    id: 10,
    title: "Production Engineering, Monitoring & Capstone",
    shortTitle: "Production & Capstone",
    badge: "L10",
    accent: "#059669",
    objectives: [
      "Instrument systems with Prometheus metrics, Grafana dashboards, and OpenTelemetry tracing.",
      "Build resilient AI gateways with circuit breakers, provider fallbacks, and PII/injection guardrails.",
      "Load-test systems to find bottlenecks and optimize p95/p99 latency.",
      "Design, build, deploy, and present a flagship production AI SaaS Capstone."
    ],
    technologies: ["Prometheus", "Grafana", "OpenTelemetry", "Locust / k6", "FastAPI", "LangGraph", "Cloud"],
    systemDesignFocus: "End-to-end production architecture, SRE Golden Signals, multi-provider AI routing, multi-tenancy.",
    productionFocus: "Alerting rules, SLOs/SLIs, circuit breakers, load testing, security auditing, incident runbooks.",
    projects: [
      {
        id: "10.1",
        level: 10,
        number: 1,
        title: "Production Observability Stack (Prometheus, Grafana, OTel)",
        type: "guided",
        difficulty: "Advanced",
        estimatedHours: 14,
        techStack: ["FastAPI", "Prometheus", "Grafana", "OpenTelemetry", "Docker Compose"],
        concepts: ["Four Golden Signals", "Histograms (p95/p99)", "Distributed Tracing", "Alerting"],
        problemStatement: "Without observability, you are flying blind in production. Instrument a FastAPI + Worker + AI stack with OpenTelemetry traces and Prometheus metrics, and build a Grafana dashboard tracking the 4 Golden Signals (Latency, Traffic, Errors, Saturation).",
        requirements: [
          "Expose `/metrics` with request count, error rate, and latency histograms.",
          "Emit OpenTelemetry traces across FastAPI -> Redis -> Worker.",
          "Build a Grafana dashboard visualizing p50/p95/p99 latency and error rates.",
          "Configure an alert rule when 5xx error rate > 5% for 1 minute."
        ],
        tasks: [
          "Add `prometheus-fastapi-instrumentator` & custom AI token metrics",
          "Add OpenTelemetry tracing SDK",
          "Add Prometheus & Grafana to Docker Compose",
          "Build Golden Signals Grafana dashboard JSON",
          "Simulate an outage/latency spike and verify alert fires"
        ],
        guidance: {
          problemUnderstanding: "Logs tell you what happened in one request; Metrics tell you how healthy the whole system is over time; Traces show where time was spent across services.",
          thinkingBeforeCoding: "Averages lie! If 99 requests take 10ms and 1 takes 10,000ms, the average looks fine (~110ms) while 1% of users suffer horribly. Always use Histograms to track p95 and p99 latency.",
          taskBreakdown: [
            "Step 1: Expose Prometheus `/metrics` endpoint on FastAPI.",
            "Step 2: Add custom Counter/Histogram metrics for LLM latency & token usage.",
            "Step 3: Configure `prometheus.yml` to scrape FastAPI every 5s.",
            "Step 4: Provision Grafana connected to Prometheus.",
            "Step 5: Trigger synthetic errors and verify dashboard + alert."
          ],
          architecture: "[FastAPI + OTel] --(/metrics)--> [Prometheus] --> [Grafana Dashboards & Alerts].",
          dataAndApiDesign: "Metrics: `http_requests_total`, `http_request_duration_seconds_bucket`, `llm_tokens_used_total{model, type}`.",
          logicFlow: "Request arrives -> OTel starts root span -> Prometheus records start time -> Handler runs -> Histogram observes duration -> Prometheus scrapes `/metrics` -> Grafana renders p95.",
          testingAndDebugging: "Use a load script to generate 500 requests + 30 injected 500 errors and watch Grafana update live.",
          deploymentAndCareer: "Export your Grafana dashboard JSON into the repo so anyone can boot it."
        }
      },
      {
        id: "10.2",
        level: 10,
        number: 2,
        title: "Load-Tested & Circuit-Broken AI Gateway with Fallbacks",
        type: "independent",
        difficulty: "Advanced",
        estimatedHours: 16,
        techStack: ["FastAPI", "Redis", "Locust / k6", "OpenAI / Anthropic / Local"],
        concepts: ["Circuit Breaker Pattern", "Provider Failover", "Semantic Caching", "Load Testing"],
        problemStatement: "LLM APIs suffer rate limits and outages. Build a resilient AI Gateway that routes requests across primary and fallback LLM providers, trips a Circuit Breaker when a provider fails repeatedly, caches identical/semantic queries in Redis, and passes a `k6` load test.",
        requirements: [
          "Implement a 3-state Circuit Breaker (Closed -> Open -> Half-Open) per LLM provider.",
          "Automatically fail over from Provider A to Provider B when Open.",
          "Add Redis response caching + per-tenant token rate limiting.",
          "Load test with `k6` / `Locust` and document throughput & failover behavior."
        ],
        tasks: [
          "Implement Circuit Breaker state machine",
          "Build multi-provider adapter & automatic fallback",
          "Add semantic/exact cache & token rate limiter",
          "Run load test simulating primary provider outage"
        ],
        understandingGuide: {
          whyItMatters: "External LLM APIs experience rate limits and regional outages. A resilient AI Gateway keeps your product online when a provider degrades.",
          coreIntuition: "A Circuit Breaker (Closed -> Open -> Half-Open) stops wasting time and timeouts on a failing provider, immediately routing traffic to a fallback provider.",
          architectureHint: "Combine circuit breaking with Redis response caching and per-tenant token rate limiting, then prove it works under `k6` load testing.",
          watchOutFor: "Thundering herds when a circuit transitions to Half-Open—only allow a small probe of requests before fully closing the circuit."
        }
      },
      {
        id: "10.3",
        level: 10,
        number: 3,
        title: "Enterprise Multi-Tenant Agentic RAG Platform with RBAC",
        type: "independent",
        difficulty: "Advanced",
        estimatedHours: 18,
        techStack: ["FastAPI", "React", "PostgreSQL", "Qdrant", "LangGraph", "Docker"],
        concepts: ["Document-Level ACLs", "Multi-Tenant Vector Isolation", "PII Redaction", "Audit Logs"],
        problemStatement: "In enterprise RAG, an intern must never retrieve HR salary documents through the AI chatbot. Build a multi-tenant Agentic RAG platform with document-level RBAC enforced *inside* the vector search filter, PII redaction, and full audit logging.",
        requirements: [
          "Enforce tenant + role metadata filters at retrieval time (before LLM ever sees chunks).",
          "Redact PII (emails, phone numbers, SSNs) before sending prompts to external LLMs.",
          "Log every query, retrieved doc IDs, and user ID to an immutable audit log.",
          "Deploy with full Docker Compose + CI."
        ],
        tasks: [
          "Design tenant + role ACL schema & Qdrant payload filters",
          "Implement PII redaction middleware",
          "Integrate Agentic RAG with strict ACL enforcement",
          "Write security tests proving zero cross-tenant/cross-role leakage"
        ],
        understandingGuide: {
          whyItMatters: "In enterprise AI, leaking another tenant's or another role's private document through RAG is a critical security failure.",
          coreIntuition: "Never filter permissions *after* the LLM generates an answer—enforce `tenant_id` and `role` filters *inside* the Vector DB query before chunks ever enter the prompt.",
          architectureHint: "Add a PII redaction layer before external LLM calls and write every query + retrieved doc IDs to an immutable audit log.",
          watchOutFor: "Metadata filter bypasses or forgetting to re-index permissions when a document's access role changes."
        }
      },
      {
        id: "10.4",
        level: 10,
        number: 4,
        title: "Real-Time Streaming AI System with Guardrails",
        type: "independent",
        difficulty: "Advanced",
        estimatedHours: 16,
        techStack: ["FastAPI", "Server-Sent Events (SSE)", "React", "Guardrails", "Redis"],
        concepts: ["Token Streaming (SSE)", "Input/Output Guardrails", "Prompt Injection Defense", "Time-to-First-Token (TTFT)"],
        problemStatement: "Users hate staring at a spinner for 10 seconds. Build a streaming AI chat system using Server-Sent Events (SSE) that optimizes Time-to-First-Token (TTFT) while running async input/output safety guardrails.",
        requirements: [
          "Stream LLM tokens end-to-end via SSE (`text/event-stream`) from FastAPI to React.",
          "Run fast input guardrails (prompt injection / toxicity check) before starting stream.",
          "Handle client cancellation (`AbortController`) to stop LLM generation and save tokens.",
          "Measure and log Time-to-First-Token (TTFT)."
        ],
        tasks: [
          "Implement async SSE streaming endpoint in FastAPI",
          "Build React streaming markdown renderer with Stop button",
          "Add input/output guardrails & cancellation handling",
          "Measure TTFT and total generation latency"
        ],
        understandingGuide: {
          whyItMatters: "Streaming tokens via Server-Sent Events (SSE) makes a 6-second LLM response feel instant by optimizing Time-to-First-Token (TTFT).",
          coreIntuition: "Stream chunks as `text/event-stream` from FastAPI to React, run fast input guardrails upfront, and propagate client cancellations (`AbortController`) to stop wasting tokens.",
          architectureHint: "Buffer or run lightweight streaming output checks so unsafe responses are caught without destroying perceived streaming speed.",
          watchOutFor: "Nginx or reverse-proxy response buffering! Disable proxy buffering (`X-Accel-Buffering: no`) so tokens arrive immediately instead of in one giant batch."
        }
      },
      {
        id: "10.5",
        level: 10,
        number: 5,
        title: "Capstone: End-to-End Scalable Production AI SaaS",
        type: "independent",
        difficulty: "Production Capstone",
        estimatedHours: 24,
        techStack: ["React", "FastAPI", "PostgreSQL", "Redis", "Qdrant", "LangGraph", "MCP", "Docker", "Grafana", "Cloud"],
        concepts: ["Full-Stack Architecture", "Agentic AI", "Distributed Workers", "CI/CD", "Observability", "Cloud Deployment"],
        problemStatement: "Design, architect, build, test, and deploy your own original Production AI SaaS from scratch (e.g., AI Support Copilot, Autonomous Research Workspace, or DevOps Incident Triage Assistant) combining everything from Levels 1–10.",
        requirements: [
          "Complete HLD/LLD architecture document & database ER diagram.",
          "Authenticated multi-user full-stack app (React + FastAPI + Postgres + Redis).",
          "Agentic AI / RAG workflow with tool integrations (MCP) and evaluation suite.",
          "Containerized with Docker Compose, CI/CD via GitHub Actions, and deployed live.",
          "Observability dashboard (metrics, token cost, traces) + incident runbook."
        ],
        tasks: [
          "Write Architecture RFC & ER diagram",
          "Build backend API, DB, auth & async workers",
          "Build Agentic RAG / Multi-Agent core + evaluation suite",
          "Build polished React frontend",
          "Set up Docker, CI/CD, Prometheus/Grafana & deploy to cloud",
          "Publish comprehensive README, demo video & LinkedIn showcase"
        ],
        understandingGuide: {
          whyItMatters: "This Capstone proves you can take an ambiguous real-world problem and ship a complete, scalable, observable production AI system from scratch.",
          coreIntuition: "Start with an Architecture RFC (problem, HLD/LLD, DB schema, failure modes, SLOs) before writing code, then build iteratively with tests, Docker, CI/CD, and monitoring.",
          architectureHint: "Combine your strongest patterns: React + FastAPI + Postgres + Redis + Vector DB + LangGraph/MCP + Prometheus/Grafana + GitHub Actions.",
          watchOutFor: "Over-engineering scope before having a working end-to-end vertical slice—ship a clean v1 core first, then layer on observability, load testing, and polish."
        }
      }
    ]
  }
];
