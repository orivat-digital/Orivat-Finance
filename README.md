# Orivat Finance

The autonomous treasury operating system for internet-native organizations.

Orivat helps organizations govern, grow, and deploy capital through soulbound,
policy-driven AI agents across Solana, Ethereum, and Base.

## Product surface

- Editorial landing page for the Orivat protocol
- Treasury Constitution and operating-layer narrative
- Multi-agent coordination overview for Executive, Financial, Oversight, and Operational agents
- Treasury dashboard concept with capital-position visualization
- Multichain network view for Solana, Ethereum, and Base
- Governance and multisig execution overview
- Protocol, Collective, and Sovereign access tiers
- Early-access waitlist form with client-side validation
- Responsive navigation and mobile-first layout

## Run locally

From the repository root:

```bash
pnpm install
pnpm --filter @workspace/orivat-finance run dev
```

The application is a static React + Vite experience. It does not require a
database or external API keys.

## Validate

```bash
pnpm --filter @workspace/orivat-finance run typecheck
PORT=4173 BASE_PATH=/ pnpm --filter @workspace/orivat-finance run build
```

## Structure

```text
artifacts/orivat-finance/
├── public/                 # favicon and static public assets
├── src/App.tsx             # page composition and client-side interactions
├── src/index.css           # visual system, responsive rules, and motion
├── src/main.tsx            # React entrypoint
└── vite.config.ts          # Vite development and production configuration
```

## Brand direction

The interface is grounded in Orivat's existing identity: a botanical green
operating layer, parchment surfaces, coral signals, grid textures, editorial
display typography, and restrained motion. Product language is based on the
live Orivat site at [orivat.digital](https://orivat.digital/).
