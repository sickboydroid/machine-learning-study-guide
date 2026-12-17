# Diagnose bias and variance

Use training and validation errors to decide whether your regression model needs more capacity, fewer inputs, or more data.

## Setup

Use NumPy, Matplotlib, and scikit-learn. Load the following headerless files in `Machine Learning Specialization/exercise/Course 2 - Advanced Learning Algorithms/Week 3/labs/data/`. The last column is always the target.

| File | Inputs |
| --- | --- |
| `c2w3_lab2_data1.csv` | One feature |
| `c2w3_lab2_data2.csv` | Two features |
| `c2w3_lab2_data3.csv` | Random ID followed by the two features |
| `c2w3_lab2_data4.csv` | Two features with more rows |

Use fixed 60/20/20 splits and the same row assignments for files 1–3. Use half-MSE throughout.

## Tasks

1. **Check model complexity.** Compare degrees 1–10 on file 1, then repeat with the added feature in file 2. Plot both errors and mark where training error is high or validation error separates from it. Use 400 and 250 as reference levels for the first and second files.
2. **Check regularization and inputs.** Sweep ridge strength with a degree-4 model on file 2. Compare the unregularized model with and without file 3's random ID. Note which changes help validation error.
3. **Check training size.** Fit the same degree-4 model on increasing training subsets of file 4. Plot training and validation error against size while keeping validation data fixed.

## Done when

- Your plots show what changed with each experiment, and you can justify one intervention using the errors you observed.
