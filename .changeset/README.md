# Changesets

Every pull request that changes a package adds one: run `npx changeset`, pick the bump and write one line for developers.

- **patch:** a fix or a visual correction that keeps the API.
- **minor:** a new component, prop or token.
- **major:** a removed or renamed component, prop or token, or a changed default.

The three packages version together (`fixed`). Release notes are built from these files.
