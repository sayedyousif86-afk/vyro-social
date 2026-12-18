import React, { useState } from 'react';
import {
  View, Text, TextInput, ScrollView,
  TouchableOpacity, StyleSheet, StatusBar
} from 'react-native';

const initialPosts = [
  {
    id: 1,
    name: 'Alex Morgan',
    username: '@alexm',
    avatar: 'A',
    time: '12 min ago',
    text: 'The world is changing. The way we connect should change too. Welcome to a new era.',
    likes: 248,
    comments: 32,
    color: '#7658E8'
  },
  {
    id: 2,
    name: 'Sarah Williams',
    username: '@sarahw',
    avatar: 'S',
    time: '35 min ago',
    text: 'Big things are coming. Never stop creating, exploring and connecting.',
    likes: 156,
    comments: 18,
    color: '#E0789A'
  },
  {
    id: 3,
    name: 'Daniel Carter',
    username: '@danielc',
    avatar: 'D',
    time: '1 hour ago',
    text: 'Your next chapter starts today. Make it count.',
    likes: 89,
    comments: 12,
    color: '#318DAD'
  }
];

export default function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [liked, setLiked] = useState([]);
  const [message, setMessage] = useState('');
  const [tab, setTab] = useState('Home');

  const toggleLike = (id) => {
    const alreadyLiked = liked.includes(id);
    setLiked(alreadyLiked
      ? liked.filter(x => x !== id)
      : [...liked, id]
    );
    setPosts(posts.map(p => p.id === id
      ? { ...p, likes: p.likes + (alreadyLiked ? -1 : 1) }
      : p
    ));
  };

  const createPost = () => {
    if (!message.trim()) return;
    setPosts([{
      id: Date.now(),
      name: 'You',
      username: '@you',
      avatar: 'Y',
      time: 'Just now',
      text: message.trim(),
      likes: 0,
      comments: 0,
      color: '#7257F5'
    }, ...posts]);
    setMessage('');
    setTab('Home');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#090B12" />

      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>VYRO<Text style={styles.dot}>.</Text></Text>
          <Text style={styles.tagline}>YOUR WORLD. YOUR VOICE.</Text>
        </View>
        <TouchableOpacity style={styles.headerButton}>
          <Text style={styles.headerIcon}>⌕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 110 }}
      >
        <View style={styles.welcome}>
          <Text style={styles.welcomeTitle}>Discover your world.</Text>
          <Text style={styles.muted}>Connect with people everywhere.</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}
          style={styles.stories}>
          {[
            ['Y', 'Your story', '#7257F5'],
            ['A', 'Alex', '#7658E8'],
            ['S', 'Sarah', '#E0789A'],
            ['D', 'Daniel', '#318DAD'],
            ['M', 'Mia', '#C18A43']
          ].map((item, i) => (
            <TouchableOpacity key={i} style={styles.story}>
              <View style={[styles.storyCircle, { borderColor: item[2] }]}>
                <View style={[styles.avatar, { backgroundColor: item[2] }]}>
                  <Text style={styles.avatarText}>{item[0]}</Text>
                </View>
              </View>
              <Text style={styles.storyName}>{item[1]}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.composer}>
          <View style={styles.composerTop}>
            <View style={styles.myAvatar}>
              <Text style={styles.avatarText}>Y</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="What's happening?"
              placeholderTextColor="#858B9B"
              value={message}
              onChangeText={setMessage}
              multiline
            />
          </View>
          <View style={styles.composerBottom}>
            <Text style={styles.mutedSmall}>Share your thoughts with the world</Text>
            <TouchableOpacity style={styles.postButton} onPress={createPost}>
              <Text style={styles.postButtonText}>Post</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.feedHeader}>
          <Text style={styles.sectionTitle}>
            {tab === 'Home' ? 'Your feed' : tab}
          </Text>
          <Text style={styles.live}>● LIVE FEED</Text>
        </View>

        {posts.map(post => (
          <View style={styles.post} key={post.id}>
            <View style={styles.postHeader}>
              <View style={[styles.postAvatar, { backgroundColor: post.color }]}>
                <Text style={styles.avatarText}>{post.avatar}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{post.name}</Text>
                <Text style={styles.username}>
                  {post.username} · {post.time}
                </Text>
              </View>
              <Text style={styles.more}>•••</Text>
            </View>

            <Text style={styles.postText}>{post.text}</Text>

            <View style={styles.postActions}>
              <TouchableOpacity
                style={styles.action}
                onPress={() => toggleLike(post.id)}
              >
                <Text style={[
                  styles.actionText,
                  liked.includes(post.id) && { color: '#9B83FF' }
                ]}>
                  {liked.includes(post.id) ? '♥' : '♡'} {post.likes}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.action}>
                <Text style={styles.actionText}>○ {post.comments} Comments</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.action}>
                <Text style={styles.actionText}>↗ Share</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.bottomNav}>
        {[
          ['⌂', 'Home'],
          ['⌕', 'Explore'],
          ['+', 'Create'],
          ['♡', 'Activity'],
          ['◉', 'Profile']
        ].map(([icon, label]) => (
          <TouchableOpacity
            key={label}
            style={styles.navItem}
            onPress={() => {
              setTab(label);
              if (label === 'Create') setMessage('');
            }}
          >
            <Text style={[
              styles.navIcon,
              tab === label && styles.activeNav
            ]}>{icon}</Text>
            <Text style={[
              styles.navLabel,
              tab === label && styles.activeNav
            ]}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090B12'
  },
  header: {
    paddingTop: 55,
    paddingHorizontal: 22,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#202432'
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: 2
  },
  dot: { color: '#8D73FF' },
  tagline: {
    color: '#858B9B',
    fontSize: 9,
    letterSpacing: 2
  },
  headerButton: {
    backgroundColor: '#191D2A',
    width: 43,
    height: 43,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center'
  },
  headerIcon: { color: '#FFFFFF', fontSize: 27 },
  welcome: { padding: 22, paddingBottom: 12 },
  welcomeTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '800'
  },
  muted: { color: '#858B9B', marginTop: 6, fontSize: 13 },
  mutedSmall: { color: '#858B9B', fontSize: 10 },
  stories: { paddingLeft: 17, marginBottom: 20 },
  story: { alignItems: 'center', marginRight: 19 },
  storyCircle: {
    borderWidth: 2,
    borderRadius: 35,
    padding: 3
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center'
  },
  avatarText: { color: '#FFFFFF', fontSize: 19, fontWeight: 'bold' },
  storyName: { color: '#B9BECC', fontSize: 11, marginTop: 6 },
  composer: {
    marginHorizontal: 16,
    backgroundColor: '#151926',
    borderRadius: 17,
    padding: 14,
    borderWidth: 1,
    borderColor: '#272D3D'
  },
  composerTop: { flexDirection: 'row', alignItems: 'center' },
  myAvatar: {
    backgroundColor: '#7257F5',
    width: 38,
    height: 38,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center'
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    paddingHorizontal: 12,
    minHeight: 40,
    fontSize: 13
  },
  composerBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12
  },
  postButton: {
    backgroundColor: '#7257F5',
    paddingVertical: 9,
    paddingHorizontal: 23,
    borderRadius: 10
  },
  postButtonText: { color: '#FFFFFF', fontWeight: 'bold' },
  feedHeader: {
    paddingHorizontal: 19,
    paddingVertical: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  sectionTitle: { color: '#FFFFFF', fontSize: 19, fontWeight: '800' },
  live: { color: '#8D73FF', fontSize: 9, letterSpacing: 1 },
  post: {
    backgroundColor: '#111521',
    marginHorizontal: 13,
    marginBottom: 12,
    padding: 16,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#252B3A'
  },
  postHeader: { flexDirection: 'row', alignItems: 'center' },
  postAvatar: {
    width: 43,
    height: 43,
    borderRadius: 23,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 11
  },
  name: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 13 },
  username: { color: '#858B9B', fontSize: 10, marginTop: 4 },
  more: { color: '#858B9B', fontSize: 18 },
  postText: {
    color: '#E4E6ED',
    fontSize: 14,
    lineHeight: 23,
    marginTop: 17,
    marginBottom: 18
  },
  postActions: {
    borderTopWidth: 1,
    borderTopColor: '#282D3B',
    paddingTop: 14,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  action: { paddingVertical: 3 },
  actionText: { color: '#A5AABC', fontSize: 11 },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#111521',
    borderTopWidth: 1,
    borderTopColor: '#282D3B',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
    paddingBottom: 25
  },
  navItem: { alignItems: 'center', minWidth: 55 },
  navIcon: { color: '#858B9B', fontSize: 23 },
  navLabel: { color: '#858B9B', fontSize: 9, marginTop: 4 },
  activeNav: { color: '#9B83FF', fontWeight: 'bold' }
});
