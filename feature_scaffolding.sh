#!/bin/sh
# Base path for features
BASE_DIR="app/features"

# Function to create missing subfolders
create_subfolders_if_missing() {
  local feature_dir="$1"

  # List of subfolders to create
  subfolders=(
    "$feature_dir/data/data_sources"
    "$feature_dir/data/models"
    "$feature_dir/data/repositories"
    "$feature_dir/domain/data_sources"
    "$feature_dir/domain/entities"
    "$feature_dir/domain/repositories"
    "$feature_dir/domain/use_cases"
    "$feature_dir/presentation/hook"
    "$feature_dir/presentation/screens"
    "$feature_dir/presentation/stores"
  )

  # Create subfolders if they don't exist
  for folder in "${subfolders[@]}"; do
    [ ! -d "$folder" ] && mkdir -p "$folder"
  done
}

# Move to the features directory
cd "$BASE_DIR" || { echo "Could not access $BASE_DIR"; exit 1; }

# Prompt for the feature name
while true; do
  echo "Enter the name of the new feature:"
  read -r FEATURE_NAME

  if [ -d "$FEATURE_NAME" ]; then
    echo "The folder '$FEATURE_NAME' already exists."
    echo "Select an option:"
    echo "  [S] Continue and create missing subfolders"
    echo "  [C] Change the feature name"
    echo "  [ESC] Cancel and exit"
    read -r OPTION

    case "$OPTION" in
      S|s)
        create_subfolders_if_missing "$FEATURE_NAME"
        echo "Missing folders created in '$FEATURE_NAME'."
        break
        ;;
      C|c)
        echo "Please enter a new name:"
        ;;
      ESC|esc)
        echo "Operation canceled."
        exit 0
        ;;
      *)
        echo "Invalid option. Please choose a valid option."
        ;;
    esac
  else
    mkdir -p "$FEATURE_NAME"
    create_subfolders_if_missing "$FEATURE_NAME"
    echo "Folder structure for '$FEATURE_NAME' successfully created."
    break
  fi
done
