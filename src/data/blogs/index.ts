export interface BlogData {
  id: string;
  title: string;
  date: string;
  topic: string;
  readTime?: string;
  summary: string;
  content: string;
  tags?: string[];
  externalUrl?: string;
}

export const blogs: BlogData[] = [
  {
    id: "hpc-kernels",
    title: "Writing Custom HPC Kernels: Memory Latency Barriers & Bank Conflicts",
    date: "FEB 2026",
    topic: "Performance Engineering",
    readTime: "7 min read",
    tags: ["CUDA", "C++20", "GPU Architecture", "Shared Memory", "HPC"],
    summary: "Exploring the complexities of hardware-aware software, warp scheduling, and eliminating shared memory bank conflicts in extreme-scale parallel architectures.",
    content: `
In systems programming, we often treat hardware as an abstract mathematical entity. However, at extreme scales—when training LLMs or writing high-throughput inference engines—the physical reality of the machine dictates the software architecture.

Cache hierarchies, PCIe lane saturation, warp scheduling, and memory controller contention are not low-level trivia; they define the performance ceiling of modern compute.

## The Memory Bottleneck: Latency Hides Behind Throughput
When working with high-throughput inference engines, the primary enemy is memory latency. While modern GPUs boast terabytes per second of raw HBM bandwidth, uncoalesced memory access or sub-optimal warp scheduling wastes precious cycles waiting on DRAM bus transactions.

Shared memory on GPUs is one of our most potent weapons: it acts as a programmable L1 cache running at tens of terabytes per second. But naive utilization leads straight into bank conflicts.

## Shared Memory Banking and Conflicts
NVIDIA GPUs structure shared memory into 32 banks (each 4 bytes wide). If two or more threads in a single warp access different addresses residing in the exact same memory bank, the GPU hardware must serialize the accesses.

\`\`\`cpp
// Naive 2D Matrix Transpose Kernel with Bank Conflicts
__global__ void transposeNaive(float *odata, const float *idata, int width, int height) {
    __shared__ float tile[32][32]; // 32 banks: tile[y][x] causes simultaneous bank hits!
    int x = blockIdx.x * 32 + threadIdx.x;
    int y = blockIdx.y * 32 + threadIdx.y;
    
    if (x < width && y < height) {
        tile[threadIdx.y][threadIdx.x] = idata[y * width + x];
    }
    __syncthreads();
    
    // Bank conflict happens here during reading column-wise
    x = blockIdx.y * 32 + threadIdx.x;
    y = blockIdx.x * 32 + threadIdx.y;
    if (x < height && y < width) {
        odata[y * height + x] = tile[threadIdx.x][threadIdx.y];
    }
}
\`\`\`

By introducing a single float of padding—declaring \`__shared__ float tile[32][33];\`—the stride shifts bank allocations by 1 for each row, transforming an 8-way or 16-way serialized bank conflict into single-cycle parallel lookups across all 32 threads.

## Kernel Fusion & Instruction-Level Parallelism
Beyond memory layouts, kernel fusion reduces redundant round-trips to global memory. Fusing activation functions (like SiLU or GeLU) directly into GEMM epilogues yields massive speedups because registers are reused before intermediate activations ever touch high-latency VRAM.
`
  },
  {
    id: "cuda-perf",
    title: "CUDA Memory Hierarchy Optimization: From DRAM to Registers",
    date: "JAN 2026",
    topic: "GPU Architecture",
    readTime: "6 min read",
    tags: ["CUDA", "Registers", "Memory Coalescing", "PTX"],
    summary: "Deep dive into register pressure, memory coalescing, and throughput maximization across CUDA streaming multiprocessors.",
    content: `
Understanding how data flows through the silicon is essential for writing efficient CUDA code. In this piece, we map out the hierarchy from global HBM/GDDR memory down to streaming multiprocessor (SM) registers, exploring how register pressure impacts occupancy.

## Register Pressure & Warp Occupancy
Every SM has a finite budget of registers (e.g. 64K 32-bit registers on Ampere/Ada Lovelace). If a single thread uses 64 registers, an SM can schedule fewer concurrent warps. Counter-intuitively, reducing register pressure through register spilling or compiler hints (\`__launch_bounds__\`) can significantly improve latency hiding.

## Memory Coalescing Rules
Whenever a warp executes a load instruction from global memory, the memory controller analyzes the addresses requested by all 32 threads. If those addresses fall within a contiguous 128-byte cache line, the transaction is fulfilled in a single memory transaction. 

Scattered or unaligned accesses force the hardware to issue up to 32 independent transactions, cutting effective memory bandwidth to a fraction of hardware specs.
`
  },
  {
    id: "communeos-development-story",
    title: "Behind CommuneOS: Building a Cooperative Multi-Agent Network (Paytm Hackathon Winner)",
    date: "JUL 2026",
    topic: "Software Architecture",
    readTime: "9 min read",
    tags: ["Multi-Agent", "FastAPI", "agentfield", "ChromaDB", "Hackathon"],
    summary: "An inside look at designing, building, and optimizing CommuneOS, a 6-agent cooperative network powered by FastAPI, agentfield, and ChromaDB that secured 1st Place at the Paytm Hackathon.",
    content: `
Modern developer communities suffer from a major design flaw: **static curation**. Everyone who joins a community—from first-year university students to principal kernel engineers—is greeted with the exact same welcome message, the same generic channel list, and the same list of resources. 

At the **Paytm Hackathon**, we set out to build a solution: **CommuneOS (CommunityOS)**. By deploying a team of specialized, cooperating AI agents on top of a semantic memory layer, we turned community onboarding and management into a dynamic, personalized experience. This engineering post-mortem breaks down how we built the system that took home **1st Place**.

## The Challenge: Why Single Agents Fail
Initially, we considered a single large LLM agent to handle user profiling, channel mapping, roadmap generation, and mentor matching. However, in our local-first prototyping environment, this approach suffered from:
1. **Context Pollution**: Merging RAG data for channels, events, study guides, and mentors into a single context window bloated token usage and degraded reasoning quality.
2. **High Latency**: The LLM had to perform long sequential chains of thought, pushing API response times past 15 seconds.
3. **Fragile Schemas**: Single prompts generating complex, nested JSON schemas for four different tasks frequently failed validation.

Our solution was to partition intelligence into a **Multi-Agent Network** utilizing the **agentfield SDK**, where each agent has a single, stateless, well-defined responsibility.

## The Multi-Agent Network Architecture
In CommuneOS, a centralized Orchestrator manages the workflow execution pipeline, passing data sequentially between agents:

1. **Identity Agent**: Examines bios, message logs, and profile tags. It classifies skill confidence (Beginner, Intermediate, Advanced, Expert), detects technical stacks, and recognizes preferred learning styles.
2. **Discovery Agent**: Matches relevant community channels, study guides, and upcoming events to the user.
3. **Learning Agent**: Builds a personalized multi-week milestone learning roadmap and a daily checklist.
4. **Mentor Agent**: Queries the mentor directory using cosine-similarity search, evaluates alignment, and suggests the top matched expert mentors with explicit reasonings.
5. **Community Health Agent**: Periodically inspects activity logs, flagging unanswered newcomer posts and predicting churn risks.
6. **Organizer Agent**: Aggregates health metrics and feedback to generate a clean, prioritized dashboard of action tasks for community managers.

## Ingestion & The PDF RAG Pipeline
During user registration, members upload their resume or developer bio:
- **Text Extraction**: The FastAPI backend receives the PDF and uses PyMuPDF (\`fitz\`) to extract raw text blocks.
- **Structured Parsing**: We run a JSON-structured LLM prompt to map text into a schema (Education, Experience, Skills, Projects, Goals).
- **Local Keyword Fallback**: If Groq or OpenRouter rate limits us, the system falls back to a regex-based keyword parser that extracts 30+ core languages/frameworks and populates the database automatically.
- **Vector Storage**: The parsed profile is split into semantic chunks and indexed inside a local **ChromaDB** instance.

## Optimizing Latency and Testing
Building a complex multi-agent app in a 36-hour hackathon requires robust validation. We built a validation suite with:
- **Mock-Override Isolation**: We patched external LLM calls to use cached mock files in testing, allowing us to execute integration and schema alignment tests in under 230ms.
- **CacheService**: A local CacheService implements a 1-hour TTL on multi-agent execution output to prevent unnecessary LLM runs.
`
  },
  {
    id: "peft-failure-modes",
    title: "Why LoRA Collapsed on MRPC: Failure Modes in Parameter-Efficient Fine-Tuning",
    date: "AUG 2026",
    topic: "Deep Learning & PEFT",
    readTime: "8 min read",
    tags: ["PyTorch", "PEFT", "LoRA", "NLP", "Benchmarking"],
    summary: "A deep empirical investigation into why LoRA and AdaLoRA degraded to 68.4% accuracy on MRPC paraphrase detection while Prefix Tuning achieved 73.1%.",
    content: `
Parameter-Efficient Fine-Tuning (PEFT) methods like LoRA (Low-Rank Adaptation) are celebrated as the gold standard for tuning foundational transformers. By freezing the pre-trained weights W_0 and training low-rank factorized matrices ΔW = B · A with rank r << d, practitioners routinely achieve full fine-tuning performance while cutting trainable parameter counts by 99%.

However, empirical evaluation across varied task modalities reveals critical blind spots. In our reproducible benchmarking framework evaluating BERT and DistilBERT across GLUE tasks over three independent random seeds, LoRA exhibited unexpected degradation on sentence-pair paraphrase detection.

## The Mystery: SST-2 vs. MRPC
On SST-2 (single-sentence sentiment analysis), LoRA matched 97% of DistilBERT Full-FT accuracy while requiring **46% less VRAM and 98.8% fewer trainable parameters**. The low-rank hypothesis held up gracefully.

Yet on MRPC (Microsoft Research Paraphrase Corpus), both LoRA and AdaLoRA collapsed to the naive majority-class baseline of **68.4% accuracy**. Meanwhile, **Prefix Tuning** with virtual token keys and values maintained stability and reached **73.1%**.

## Why Did Low-Rank Adaptation Struggle?
When we inspected the attention projection gradients and singular value distributions across intermediate layers, several underlying dynamics became apparent:

1. **Syntactic Alignment vs. Lexical Overlap**: MRPC sentence pairs often have heavy lexical overlap with inverted negation or subtly shifted clauses. Full fine-tuning rewrites the multi-head self-attention interaction between pair tokens.
2. **Rank Bottleneck in Cross-Sentence Attention**: When adapting only query and value matrices (W_q, W_v) with low rank (r=4 or r=8), the low-rank delta ΔW lacks the representational capacity to modulate cross-sentence token binding without perturbing intra-sentence embeddings.
3. **Prefix Tuning Decoupling**: Prefix Tuning introduces continuous, task-specific virtual prompt vectors at every layer. Because these virtual tokens interact directly in the softmax attention scores rather than constraining weight matrices to low-rank manifolds, they steer self-attention without restricting parameter rank.

## Engineering Takeaways for Production Fine-Tuning
- Never assume LoRA is universal across all NLP task distributions.
- For semantic similarity and paraphrase detection with high lexical overlap, benchmark Prefix Tuning and evaluate higher rank thresholds (r ≥ 16) on key and output projection layers.
- Always report multi-seed confidence intervals: seed variance on small corpora like MRPC frequently exceeds the gap between tuning methodologies.
`
  },
  {
    id: "raincast-telemetry-retrieval",
    title: "RainCast: Physics-Grounded Rainfall Retrieval from Satellite Telemetry",
    date: "JUL 2026",
    topic: "Scientific ML",
    readTime: "8 min read",
    tags: ["NumPy", "Numba JIT", "XGBoost", "SGP4", "ITU-R"],
    summary: "How we extracted centimeter-scale rainfall measurements from 10-30 GHz satellite carrier attenuation and uncovered antenna tracking jitter as the hidden bottleneck.",
    content: `
Ground-based weather radars and optical rain gauges provide high-resolution precipitation data in major metropolitan areas, but their coverage degrades sharply over maritime regions, mountainous terrain, and rural expanses. 

Satellite communication links operating in Ku and Ka bands (10 to 30 GHz) suffer from severe atmospheric rain fading: raindrops absorb and scatter radiofrequency signals. In **RainCast**, we inverted this engineering vulnerability into a high-precision meteorological sensor.

## The Physics Pipeline: Maseng-Bakken & ITU-R Models
Electromagnetic wave attenuation due to rain is governed by the empirical power-law:
γ_R = a · R^b
where γ_R is specific attenuation in dB/km, R is rainfall intensity in mm/hr, and a, b are frequency and polarization dependent coefficients defined in ITU-R Recommendation P.838.

Simulating dynamic low-Earth orbit (LEO) and medium-Earth orbit (MEO) constellations requires computing satellite slant paths through time-varying atmospheric layers. We coupled SGP4 orbital propagation with Maseng-Bakken stochastic processes to model synthetic rain field dynamics.

## Accelerating Orbital Attenuation with Numba JIT
Executing SGP4 orbital propagation for 1,300+ satellites and calculating geometric intersection angles with ground terminals is computationally heavy in pure Python.

By refactoring the spatial coordinate transformation and atmospheric slant-path integration into pure C-contiguous arrays and compiling with **Numba JIT (\`@jit(nopython=True, fastmath=True, parallel=True)\`)**, we achieved:
- **275,000 evaluation steps per second** throughput.
- A **192x speedup** over vectorized NumPy baseline implementations.
- Sub-75 microsecond evaluation latency per satellite-station link.

## The Hidden Bottleneck: Antenna Tracking Error
When benchmarking regression models (Gradient Boosted Trees / XGBoost, Multilayer Perceptrons, and Joint Convolutional Networks), we discovered a critical operational insight:

Synthetic models trained under ideal tracking assumptions achieved near-perfect R² ≥ 0.996. However, when physical antenna mechanical tracking jitter exceeded just **0.05 degrees**, model performance degraded by **61.6%**. The receiver cannot distinguish between link attenuation caused by rain absorption versus mispointing signal loss unless frequency-differential telemetry is introduced.
`
  },
  {
    id: "arch-tty-developer-setup",
    title: "Living in an Arch Linux TTY: Zero-Overhead AI & CUDA Development",
    date: "MAY 2026",
    topic: "Linux & Tooling",
    readTime: "5 min read",
    tags: ["Arch Linux", "TTY", "CUDA", "Neovim", "Tmux"],
    summary: "Why stripping out Wayland, X11, and desktop compositors for pure TTY + tmux + Neovim frees up every megabyte of VRAM and CPU cycle for local LLM inference.",
    content: `
Ask any modern software developer to describe their workstation, and they will tell you about desktop environments, Electron apps, multi-monitor display servers, and memory-hungry GUI editors.

For deep learning systems research and custom CUDA kernel engineering on local hardware, every wasted background thread, compositor composition cycle, and megabyte of VRAM matters. That is why my daily driver is an **Arch Linux TTY**.

## Why the TTY?
1. **Zero VRAM Overhead**: Modern compositors like GNOME Mutter or KDE KWin allocate OpenGL/Vulkan swapchains and texture buffers directly in GPU memory, often consuming 400MB to 1.2GB of VRAM just to render empty desktop windows. In a pure Linux TTY using the kernel DRM/KMS framebuffer, the GPU remains completely unallocated: 100% of VRAM is available for model weights and CUDA execution.
2. **Deterministic Latency**: Desktop compositors introduce frame pacing, V-sync buffering, and context switching. In a TTY with a raw virtual console, keyboard input latency is sub-millisecond.
3. **Forced Modularity**: When you cannot rely on floating windows, you master unix pipelines, tmux sessions, and scriptable tooling.

## The Core Toolchain
- **Console Environment**: Linux KMS console with \`fbterm\` or native kernel VT with Terminus font (high DPI bitmap font rendered directly to framebuffer).
- **Session Multiplexing**: \`tmux\` with custom keybindings, persistent named sessions for training monitoring, kernel compilation, and profiling.
- **Editor**: \`neovim\` configured in Lua with Treesitter and clangd for modern C++20 and CUDA language servers.
- **Hardware Monitoring**: \`nvtop\` and \`btop\` for real-time GPU compute and memory bandwidth inspection.

When your development environment boots in 1.4 seconds into a silent shell, you focus entirely on the code and the silicon.
`
  },
  {
    id: "java-task-engine",
    title: "Writing a High-Throughput Multithreaded TCP Server Without Netty or Frameworks",
    date: "MAR 2026",
    topic: "Low-Level Networking",
    readTime: "6 min read",
    tags: ["Java", "Sockets", "Concurrency", "POSIX", "Threading"],
    summary: "Architecting a raw socket server with zero external dependencies, lock-guarded concurrent worker pools, and sub-millisecond dispatch.",
    content: `
In enterprise application development, engineers reflexively reach for heavy asynchronous networking frameworks like Netty, Spring WebFlux, or gRPC. But building a high-throughput server using only raw TCP sockets and language primitives is the fastest way to understand concurrency bottlenecks.

## Architectural Separation of Concerns
Our goal was to design a lightweight TCP task execution engine with zero runtime dependencies capable of handling hundreds of concurrent client connections with deterministic dispatch times.

The architecture decouples into three clean layers:
1. **Listener Thread**: A single non-blocking listener managing \`ServerSocket\` accepting incoming connections and wrapping client streams into isolated request contexts.
2. **Worker Pool & Queue**: A bounded \`ArrayBlockingQueue\` paired with an explicit thread pool to guarantee that thread allocation never grows unbounded during load spikes.
3. **Client Isolation**: Per-client read buffers and strict timeouts prevent Slowloris style starvation.

## Concurrency Pitfalls: Contention and Deadlock
In multithreaded socket programming, naive synchronization around socket read/write operations causes lock contention across worker threads. 

By partitioning client sessions with lock-free atomics (\`AtomicLong\` request counters) and decoupled output channels, tasks execute independently without holding mutexes on shared connection maps.
`
  }
];
