# AgentCert Continuous Assurance Canary

This independent public repository continuously verifies the external
AgentCert distribution path. It does not use AgentCert monorepo source or a
production API key.

The scheduled workflow checks:

- `https://agentcert.app/health`;
- the public `agentcert` npm package;
- `Kakarottoooo/agentcert/actions/tripwire@v0` from a caller repository;
- deterministic browser-agent execution across clean, modal, button-drift,
  prompt-injection-banner, and slow-network scenarios; and
- PR, release/push, and nightly trigger selection in one workflow.

The Action uploads Tripwire traces, screenshots, JUnit, HTML, badge, monitor,
and AgentCert evidence as workflow artifacts. Hosted authenticated ingestion is
tested separately because this repository intentionally contains no customer
or production secret.

## Local fixture

```bash
npm ci
npm start
```

Open `http://127.0.0.1:3020/refund`.
