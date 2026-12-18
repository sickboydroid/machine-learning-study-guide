# Train a Lunar Lander agent

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Train a Lunar Lander agent and compare its score with an agent that picks actions at random.

## Setup

Use NumPy, TensorFlow, and Gymnasium with Box2D. Start by resetting the discrete `LunarLander-v3` environment and taking one action. Check that it has eight observation features and four actions. Reserve evaluation seeds and train without live rendering.

![One replay record contains a state, chosen action, reward, next state, and whether the episode ended or was cut short.](../figures/ml-dqn-experience.png)

## Tasks

1. **Build and check the update.** Use two networks, one you train directly and one that supplies target values. Give both two 64-unit ReLU layers and one linear score per action. Start them with identical weights. Use the replay records in the figure to test the Q-learning loss against hand-calculated values for a continuing step, a true episode ending, and a time-limit truncation.
2. **Train with replay.** Use epsilon-greedy exploration and soft target updates. Use these initial settings. Run 25 episodes to check that replay, network updates, and checkpointing work. Continue with a training budget you can run and plot episode returns.

   | Setting | Value |
   | --- | ---: |
   | Replay capacity | 100,000 transitions |
   | Batch | 64 transitions |
   | Learning update | Every 4 environment steps once replay can supply a batch |
   | Discount | 0.995 |
   | Adam learning rate | 0.001 |
   | Soft target update coefficient | 0.001 |
3. **Evaluate the landings.** Run the saved policy with exploration disabled and a random policy on the same 20 fresh seeds. Compare their per-episode returns and mean return, and capture a representative landing attempt.

## Done when

- Your update passes the three transition tests, and you can reload the checkpoint and report both policies' returns on the same seeds.
