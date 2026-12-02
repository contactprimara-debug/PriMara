#!/usr/bin/env python3
"""with_server.py <port> <cmd...>: runs `next start` on <port> for the cwd, runs cmd, kills the server (inline, no detached work)."""
import sys, subprocess
sys.path.insert(0, __file__.rsplit("/", 1)[0])
import desktop_shots as d
import os
pr = d.serve(os.getcwd(), int(sys.argv[1]))
try:
    rc = subprocess.call(sys.argv[2:])
finally:
    pr.kill()
sys.exit(rc)
