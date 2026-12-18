#!/usr/bin/env python3
"""Command-line entry point for MLP."""
import sys
from mlp import downloads

if __name__ == "__main__":
    sys.exit(downloads.main())
else:
    sys.modules[__name__] = downloads
