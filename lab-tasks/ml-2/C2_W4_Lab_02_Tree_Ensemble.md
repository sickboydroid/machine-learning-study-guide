# Compare a tree, a forest, and boosted trees

Run the three model families on the same tabular classification split and account for each family's accuracy and complexity.

## Setup

Use Pandas, Matplotlib, scikit-learn, and XGBoost. Load `heart.csv` from `Machine Learning Specialization/exercise/Course 2 - Advanced Learning Algorithms/Week 4/labs/`. The label column is `HeartDisease`. Use a reproducible stratified training, validation, and test split.

## Tasks

### Build a comparable evaluation

- [ ] Inspect the fields, class balance, missingness, and categorical values. One-hot encode categorical inputs and keep a consistent feature schema across the three splits.
- [ ] Train a decision tree and compare minimum split sizes and maximum depths, including no depth limit. Plot training and validation accuracy for both sweeps and choose a configuration by a stated validation rule.
- [ ] Train a random forest and compare minimum split sizes, maximum depths, and tree counts. Include 10, 50, and 100 trees. Report validation results and fitting time.
- [ ] Train a gradient-boosted classifier with a budget of up to 500 rounds, learning rate 0.1, and validation-based early stopping. Record the best iteration and show the validation metric over rounds.

### Decide what to keep

- [ ] Compare the frozen finalists on the test split. Include accuracy, a confusion matrix, recall for each class, and the number or depth of trees where applicable.
- [ ] Inspect a test record for which the models disagree, if available. Compare their probabilities and identify important input features for at least one model. Describe the limits of a feature-importance interpretation.

## Done when

- [ ] Your report includes the settings, validation evidence, and held-out comparison for all three model families.
- [ ] Each model receives the same inputs and test records, and the boosting run documents which validation iteration determined its stopping point.
