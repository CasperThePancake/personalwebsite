set shell := ["bash", "-cu"]

default:
    @just --list

# Start Vite dev server on localhost
dev:
    npm run dev

# Run TypeScript typechecker
typecheck:
    npx tsc -b

# Run ESLint; pass --fix to auto-fix (e.g. `just lint --fix`)
lint *args:
    npx prettier --write .
    npx eslint . {{args}}

# Run typecheck and lint together
check: typecheck lint