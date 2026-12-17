# Compare a tree, a forest, and boosted trees

Find out which tree model performs best on the same heart-disease dataset.

## Setup

Use Pandas, Matplotlib, scikit-learn, and XGBoost. Load `heart.csv` from `Machine Learning Specialization/exercise/Course 2 - Advanced Learning Algorithms/Week 4/labs/`. Use `HeartDisease` as the label and create fixed stratified training, validation, and test splits.

## Tasks

1. **Train a decision tree.** One-hot encode categorical features and use the same columns across splits. Compare minimum split sizes and depth limits using training and validation accuracy.
2. **Train both ensembles.** Compare a random forest across split sizes, depths, and tree counts. Train boosted trees with validation-based early stopping. Plot forest validation accuracy by tree count and boosting validation score by round.
3. **Compare the finalists.** Use validation data to pick one model from each family. Evaluate all three on the same test set and compare accuracy and confusion matrices.

## Done when

- You have a fair test-set comparison and can show the validation results that determined each model's settings.
