import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, Button, Avatar } from 'react-native-paper';
import { signOut } from 'firebase/auth';
import { collection, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../../firebaseConfig';

export default function ProfileScreen() {
  const [count, setCount] = useState(0);
  const user = auth.currentUser;

  useEffect(() => {
    if (!user) return;
    return onSnapshot(collection(db, 'users', user.uid, 'watchlist'), (snap) => setCount(snap.size));
  }, [user]);

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content style={styles.content}>
          <Avatar.Icon size={64} icon="account" style={styles.avatar} />
          <Text variant="titleLarge">{user?.email}</Text>
          <Text variant="bodyMedium" style={styles.stats}>Saved Movies in Watchlist: {count}</Text>
          <Button mode="contained" buttonColor="#d32f2f" onPress={() => signOut(auth)} style={styles.button}>
            Logout
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 16, maxWidth: 500, width: '100%', alignSelf: 'center' },
  card: { paddingVertical: 16 },
  content: { alignItems: 'center' },
  avatar: { marginBottom: 16 },
  stats: { marginVertical: 12, color: '#555' },
  button: { marginTop: 12, width: '60%' }
});