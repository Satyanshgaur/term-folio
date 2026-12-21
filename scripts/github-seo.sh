#!/usr/bin/env bash
# Sets keyworded descriptions, topics and homepage on the flagship repos so GitHub search, Google X-ray
# (site:github.com "CUDA" ...) and recruiter tools such as Juicebox find them. Edits PUBLIC repo metadata.
# Review, then run:  bash scripts/github-seo.sh        (re-runnable; topics are additive)
# Descriptions use only claims already on the site (facts.ts). Undo any of it from the repo's settings page.
set -euo pipefail
U=Satyanshgaur
SITE=https://satyansh.indevs.in

edit() { # repo, description, topics (comma separated), homepage(optional)
  local repo=$1 desc=$2 topics=$3 home=${4:-}
  local args=(--description "$desc")
  [ -n "$home" ] && args+=(--homepage "$home")
  IFS=',' read -ra T <<<"$topics"
  for t in "${T[@]}"; do args+=(--add-topic "$t"); done
  echo "-> $U/$repo"; gh repo edit "$U/$repo" "${args[@]}"
}

edit PIPEPYE "GPU-accelerated LP/MILP/QP optimization solver in C++20/CUDA: dual simplex, PDHG on GPU, presolve, branch and bound. Matches or beats HiGHS on 8 of 12 Netlib instances." \
  "cuda,cpp20,gpu,optimization,linear-programming,milp,solver,simplex,pdhg,hpc" "$SITE/projects"
edit PEFT-Benchmarking "Benchmark of full fine-tuning vs LoRA, AdaLoRA, Prefix Tuning and IA3 on BERT/DistilBERT (SST-2, MRPC, RTE): accuracy, VRAM, training time, seed variance." \
  "peft,lora,adalora,prefix-tuning,ia3,fine-tuning,llm,benchmark,huggingface,pytorch" "$SITE/minddump/peft-failure-modes"
edit vaad "Hindi/Hinglish tool calls for open models: a value guard between speech-to-text and agent tools (library, CLI, Pipecat, LiveKit, OpenAI-compatible gateway)." \
  "hindi,hinglish,tool-calling,function-calling,speech-to-text,llm,agents,pipecat,livekit,small-language-models" "$SITE/projects"
edit RainCast "Physics-informed satellite communication simulator with inverse rain-rate retrieval and real-world climatology validation." \
  "satellite-communication,rain-attenuation,itu-r,simulation,physics-informed,machine-learning,kaggle,python"
edit CommuneOS "Multi-agent FastAPI platform that personalises community experiences: 6 agents, 28 endpoints. Winner, Paytm GenAI Hackathon 2026." \
  "multi-agent,llm-agents,fastapi,chromadb,rag,hackathon,python" "$SITE/projects"
edit RecalNet "Persistent graph memory framework for local LLM systems: knowledge graph, GraphRAG-style retrieval, SQLite, Ollama." \
  "llm-memory,knowledge-graph,graphrag,local-llm,ollama,sqlite,rag,python" "$SITE/projects"
# makaar already has good topics; add the model/runtime names people search for.
gh repo edit "$U/makaar" --add-topic paddleocr --add-topic vision-language-model --add-topic desktop-app --add-topic offline-first --add-topic rust
echo done
