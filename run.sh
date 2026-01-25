#!/bin/bash
# RCompare Website - Start script

set -e

cd "$(dirname "$0")"

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║       RCompare Website Server          ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════╝${NC}"
echo ""

# Check if uv is installed
if ! command -v uv &> /dev/null; then
    echo -e "${RED}✗ uv is not installed${NC}"
    echo -e "${YELLOW}Install it with: curl -LsSf https://astral.sh/uv/install.sh | sh${NC}"
    exit 1
fi
echo -e "${GREEN}✓ uv found${NC}"

# Check if virtual environment exists
if [ ! -d ".venv" ]; then
    echo -e "${YELLOW}⚠️  No virtual environment found. Creating...${NC}"
    uv venv .venv
    echo -e "${GREEN}✓ Created virtual environment${NC}"
fi

# Sync dependencies
echo -e "${YELLOW}Syncing dependencies...${NC}"
uv sync
echo -e "${GREEN}✓ Dependencies installed${NC}"

# Get host and port from environment or use defaults
HOST=${HOST:-0.0.0.0}
PORT=${PORT:-8001}

echo ""
echo -e "${GREEN}Starting RCompare website...${NC}"
echo -e "${BLUE}URL: http://localhost:${PORT}${NC}"
echo ""

# Start the application
uv run uvicorn main:app --host "$HOST" --port "$PORT" --reload
