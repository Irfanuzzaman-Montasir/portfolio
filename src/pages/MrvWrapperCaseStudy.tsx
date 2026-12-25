import { Link } from 'react-router-dom'
import { AlertCircle, ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { MRV_REPO_URL } from '../data/projects'
import { MrvPipelineDiagram } from '../components/Diagrams'
import { SeoHead } from '../components/SeoHead'

const USAGE_SNIPPET = `from greenmrv import mrv_run

with mrv_run(
    experiment_name="mlp_synthetic_4min",
    model_name="SimpleMLP",
    dataset_name="SyntheticGaussian",
    epochs=3,
    batch_size=256,
    region="local_grid"
):
    train_model()`

const JSON_SCHEMA_SNIPPET = `{
  "schema_version": "0.1",
  "mrv_id": "MRV-<uuid4>",
  "experiment": { "experiment_name": "...", "model_name": "...", "dataset_name": "..." },
  "training":   { "framework": "PyTorch", "framework_version": "...", "epochs": 3, "batch_size": 256 },
  "hardware":   { "gpu_type": "...", "num_gpus": 0, "cpu_type": "...", "ram_gb": 16, "region": "local_grid" },
  "energy_emissions": {
    "measurement_tool": "CodeCarbon",
    "energy_kwh": 0.0042,
    "co2_kg": 0.0018,
    "duration_seconds": 240
  },
  "timestamps": { "start_time": "...Z", "end_time": "...Z" },
  "integrity": {
    "hash_alg": "sha256",
    "json_canonicalization": "sort_keys=true, separators=(',',':')",
    "json_sha256": "<canonical_sha256_hex>",
    "blockchain_network": "ganache-local",
    "contract_address": "0x...",
    "tx_hash": "0x..."
  }
}`

const SOLIDITY_SNIPPET = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

contract MRVRegistry {
    struct MRVRecord { bytes32 hash; uint256 timestamp; address submitter; }
    mapping(string => MRVRecord) private records;

    function registerMRV(string calldata mrvId, bytes32 hash) external {
        require(bytes(mrvId).length > 0, "MRV ID required");
        require(records[mrvId].timestamp == 0, "MRV already registered");
        records[mrvId] = MRVRecord(hash, block.timestamp, msg.sender);
        emit MRVRegistered(mrvId, hash, block.timestamp, msg.sender);
    }

    function getMRV(string calldata mrvId)
        external view returns (bytes32 hash, uint256 timestamp, address submitter)
    { ... }
}`

export function MrvWrapperCaseStudy() {
  return (
    <>
      <SeoHead
        title="Blockchain-Assisted Green MRV Wrapper Case Study | Irfanuzzaman Montasir"
        description="Accurate technical walkthrough of greenmrv: Python CodeCarbon wrapper for ML workloads, canonical SHA-256 hashing, Solidity MRVRegistry on local Ganache, and Streamlit integrity verification."
      />

      <article className="mx-auto max-w-5xl px-5 pt-10 pb-20 sm:px-8 md:pt-14 md:pb-28">
        <Link
          to="/#academic-projects"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>

        {/* Header */}
        <header className="mt-8 border-b border-line pb-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
            <span>Case Study 03 · Sustainability Technology</span>
            <span className="text-line-strong">·</span>
            <span className="text-muted">Prototype · schema v0.1</span>
          </div>

          <h1 className="mt-4 font-serif text-4xl font-normal leading-[1.1] tracking-[-0.02em] text-ink md:text-[3.1rem]">
            Blockchain-Assisted Green MRV Wrapper
          </h1>

          <p className="mt-4 max-w-3xl text-[16.5px] leading-relaxed text-muted">
            A lightweight Python package (<code className="rounded-[2px] bg-sand px-1.5 font-mono text-[14px] text-ink">greenmrv</code>) implementing Measurement, Reporting, and Verification (MRV) for machine learning training runs, combining CodeCarbon tracking, canonical SHA-256 hashing, local Ethereum anchoring via Ganache, and a Streamlit verification UI.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={MRV_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-ink px-4 py-2 text-[13px] font-medium text-canvas transition-colors hover:bg-accent"
            >
              Inspect Repository on GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-surface p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">Package</p>
              <p className="mt-1 font-mono text-sm font-medium text-ink">greenmrv v0.1.0</p>
            </div>
            <div className="bg-surface p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">Measurement</p>
              <p className="mt-1 text-sm font-medium text-ink">CodeCarbon CSV</p>
            </div>
            <div className="bg-surface p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">Chain (Local)</p>
              <p className="mt-1 text-sm font-medium text-ink">Ganache · solc 0.8.17</p>
            </div>
            <div className="bg-surface p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">Verification</p>
              <p className="mt-1 text-sm font-medium text-ink">Streamlit UI</p>
            </div>
          </div>
        </header>

        {/* Problem & Objectives */}
        <section className="grid gap-8 border-b border-line py-10 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl text-ink">Problem Statement</h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
              Training machine learning models consumes measurable electricity and generates carbon emissions, yet standalone CSV or JSON sustainability logs can be silently edited after a run. Reviewers lack both a standardized experiment record and an independent integrity check confirming the report was not altered.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-ink">Objectives</h2>
            <ul className="mt-3 space-y-2 text-[14.5px] leading-relaxed text-muted">
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Wrap any ML training script with minimal friction using a single Python context manager.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Emit consistent, machine-readable MRV JSON records capturing hardware, framework, energy, and emissions.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Prove post-run integrity via canonical SHA-256 hashing anchored to a Solidity smart contract with a simple reviewer UI.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Verified 6-step Pipeline */}
        <section className="border-b border-line py-10">
          <div className="mb-5">
            <h2 className="font-serif text-2xl text-ink md:text-[1.9rem]">Actual Functionality &amp; Architecture</h2>
            <p className="mt-2 max-w-3xl text-[14.5px] leading-relaxed text-muted">
              Directly inspected from <code className="font-mono text-[13px] text-ink">src/greenmrv/</code>. Every module maps cleanly to a step in the MRV lifecycle:
            </p>
          </div>

          <MrvPipelineDiagram />

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {[
              {
                file: 'framework.py & hardware.py',
                desc: 'Auto-detects installed ML libraries (priority: PyTorch → TensorFlow → JAX → numpy) via importlib.metadata, plus CPU brand (py-cpuinfo), system RAM (psutil), and optional NVIDIA GPU count/name (pynvml).',
              },
              {
                file: 'core.py & codecarbon_csv.py',
                desc: 'Starts CodeCarbon EmissionsTracker inside the mrv_run context manager, stops on exit (inside finally), parses the last CSV row for energy_kwh and co2_kg, and computes elapsed seconds.',
              },
              {
                file: 'integrity.py',
                desc: 'Removes the integrity block before hashing, recursively sorts keys, removes whitespace with separators=(",",":"), UTF-8 encodes, and returns a lowercase SHA-256 hex digest.',
              },
              {
                file: 'blockchain_ganache.py & verify_streamlit.py',
                desc: 'Compiles MRVRegistry.sol (solc 0.8.17), connects to Ganache RPC (127.0.0.1:7545), registers the bytes32 digest, and lets reviewers upload JSON + enter mrv_id in Streamlit to check VALID, TAMPERED, or NOT FOUND.',
              },
            ].map((mod) => (
              <div key={mod.file} className="rounded-sm border border-line bg-surface p-4">
                <p className="font-mono text-xs font-medium text-accent">{mod.file}</p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{mod.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Real Code / Schema Excerpts */}
        <details className="border-b border-line py-8">
          <summary className="flex items-center justify-between gap-4 font-serif text-xl text-ink">
            Code &amp; schema examples <span className="font-sans text-sm text-accent">Show details +</span>
          </summary>
          <div className="disclosure-content">
          <p className="mt-2 text-sm text-muted">
            Representative excerpts from <code className="font-mono">examples/train_dummy_model.py</code>, <code className="font-mono">schema.py</code>, and <code className="font-mono">MRVRegistry.sol</code> (illustrative sample numbers shown in JSON preview).
          </p>

          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <div className="flex flex-col overflow-hidden rounded-sm border border-line bg-ink text-canvas">
              <div className="border-b border-canvas/10 px-4 py-2.5 font-mono text-[11px] text-canvas/65">
                Python Integration · mrv_run()
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-canvas/90">
                <code>{USAGE_SNIPPET}</code>
              </pre>
            </div>

            <div className="flex flex-col overflow-hidden rounded-sm border border-line bg-ink text-canvas">
              <div className="border-b border-canvas/10 px-4 py-2.5 font-mono text-[11px] text-canvas/65">
                Smart Contract · MRVRegistry.sol
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-canvas/90">
                <code>{SOLIDITY_SNIPPET}</code>
              </pre>
            </div>
          </div>

          <div className="mt-5 overflow-hidden rounded-sm border border-line bg-ink text-canvas">
            <div className="border-b border-canvas/10 px-4 py-2.5 font-mono text-[11px] text-canvas/65">
              Standardized Output Structure · schema.py (v0.1, illustrative values for energy/hash fields)
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-canvas/90">
              <code>{JSON_SCHEMA_SNIPPET}</code>
            </pre>
          </div>
          </div>
        </details>

        {/* Honest Prototype Limitations & Roadmap */}
        <section className="grid gap-6 border-b border-line py-10 md:grid-cols-2">
          <div className="rounded-sm border border-line bg-canvas p-6">
            <h2 className="flex items-center gap-2 font-serif text-xl text-ink">
              <AlertCircle className="h-4 w-4 text-accent" />
              Current Prototype Limitations
            </h2>
            <p className="mt-2 text-xs font-mono uppercase tracking-[0.08em] text-subtle">
              Verified directly from source code
            </p>
            <ul className="mt-4 space-y-2.5 text-[13.5px] leading-relaxed text-muted">
              <li className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-subtle" />
                <span>Runs on a <strong className="font-medium text-ink">local Ganache blockchain</strong> (<code className="font-mono text-[12px]">127.0.0.1:7545</code>), not a public testnet or mainnet.</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-subtle" />
                <span><code className="font-mono text-[12px]">deploy_or_load_contract()</code> deploys a <strong className="font-medium text-ink">new contract per run</strong> in prototype mode rather than writing to a single persistent shared registry address.</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-subtle" />
                <span>Energy and CO₂ values rely on CodeCarbon’s software estimation models rather than inline physical power meters.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-sm border border-line bg-surface p-6">
            <h2 className="flex items-center gap-2 font-serif text-xl text-ink">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              Potential Next Steps (Not Yet Built)
            </h2>
            <p className="mt-2 text-xs font-mono uppercase tracking-[0.08em] text-subtle">
              Future engineering roadmap
            </p>
            <ul className="mt-4 space-y-2.5 text-[13.5px] leading-relaxed text-muted">
              <li className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span>Persist and reuse a single deployed registry contract address across experiments.</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span>Support configurable RPC endpoints and public Ethereum testnet deployment for external auditability.</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span>Add automated unit tests for canonicalization edge cases and CI/CD MRV report verification.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Tech & Contribution */}
        <section className="grid gap-8 py-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="font-serif text-2xl text-ink">Technologies Used</h2>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {[
                'Python 3.9+',
                'CodeCarbon',
                'Pandas',
                'psutil',
                'py-cpuinfo',
                'Web3.py',
                'Solidity 0.8.17',
                'py-solc-x',
                'Ganache',
                'Streamlit',
                'SHA-256',
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-line bg-surface px-2.5 py-1 font-mono text-[11.5px] text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="md:col-span-7">
            <h2 className="font-serif text-2xl text-ink">My Contribution &amp; Lessons Learned</h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
              Designed and implemented the <code className="font-mono text-[13px] text-ink">greenmrv</code> package, canonical JSON hashing module, Solidity registry contract, Ganache integration layer, example PyTorch training script, and Streamlit verifier UI. Key takeaway: canonicalization rules matter just as much as the blockchain layer, because without removing the <code className="font-mono text-[12.5px]">integrity</code> block and enforcing deterministic key sorting, verification breaks on trivial whitespace or serialization differences.
            </p>
          </div>
        </section>

        {/* Navigation */}
        <nav className="mt-6 flex flex-col justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <Link
            to="/projects/cholosave"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous: CholoSave FinTech Platform
          </Link>
          <Link
            to="/projects/data-analytics-bi"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-ink"
          >
            Back to Case Study 01: BI Dashboards
            <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>
      </article>
    </>
  )
}
