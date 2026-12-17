# Recognize ten handwritten digits

Train a multiclass classifier from pixel features and investigate the mistakes it makes on images it has never seen.

## Setup

Use NumPy, TensorFlow, Matplotlib, and scikit-learn. Load `data/X.npy` and `data/y.npy` from `Machine Learning Specialization/exercise/Course 2 - Advanced Learning Algorithms/Week 2/Week 2 Programming Assignment/`. The inputs contain 5,000 flattened 20×20 images and the labels contain one integer digit per row. For display, transpose each reshaped image. Create fixed stratified training, validation, and test splits.

## Tasks

### Verify the input and output contracts

- [ ] Inspect array shapes, dtypes, pixel range, and class counts. Show a reproducible labeled gallery of all ten digits.
- [ ] Plot ReLU, sigmoid, and linear responses on a shared score range. Describe how each would represent the input to a hidden layer.
- [ ] Implement NumPy softmax for a vector of scores. Check it against TensorFlow on ordinary and extreme vectors, including tied values and common shifts. Demonstrate what happens to all probabilities as one score moves.

### Train and interpret the classifier

- [ ] Build a Keras sequential network with a 400-feature input, two ReLU hidden layers of widths 25 and 15, and ten linear outputs. Record the model summary and predict the parameter array shapes before inspecting them.
- [ ] Train with Adam at a learning rate of 0.001 and sparse categorical cross-entropy configured for logits. Run up to 40 epochs. Record the batch size, the training and validation histories, and what constitutes one epoch.
- [ ] Display one held-out image labeled 2 alongside its output score vector, probability vector, predicted label, and probability sum. Repeat the prediction check on a batch and compare the selected classes before and after softmax.

### Investigate errors

- [ ] Score the locked test set once the model choices are fixed. Produce a confusion matrix and labeled examples of correct and incorrect predictions. Include an error count as well as accuracy and record the test set size.
- [ ] Find the most frequent confused pair in the test errors, if there are any. Inspect representative images and describe a possible source of confusion supported by what you see.

## Done when

- [ ] A fresh run can load the data, train the model, and reproduce your evaluation procedure.
- [ ] The output contracts hold on unseen images, and your report distinguishes an aggregate score from what individual confidence and mistakes reveal.
