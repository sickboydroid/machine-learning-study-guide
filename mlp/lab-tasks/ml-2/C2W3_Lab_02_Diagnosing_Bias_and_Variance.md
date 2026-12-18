# Diagnose bias and variance

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Use training and validation errors to decide whether your regression model needs more capacity, fewer inputs, or more data.

## Setup

Use NumPy, Matplotlib, and scikit-learn. Load the following headerless files in `Machine Learning Specialization/exercise/Course 2 - Advanced Learning Algorithms/Week 3/labs/data/`. The last column is always the target.

| File | Inputs |
| --- | --- |
| `c2w3_lab2_data1.csv` | One feature |
| `c2w3_lab2_data2.csv` | Two features |
| `c2w3_lab2_data3.csv` | Random ID followed by the two features |
| `c2w3_lab2_data4.csv` | Two features with more rows |

Use fixed 60/20/20 training/validation/test splits and the same row assignments for files 1–3. Measure error with half the mean squared error.

## Tasks

1. **Check model complexity.** Compare degrees 1, 2, 4, and 10 on file 1, then repeat with the additional feature in file 2. Plot training and validation error. Use 400 for file 1 and 250 for file 2 as reference error levels when describing high training error and large validation gaps.
2. **Check regularization and inputs.** Fit degree-4 models on file 2 with ridge strengths 0, 0.01, 1, and 100. Also fit an unregularized model of the same degree on file 3. Compare validation errors to see what regularization and the extra ID did.
3. **Check training size.** Fit a degree-4 model on 10%, 30%, 60%, and 100% of the training rows in file 4. Keep the smaller subsets inside the larger ones and use the same validation rows throughout. Plot training and validation error against the number of examples.

## Done when

- Your plots show what changed with each experiment, and you can justify one intervention using the errors you observed.
