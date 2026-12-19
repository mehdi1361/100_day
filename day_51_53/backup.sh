tmp=$(mktemp -d)

cp package.json package-lock.json "$tmp/"

cd "$tmp"

npm ci --ignore-scripts --cache ~/.npm

rm -rf "$tmp"