set -e
npm run verify >/tmp/check$1 2>&1 || { tail -c900 /tmp/check$1;exit 1; }
sed -i "/^## Phase $1$/,/^## Phase /s/\[ \] Build, typecheck/[x] Build, typecheck/" PROGRESS.md
echo "Verified $1"
