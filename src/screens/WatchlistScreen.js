import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Card, IconButton, Text } from 'react-native-paper';
import { collection, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import { auth, db } from '../../firebaseConfig';

export default function WatchlistScreen({ navigation }) {
  const [list, setList] = useState([]);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;
    const unsub = onSnapshot(collection(db, 'users', user.uid, 'watchlist'), (snap) => {
      setList(snap.docs.map((d) => d.data()));
    });
    return unsub;
  }, []);

  const removeMovie = async (imdbID) => {
    const user = auth.currentUser;
    if (!user) return;
    await deleteDoc(doc(db, 'users', user.uid, 'watchlist', imdbID));
  };

  return (
    <View style={styles.container}>
      {list.length === 0 ? (
        <Text style={styles.empty}>Your watchlist is empty. Explore movies to add some!</Text>
      ) : (
        <FlatList
          data={list}
          keyExtractor={(item) => item.imdbID}
          renderItem={({ item }) => (
            <Card style={styles.card} onPress={() => navigation.navigate('Details', { imdbID: item.imdbID })}>
              <Card.Title
                title={item.title}
                subtitle={`${item.year} • IMDb ${item.rating}`}
                right={(props) => <IconButton {...props} icon="delete" onPress={() => removeMovie(item.imdbID)} />}
              />
            </Card>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, maxWidth: 700, width: '100%', alignSelf: 'center' },
  empty: { textAlign: 'center', marginTop: 40, color: '#666' },
  card: { marginBottom: 12 }
});