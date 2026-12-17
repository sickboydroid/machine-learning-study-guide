# Explore what word vectors encode

Build a word-vector explorer that ranks analogies and tests how a targeted edit changes gender associations.

## Setup

Use NumPy and the 50-dimensional vectors in `Deep Learning Specialization/exercise/Course 5 - Sequence Models/Week 2 - Natural Language Processing & Word Embeddings/labs/W2A1/data/glove.6B.50d.txt`.

## Tasks

1. **Compare vectors.** Implement cosine similarity and use it to find the closest words to two queries. Verify the calculation with identical, perpendicular, and opposite vectors, and decide how to handle a zero vector.
2. **Complete analogies.** Given three words, rank possible fourth words by how closely the two relationships match. Exclude the query words and show the top five results for one geographic and one grammatical analogy.
3. **Edit associations.** Define a gender direction from a word pair. Remove that component from two neutral occupations, then equalize one gendered pair so both vectors have the same perpendicular component and opposite projections of equal size. Verify the changes numerically.

## Done when

- You have an analogy ranking and before-and-after measurements for the occupation vectors and gendered pair.
