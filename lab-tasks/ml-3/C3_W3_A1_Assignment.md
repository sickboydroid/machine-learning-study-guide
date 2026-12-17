# Train a Lunar Lander agent

Train a Lunar Lander agent and compare its score with an agent that picks actions at random.

## Setup

Use NumPy, TensorFlow, and Gymnasium with Box2D. Use the discrete `LunarLander-v3` environment with eight observation features and four actions. Reserve evaluation seeds and train without live rendering.

![One replay record contains a state, chosen action, reward, next state, and whether the episode ended or was cut short.](../figures/ml-dqn-experience.png)

## Tasks

1. **Build and check the update.** Use two networks, one you train directly and one that supplies target values. Give both two 64-unit ReLU layers and one score per action. Save past steps so you can train on batches drawn from them. Test the Q-learning loss on a continuing step, a true episode ending, and an episode cut short by the time limit.
2. **Train with replay.** Use epsilon-greedy exploration and soft target updates. Start with replay capacity 100,000, batch size 64, one learning update every four interactions, discount 0.995, and Adam at 0.001. Plot training returns over time and save a checkpoint.
3. **Evaluate the landings.** Compare a greedy run of your saved policy with a random policy on at least 20 unused seeds. Show the return distribution and capture one representative rollout.

## Done when

- You can reload the trained agent and show how its landing performance compares with random play on the same seeds.
