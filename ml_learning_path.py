#!/usr/bin/env python3
"""Command-line entry point for MLP."""
import sys
from mlp import server

if __name__ == "__main__":
    sys.exit(server.main())
else:
    sys.modules[__name__] = server
