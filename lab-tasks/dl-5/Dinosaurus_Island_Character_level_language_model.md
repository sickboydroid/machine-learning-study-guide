# Generate names for a dinosaur field guide

Train a character-level language model in NumPy. Compare the names it produces with the training corpus and investigate what gradient clipping changes.

## Setup

- From `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 1 - Recurrent Neural Networks/labs/W1A2/`, use `dinos.txt`. For the writing experiment, use `shakespeare.txt` in the same folder.
- Use fixed seeds for data order, initialization, and generation. Keep a grouped split by unique name so that duplicates cannot appear on both sides.

## Tasks

### Corpus and model contract

- [ ] Clean the dinosaur-name lines, build a reversible character vocabulary, and reserve a newline token for the end of a name. Prepare each name as aligned next-character input and target sequences with an explicit start input and newline target.
- [ ] Implement a vanilla recurrent model that returns per-step character probabilities. Implement sequence cross-entropy, backpropagation through time, and a one-example optimization step returning loss, the final recurrent state, and an updated parameter set.
- [ ] Implement elementwise clipping for every parameter gradient with a positive, configurable limit. Test that small values survive, both signs of outliers are capped, and the original arrays survive unchanged.

### Training and sampling

- [ ] Train on the shuffled corpus. Log a smoothed training loss and periodically measure held-out loss with a documented state-reset policy. Report your per-name state policy. Evaluate a frequent-character baseline on the same split.
- [ ] Generate a character at each recurrent step by drawing from the model's distribution. Support reproducible seeding, newline termination, and a maximum generated length. Check all outputs against the vocabulary and inspect empty and capped names.
- [ ] Repeat a controlled training run with clipping disabled and a configuration that makes gradient growth observable. Compare maximum gradient magnitude, finite losses, and samples on the same seeds.
- [ ] Compare names from before and after training. Report unique names, exact training matches, and generated names that look plausible enough for a field guide. Explain two failure patterns using examples.

### Transfer to continuous writing

- [ ] Build a second next-character model on contiguous windows from `shakespeare.txt`. A framework LSTM is allowed here. Save samples from the same opening fragment before and after training, and describe what the dinosaur and writing models have to learn about endings and repetition.

## Done when

- [ ] Clipping and sampling tests run independently of training, including both termination cases.
- [ ] Your training log compares clipped and unclipped runs, and your evaluation quantifies novelty alongside example names.
- [ ] You can generate both a list of names and a continuation of a writing prompt from fresh model runs.
