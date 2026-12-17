# Learn which movies go together

Train two neural networks that can score viewer–movie pairs and retrieve similar titles.

## Setup

Use NumPy, Pandas, scikit-learn, and TensorFlow. Load files from `Machine Learning Specialization/exercise/Course 3 - Unsupervised Learning, Recommenders, Reinforcement Learning/Week 2/Week 2 Programming Assignment/Deep Learning Recommender Systems/data/`.

| Files | Contents |
| --- | --- |
| `content_user_train.csv`, `content_item_train.csv`, `content_y_train.csv` | Aligned headerless user rows, movie rows, and ratings |
| `content_user_train_header.txt`, `content_item_train_header.txt` | Column names |
| `content_item_vecs.csv`, `content_movie_list.csv` | Catalog features and movie ID lookup |

## Tasks

1. **Set up the training examples.** Split the three aligned tables with the same row indices. Scale inputs and ratings from the training rows. Use viewer genre ratings and movie year, average rating, and genre indicators as inputs.
2. **Fit the rating model.** Train separate user and movie networks with ReLU layers of widths 256 and 128 and 32 linear outputs each. Normalize both embeddings to unit length and use their dot product to score a pair. Compare your predictions with actual held-out ratings on the original scale.
3. **Recommend and retrieve.** Rank unrated movies for an existing viewer and for a new profile that gives adventure and fantasy a 5 and other genres a 0. Write a squared-distance function and use movie embeddings to find each of ten chosen movies' nearest distinct title.

## Done when

- You can score a batch of pairs, rank catalog titles for both profiles, and retrieve neighbors that exclude the movie itself.
