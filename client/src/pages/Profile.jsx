import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { MorseAudioPlayer } from '../utils/morseAudio';

const audioPlayer = new MorseAudioPlayer();

const Profile = () => {
  const { user, refreshProfile } = useAuth();
  const { toggleTheme } = useTheme();

  if (!user) return <div style={{padding: '2rem'}}>Please login to view profile.</div>;

  const equipItem = async (itemId, itemType) => {
      try {
          const res = await fetch(`http://localhost:3001/api/user/${user.id}/equip`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ itemId, itemType })
          });
          const data = await res.json();
          if (data.success) {
              refreshProfile();
              if (itemType === 'theme') {
                  // Apply theme logic
                  // Extract theme name from itemId (e.g., 'theme-dark' -> 'dark')
                  const themeName = itemId.replace('theme-', '');
                  if (['light', 'dark', 'retro'].includes(themeName)) {
                      toggleTheme(themeName);
                  } else {
                      // Handle default
                      toggleTheme('light');
                  }
              } else if (itemType === 'audio') {
                  // Apply audio logic
                  const waveType = itemId.replace('audio-', '');
                  audioPlayer.setSettings(600, waveType);
              }
          }
      } catch (e) { console.error(e); }
  };

  // Group inventory
  const themes = user.Inventories?.filter(i => i.itemType === 'theme') || [];
  const audios = user.Inventories?.filter(i => i.itemType === 'audio') || [];

  return (
    <div>
      <h2>Profile: {user.username}</h2>
      <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
          <div style={{ padding: '1rem', border: '1px solid #ccc' }}>
              <h3>Stats</h3>
              <p>XP: {user.xp}</p>
              <p>Currency: {user.currency}</p>
              <p>Joined: {new Date(user.createdAt).toLocaleDateString()}</p>
          </div>
      </div>

      <h3>Themes</h3>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {themes.map(item => (
              <div key={item.id} style={{ padding: '1rem', border: item.isActive ? '2px solid var(--primary-color)' : '1px solid #ccc' }}>
                  <p>{item.itemId}</p>
                  {item.isActive ? <span>Active</span> : <button onClick={() => equipItem(item.itemId, 'theme')}>Equip</button>}
              </div>
          ))}
      </div>

      <h3>Audio Packs</h3>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {audios.map(item => (
              <div key={item.id} style={{ padding: '1rem', border: item.isActive ? '2px solid var(--primary-color)' : '1px solid #ccc' }}>
                  <p>{item.itemId}</p>
                  <button onClick={() => {
                       const waveType = item.itemId.replace('audio-', '');
                       // Preview
                       const tempPlayer = new MorseAudioPlayer();
                       tempPlayer.setSettings(600, waveType);
                       tempPlayer.playTone(200);
                  }}>Preview</button>

                  {item.isActive ? <span style={{marginLeft: '1rem'}}>Active</span> : <button style={{marginLeft: '1rem'}} onClick={() => equipItem(item.itemId, 'audio')}>Equip</button>}
              </div>
          ))}
      </div>
    </div>
  );
};

export default Profile;
