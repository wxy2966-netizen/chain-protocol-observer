# Chain Protocol Observer

Chain Protocol Observer is an open-source, read-only dashboard for research and educational inspection of selected public blockchain contract data.

## Open-source use

The Software is released under the MIT License. Lawful open-source community members may download, copy, modify, distribute, and use the Software for independent research, learning, testing, and derivative works, subject to the License and all applicable laws.

## Functional boundary

- The Software does not connect wallets, accept private keys, sign or submit transactions, deploy contracts, accept payments, or provide automated trading functionality.
- The Software makes read requests only to the public RPC endpoints specified in `src/config/contracts.ts`.
- Public RPC providers may receive request metadata, including network address and request time.
- Displayed information may be unavailable, delayed, incomplete, or incorrect. It is not investment, legal, tax, or financial advice.

## Installation

```bash
npm ci
npm run dev
```

`npm run build` produces a static `dist/` directory.

## Governance

[CONTRIBUTING.md](./CONTRIBUTING.md), [SECURITY.md](./SECURITY.md), [NOTICE.md](./NOTICE.md), and [DISCLAIMER.md](./DISCLAIMER.md) govern contributions, security reporting, third-party references, and use of the Software.

## License

MIT. See [LICENSE](./LICENSE).
