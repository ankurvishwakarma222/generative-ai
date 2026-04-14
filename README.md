# Mastra App

## Project Overview

Mastra App is a TypeScript-based backend service that integrates Mastra agents and workflows into an Express server.
It includes a weather assistant flow and a code-assistance flow, plus observability and local storage wiring.

Primary goals of this project:

- Run Mastra agents/workflows behind HTTP endpoints
- Provide a starter architecture for adding new tools, agents, and workflows
- Support local development with fast TypeScript execution

Project status:

- Maturity: <DESCRIPTION_NEEDED>
- Production readiness: <TODO: ADD READINESS NOTES>
- Maintainer(s): <ADD_OWNER_HERE>

## Features

- Express server bootstrap with Mastra runtime integration
- Weather agent with a weather data tool (Open-Meteo based)
- Weather workflow for forecast retrieval and activity suggestions
- Code workflow scaffold for task understanding and patch generation
- Composite storage setup using LibSQL + DuckDB domains
- Observability setup with default exporter, cloud exporter, and sensitive data filter
- Health endpoint for basic service checks

## Tech Stack

- Language: TypeScript
- Runtime: Node.js (recommended: >=22.13.0 per project instructions)
- Web framework: Express 5
- AI framework: Mastra
- AI components used:
  - @mastra/core
  - @mastra/express
  - @mastra/memory
  - @mastra/observability
  - @mastra/libsql
  - @mastra/duckdb
- Validation: Zod
- Tooling: tsx, ts-node

## Installation

1. Clone the repository:

```bash
git clone <ADD_REPO_URL_HERE>
cd mastra-app
```

2. Install dependencies:

```bash
npm install
```

3. Create environment file:

```bash
cp .env.example .env
```

If `.env.example` is missing, create `.env` manually and add required variables from the Configuration section.

## Basic Usage Guide

1. Start the server in development mode:

```bash
npm run dev
```

2. Or start normally:

```bash
npm start
```

3. Verify server health:

```bash
curl http://localhost:3000/health
```

Expected response:

```json
{ "status": "OK" }
```

4. Root endpoint check:

```bash
curl http://localhost:3000/
```

Expected response:

```text
Node.js server is running!
```

## Configuration Instructions

Create a `.env` file in the project root.

Known configuration keys:

- `PORT` (optional): Server port (default is `3000`)

Likely required for extended capabilities:

- `MASTRA_CLOUD_ACCESS_TOKEN` (optional, enables cloud trace export)
- `<TODO: ADD MODEL PROVIDER KEYS>`
- `<TODO: ADD STORAGE CONNECTION SETTINGS IF MOVING OFF LOCAL FILES>`

Configuration checklist:

- Confirm CORS origin in [app.ts](app.ts) matches your frontend/studio URL
- Confirm model/provider access for agent models
- Confirm local DB file permissions for Mastra storage

## Folder Structure

```text
mastra-app/
	app.ts                      # Express app entrypoint and Mastra server init
	routes/
		index.ts                  # Root and health routes
	src/
		mastra/
			index.ts                # Mastra runtime registration (agents/workflows/storage)
			agents/
				weather-agent.ts      # Weather assistant agent definition
				code-agent.ts         # Code assistant agent definition
			tools/
				weather-tool.ts       # Weather lookup tool
			workflows/
				weather-workflow.ts   # Forecast + activity planning workflow
				code-workflow.ts      # Task planning/patch workflow scaffold
	mastra.duckdb               # Local observability/storage artifact
	package.json
	tsconfig.json
```

## Scripts and Commands

Available now:

- `npm start`: Run app via `tsx app.ts`
- `npm run dev`: Run app in watch mode via `tsx watch app.ts`

Planned/expected (not currently in scripts):

- `npm run build`: <TODO: ADD BUILD SCRIPT>
- `npm test`: <TODO: ADD TEST SCRIPT>
- `npm run lint`: <TODO: ADD LINT SCRIPT>

## Contributing Guidelines

1. Create a feature branch:

```bash
git checkout -b feature/<SHORT-DESCRIPTION>
```

2. Make focused changes in relevant areas:

- Add agents in [src/mastra/agents](src/mastra/agents)
- Add tools in [src/mastra/tools](src/mastra/tools)
- Add workflows in [src/mastra/workflows](src/mastra/workflows)
- Register new components in [src/mastra/index.ts](src/mastra/index.ts)

3. Validate locally:

```bash
npm run dev
```

4. Open a PR with:

- What changed
- Why it changed
- How to test
- Any required environment updates

Contribution standards:

- Use strict TypeScript-compatible patterns
- Do not commit secrets (`.env`)
- Do not edit `node_modules` or local DB artifacts directly
- Keep changes scoped to the requested feature/fix

## Known Issues

- `build` command is referenced in project instructions but not currently present in [package.json](package.json).
- Runtime version guidance in instructions (Node >=22.13.0) is not explicitly enforced in [package.json](package.json).
- Some workflow/agent IDs may need consistency checks (`weather-agent` vs `weatherAgent`) depending on lookup usage.
- Code workflow PR step is currently a placeholder URL and requires real GitHub integration.
- Logging/debug statements are present in workflow execution and may need cleanup for production.

## Future Enhancements

- Add complete build, test, and lint scripts
- Add API documentation (`OpenAPI` or endpoint guide)
- Add authenticated endpoints for agent/workflow invocation
- Add integration and unit tests for tools and workflows
- Add structured error handling and centralized logging policy
- Add CI pipeline for type-checking, tests, and release checks
- Add deployment guide for staging/production
- Add prompt/version management strategy for agents

## Additional Sections to Add Later

- Architecture diagram: <ADD_ARCHITECTURE_DIAGRAM_LINK>
- API reference: <ADD_API_DOCS_LINK>
- Security policy: <ADD_SECURITY_POLICY_LINK>
- Release process: <ADD_RELEASE_PROCESS>
- Changelog: <ADD_CHANGELOG_LINK>
- Troubleshooting guide: <TODO: ADD COMMON FAILURE MODES>
- FAQ: <TODO: ADD PROJECT FAQ>
- Performance benchmarks: <ADD_BENCHMARK_RESULTS>

## License

<ADD_LICENSE_HERE>

## Contact

- Team: <ADD_TEAM_NAME>
- Slack/Discord: <ADD_CHANNEL_HERE>
- Maintainer email: <ADD_EMAIL_HERE>
