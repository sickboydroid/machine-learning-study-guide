# Compare a tree, a forest, and boosted trees

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Find out which tree model performs best on the same heart-disease dataset.

## Setup

Use Pandas, Matplotlib, scikit-learn, and XGBoost. Load `heart.csv` from `Machine Learning Specialization/exercise/Course 2 - Advanced Learning Algorithms/Week 4/labs/`. Use `HeartDisease` as the label and make a fixed 60/20/20 train/validation/test split with similar label proportions.

## Tasks

1. **Train a decision tree.** Fit one-hot encoding on training data and use the same columns across splits. Compare minimum split sizes of 2 and 10 and maximum depths of 2, 5, and unlimited. Record training and validation accuracy.
2. **Train both ensembles.** Compare the random forest using the same split-size and depth settings. For its strongest settings, compare 10, 50, and 100 trees. Train boosted trees for up to 200 rounds with validation-based early stopping. Plot forest accuracy by tree count and the boosting validation score by round.
3. **Compare the finalists.** Use validation data to pick one model from each family. Evaluate all three on the same test set and compare accuracy and confusion matrices.

## Done when

- You have a fair test-set comparison and can show the validation results that determined each model's settings.
