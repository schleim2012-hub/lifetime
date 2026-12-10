#!/bin/bash
# Sicherung der 2.4-Arbeitsdateien in den Bot-Speicher (überlebt Box-Ersatz)
cd /workspace/lifetime && D=/cursor/stores/store-217ac42b-564c-450c-972d-23b87344517d/lifetime24_wip && mkdir -p $D && tar czf $D/wip.tgz $(git status --short | awk '{print $2}' | rg -v "^art-src/pete_shots") 2>/dev/null; ls -la $D/wip.tgz | awk '{print $5}'
