# Learn which movies go together

> Unofficial MLP practice worksheet for learners who want hands-on experience. The original course tasks are provided separately.

Train two neural networks that can score viewer–movie pairs and retrieve similar titles.

## Setup

Use NumPy, Pandas, scikit-learn, and TensorFlow. Load files from `Machine Learning Specialization/exercise/Course 3 - Unsupervised Learning, Recommenders, Reinforcement Learning/Week 2/Week 2 Programming Assignment/Deep Learning Recommender Systems/data/`.

| Files | Contents |
| --- | --- |
| `content_user_train.csv`, `content_item_train.csv`, `content_y_train.csv` | Aligned headerless user rows, movie rows, and ratings |
| `content_user_train_header.txt`, `content_item_train_header.txt` | Column names |
| `content_item_vecs.csv`, `content_movie_list.csv` | Catalog features and movie ID lookup |

![Each viewer row in content_user_train.csv, movie row in content_item_train.csv, and rating in content_y_train.csv shares one row index. Split complete examples into training and test.](../figures/ml-recommender-data.png)

## Tasks

1. **Set up the training examples.** Make an 80/20 train/test split of the examples in the diagram. Fit the input and rating scales on the training rows. Use viewer genre ratings and movie year, average rating, and genre indicators as model inputs. Keep IDs to join results with the catalog.
2. **Fit the rating model.** Train separate user and movie networks with ReLU layers of widths 256 and 128 and 32 linear outputs each. Normalize both embeddings to unit length and use their dot product to score a pair. Train with mean squared error, then report test RMSE after converting predictions back to the original rating scale.
3. **Recommend and retrieve.** Rank catalog movies for one existing viewer, excluding movies rated by that viewer in the supplied data. Repeat with a new profile that gives adventure and fantasy a 5 and other genres a 0. Test a squared-distance function on two short vectors, then use it to find the closest distinct movie embedding for each of ten titles.

## Done when

- You can score a batch of pairs, rank catalog titles for both profiles, and retrieve neighbors that exclude the movie itself.
