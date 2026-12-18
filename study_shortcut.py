#!/usr/bin/env python3
"""Command-line entry point for MLP."""
import sys
from mlp import shortcut

if __name__ == "__main__":
    sys.exit(shortcut.main())
else:
    sys.modules[__name__] = shortcut
