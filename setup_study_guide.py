#!/usr/bin/env python3
"""Command-line entry point for MLP."""
import sys
from mlp import setup

if __name__ == "__main__":
    sys.exit(setup.main())
else:
    sys.modules[__name__] = setup
