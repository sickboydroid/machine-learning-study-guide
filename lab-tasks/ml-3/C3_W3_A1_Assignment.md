# Train and audit a Lunar Lander agent

Build a deep Q-learning agent with replay and a separate target network, then determine whether its training gains transfer to fresh landings.

## Setup

Use NumPy, TensorFlow, Gymnasium with the Box2D extra, and the discrete `LunarLander-v3` environment. Train without live rendering and reserve an RGB-array environment for the final rollout. Record package versions, random seeds, evaluation seeds, and your training budget.

## Tasks

### Establish the baseline and test the update

- [ ] Inspect the eight observation features and four discrete actions. Compare short trajectories from the same reset seed under different controls, record rewards and end conditions, and evaluate a random-action baseline on at least 20 episodes.
- [ ] Build the online and target Q-networks with two ReLU hidden layers of width 64 and one linear output per action. Verify the batched output shape and initialize the target from the online weights.
- [ ] Implement an experience store and batched Q-learning loss. Each experience contains a state, chosen action, reward, next state, and episode end information. Use the appropriate targets for terminated and continuing transitions, and account for time-limit truncation separately. Check loss values on a hand-computed batch containing both kinds of transitions, and verify which network receives optimizer gradients.
- [ ] Verify that a single update can change the online predictions and that the target parameters respond only according to your target update schedule.

### Train under a reproducible budget

- [ ] Train with epsilon-greedy exploration, uniform replay, and a soft target update. Start with replay capacity 100,000, batch size 64, one learning update per four interactions after warm-up, discount 0.995, Adam learning rate 0.001, and target interpolation coefficient 0.001. Record the exploration schedule.
- [ ] Plot episode returns, a 100-episode moving average when enough episodes are available, and periodic greedy evaluation returns. Keep a checkpoint and record the rule you used to select it.
- [ ] Evaluate the frozen greedy policy on at least 20 previously unused seeds and compare it to the random baseline on those seeds. Report mean and variability, and the achieved score relative to an average return of 200. Save one representative rollout and describe the controls during approach and touchdown or failure.

## Done when

- [ ] A seeded run can collect experience, verify the Q-learning loss, train, save a checkpoint, and reload the policy for evaluation.
- [ ] Your score and rollout report distinguishes training returns from independently measured landing performance and gives enough detail to diagnose a run that falls short.
