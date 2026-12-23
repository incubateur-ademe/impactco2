#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

for command in pnpm unzip zip; do
  command -v "$command" >/dev/null || { echo "Commande manquante : $command" >&2; exit 1; }
done
test -f public/kit/quiz.zip || { echo "Archive public/kit/quiz.zip introuvable" >&2; exit 1; }
test -f public/kit/fiches.zip || { echo "Archive public/kit/fiches.zip introuvable" >&2; exit 1; }
test -f public/kit/alimentation.zip || { echo "Archive public/kit/alimentation.zip introuvable" >&2; exit 1; }
test -f public/kit/fiches-alimentation.zip || { echo "Archive public/kit/fiches-alimentation.zip introuvable" >&2; exit 1; }

pnpm exec tsx src/scripts/updateEquivalentsValues.ts
pnpm exec tsx src/scripts/generateEquivalentsCSV.ts
pnpm exec tsx src/scripts/getEquivalentsImage.ts

mkdir -p public/pdf
find public/pdf -mindepth 1 -depth -delete
pnpm exec tsx src/scripts/downloadFiches.ts quiz

unzip -o public/kit/quiz.zip -d public/kit
test -d public/kit/quiz/04-Fiches || { echo "Dossier quiz/04-Fiches introuvable dans l'archive" >&2; exit 1; }
find public/kit/quiz/04-Fiches -mindepth 1 -depth -delete
cp -a public/pdf/. public/kit/quiz/04-Fiches/

temp_dir=$(mktemp -d "$PWD/public/kit/.quiz-archive.XXXXXXXX")
trap 'rm -f "$temp_dir/quiz.zip"; rmdir "$temp_dir"' EXIT
(cd public/kit && zip -rq "$temp_dir/quiz.zip" quiz)
mv -f "$temp_dir/quiz.zip" public/kit/quiz.zip
rmdir "$temp_dir"
trap - EXIT
rm -rf public/kit/quiz
echo "Archive public/kit/quiz.zip mise à jour."

unzip -o public/kit/fiches.zip -d public/kit
find public/kit/fiches -mindepth 1 -depth -delete
cp -a public/pdf/. public/kit/fiches/

temp_dir=$(mktemp -d "$PWD/public/kit/.fiches-archive.XXXXXXXX")
trap 'rm -f "$temp_dir/fiches.zip"; rmdir "$temp_dir"' EXIT
(cd public/kit && zip -rq "$temp_dir/fiches.zip" fiches)
mv -f "$temp_dir/fiches.zip" public/kit/fiches.zip
rmdir "$temp_dir"
trap - EXIT
rm -rf public/kit/fiches
echo "Archive public/kit/fiches.zip mise à jour."

find public/pdf -mindepth 1 -depth -delete
pnpm exec tsx src/scripts/downloadFiches.ts alimentation

unzip -o public/kit/alimentation.zip -d public/kit
test -d public/kit/alimentation/04-Fiches || { echo "Dossier alimentation/04-Fiches introuvable dans l'archive" >&2; exit 1; }
find public/kit/alimentation/04-Fiches -mindepth 1 -depth -delete
cp -a public/pdf/. public/kit/alimentation/04-Fiches/

temp_dir=$(mktemp -d "$PWD/public/kit/.alimentation-archive.XXXXXXXX")
trap 'rm -f "$temp_dir/alimentation.zip"; rmdir "$temp_dir"' EXIT
(cd public/kit && zip -rq "$temp_dir/alimentation.zip" alimentation)
mv -f "$temp_dir/alimentation.zip" public/kit/alimentation.zip
rmdir "$temp_dir"
trap - EXIT
rm -rf public/kit/alimentation
echo "Archive public/kit/alimentation.zip mise à jour."

unzip -o public/kit/fiches-alimentation.zip -d public/kit
find public/kit/fiches-alimentation -mindepth 1 -depth -delete
cp -a public/pdf/. public/kit/fiches-alimentation/

temp_dir=$(mktemp -d "$PWD/public/kit/.fiches-alimentation-archive.XXXXXXXX")
trap 'rm -f "$temp_dir/fiches-alimentation.zip"; rmdir "$temp_dir"' EXIT
(cd public/kit && zip -rq "$temp_dir/fiches-alimentation.zip" fiches-alimentation)
mv -f "$temp_dir/fiches-alimentation.zip" public/kit/fiches-alimentation.zip
rmdir "$temp_dir"
trap - EXIT
rm -rf public/kit/fiches-alimentation
echo "Archive public/kit/fiches-alimentation.zip mise à jour."
