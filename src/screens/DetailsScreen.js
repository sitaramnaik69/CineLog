import React, { useState, useEffect } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Card, Text, Button, ActivityIndicator, Chip } from 'react-native-paper';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../../firebaseConfig';

const API_KEY = '69184fc8';

export default function DetailsScreen({ route }) {
  const { imdbID } = route.params;
  const [movie, setMovie] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [imdbID]);

  const addToWatchlist = async () => {
    const user = auth.currentUser;
    if (!user || !movie) return;
    await setDoc(doc(db, 'users', user.uid, 'watchlist', movie.imdbID), {
      imdbID: movie.imdbID,
      title: movie.Title,
      year: movie.Year,
      poster: movie.Poster,
      rating: movie.imdbRating
    });
    setSaved(true);
  };

  if (!movie) return <ActivityIndicator style={{ marginTop: 50 }} size="large" />;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Card>
        {movie.Poster !== 'N/A' && <Card.Cover source={{ uri: movie.Poster }} style={styles.poster} />}
        <Card.Content style={styles.content}>
          <Text variant="headlineSmall" style={styles.title}>{movie.Title} ({movie.Year})</Text>
          <Chip icon="star" style={styles.chip}>IMDb: {movie.imdbRating} / 10</Chip>
          <Text variant="bodyMedium" style={styles.meta}>{movie.Genre} • {movie.Runtime}</Text>
          <Text variant="bodyMedium" style={styles.plot}>{movie.Plot}</Text>
          <Text variant="bodySmall" style={styles.cast}>Cast: {movie.Actors}</Text>
          <Button mode="contained" icon="bookmark-plus" onPress={addToWatchlist} disabled={saved} style={styles.button}>
            {saved ? 'Added to Watchlist' : 'Add to Watchlist'}
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, maxWidth: 700, width: '100%', alignSelf: 'center' },
  poster: { height: 350 },
  content: { paddingTop: 16 },
  title: { fontWeight: 'bold', marginBottom: 8 },
  chip: { alignSelf: 'flex-start', marginBottom: 8 },
  meta: { color: '#666', marginBottom: 12 },
  plot: { lineHeight: 22, marginBottom: 12 },
  cast: { color: '#555', marginBottom: 16 },
  button: { marginTop: 8 }
});