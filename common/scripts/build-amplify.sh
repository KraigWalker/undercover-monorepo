#!/bin/sh
set -eu

# Run from the app directory after Rush installs its dependencies.
repo_root=$(cd ../.. && pwd -P)

# The adapter looks for pnpm's store in the app's node_modules.
# The link target is relative to node_modules, where the link lives.
if [ ! -d node_modules/.pnpm ]; then
  ln -s ../../../common/temp/node_modules/.pnpm node_modules/.pnpm
fi

# Let the adapter trace dependencies outside the app, including Rush's store.
export NEXT_PRIVATE_OUTPUT_TRACE_ROOT="$repo_root"
exec adapter-nextjs
