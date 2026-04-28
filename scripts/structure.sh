#!/bin/bash

# Base src directory
SRC="./src"

# Array of folders to create
folders=(
  "features"
  "features"
  "features"
  "features"
  "shared/components"
  "shared/hooks"
  "shared/context"
  "data"
  "assets/images"
  "assets/icons"
  "assets/fonts"
  "utils"
  "styles"
)

# Iterate and create folders
for folder in "${folders[@]}"; do
  mkdir -p "$SRC/$folder"
  echo "Created: $SRC/$folder"
done

echo "All folders created successfully in $SRC/"
