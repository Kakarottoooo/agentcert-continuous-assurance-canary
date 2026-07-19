# AgentCert Continuous Assurance

Assurance case: `fc7ea35a-5ef8-4aa5-822e-1232c95a985e`
Scope fingerprint: `552a141020af624f9e69ecd12cf7b18109e7cfb07e74ed3b24ad9c51b056a5e7`

1. Add the generated files at their exact repository paths.
2. Add `AGENTCERT_API_KEY` as a GitHub Actions repository secret.
3. Keep `tripwire.yml` deterministic and committed. The generated workflow selects PR, release, and nightly modes explicitly; replace each layered config path when the suites diverge.
   Fork pull requests run the local prospective gate without receiving or using the Hosted API key.
4. Open a pull request to verify prospective drift, merge to run the authoritative release check, and keep the nightly schedule enabled.
5. Release and nightly jobs fail unless Hosted AgentCert confirms the run is CURRENT with complete evidence. The health artifact records time from kit activation to the first authoritative CURRENT run.
6. `agentcert-generated-kit-health` is a redacted CI artifact. It contains no API key, project ID, case ID, run ID, or scope fingerprint and is safe to expose as canary health.

A changed agent, model, prompt, tool manifest, policy, or scenario suite requires a new signed revalidation case.
