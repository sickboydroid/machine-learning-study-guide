# Diagnose the gap before changing the model

Treat each change as a proposed fix. Use controlled experiments to decide whether complexity, regularization, inputs, or training size improves generalization.

## Setup

Use NumPy, Matplotlib, and scikit-learn. Use these headerless CSVs in `Machine Learning Specialization/exercise/Course 2 - Advanced Learning Algorithms/Week 3/labs/data/`. The final column is the target in every file.

| File | Input columns |
| --- | --- |
| `c2w3_lab2_data1.csv` | One numeric feature |
| `c2w3_lab2_data2.csv` | Two numeric features |
| `c2w3_lab2_data3.csv` | An identifier followed by the two features from file 2 |
| `c2w3_lab2_data4.csv` | Two numeric features, with more examples |

Use a fixed 60/20/20 training, validation, and test assignment. Use the same row assignments across files 1–3 and fit transforms on training rows. Use half-MSE throughout. Compare against reference levels of 400 and 250 on the first and expanded feature experiments respectively, and establish an additional empirical baseline with a constant prediction.

## Tasks

### Diagnose and test changes

- [ ] Fit and compare degrees 1–10 on the single-feature data. Plot both errors against degree and compare to your baselines. Identify candidate models showing high bias and high variance based on the evidence.
- [ ] Repeat with the additional numeric feature using the same split. Report which parts of the error pattern change.
- [ ] At degree 4, sweep ridge regularization strengths from near zero through strong regularization. Examine both ends of the sweep and record a case where decreasing regularization helps and a case where increasing it helps, or explain the evidence if an effect is absent.
- [ ] Compare two- and three-feature models across degrees 1–4 using the same rows. Quantify the effect of the identifier on training and validation errors.

### Test the effect of more observations

- [ ] With file 4, plot training and validation error for a degree-4 model over at least six nested training sample sizes. Keep the validation set fixed and repeat with another sampling seed.
- [ ] Write a diagnosis and a next experiment for a low-degree model, a high-variance candidate, and a model near your reference error. Select one final configuration for file 4 and evaluate it on that file's test data.

## Done when

- [ ] Your figures isolate each intervention and show both training and validation errors against the corresponding reference.
- [ ] The diagnosis distinguishes a high training error from a generalization gap and ties each proposed change to a measured result.
