import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Searchbar, Card, ActivityIndicator } from 'react-native-paper';

const API_KEY = '69184fc8';

export default function ExploreScreen({ navigation }) {
  const [query, setQuery] = useState('Batman');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchMovies = async (searchTerm) => {
    if (!searchTerm.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}`);
      const data = await res.json();
      setMovies(data.Search || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchMovies('Batman');
  }, []);

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search movies..."
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={() => searchMovies(query)}
        onIconPress={() => searchMovies(query)}
        style={styles.searchbar}
      />
      {loading ? (
        <ActivityIndicator style={{ marginTop: 40 }} size="large" />
      ) : (
        <FlatList
          data={movies}
          keyExtractor={(item) => item.imdbID}
          renderItem={({ item }) => (
            <Card style={styles.card} onPress={() => navigation.navigate('Details', { imdbID: item.imdbID })}>
              <Card.Title title={item.Title} subtitle={`${item.Year} • ${item.Type.toUpperCase()}`} />
              {item.Poster !== 'N/A' && <Card.Cover source={{ uri: item.Poster }} style={styles.poster} />}
            </Card>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, maxWidth: 700, width: '100%', alignSelf: 'center' },
  searchbar: { marginBottom: 16 },
  card: { marginBottom: 16 },
  poster: { height: 260 }
});