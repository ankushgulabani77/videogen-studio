# /create-agent

Create a repository-scoped agent definition for this workspace.

Usage:
- /create-agent <name> [description]

Behavior:
- Create a new agent file at .claude/agents/<name>.md when it does not already exist.
- Create a concise prompt that explains the agent's purpose, boundaries, and common repository entry points.
- Keep the agent focused on this repository's conventions and tools.
