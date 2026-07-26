const fs = require('fs');
const path = require('path');
const { compareFollowLists } = require('../src/compare');

function run() {
  try {
    const followersPath = path.join(__dirname, 'followers.sample.json');
    const followingPath = path.join(__dirname, 'following.sample.json');

    const followers = JSON.parse(fs.readFileSync(followersPath, 'utf8'));
    const following = JSON.parse(fs.readFileSync(followingPath, 'utf8'));

    const result = compareFollowLists(followers, following);

    console.log(`\n=== Comparison Results ===`);
    
    console.log(`\nNot Following Back (${result.notFollowingBack.length}):`);
    result.notFollowingBack.forEach(u => console.log(`  - ${u.username} (${u.full_name})`));

    console.log(`\nMutual (${result.mutual.length}):`);
    result.mutual.forEach(u => console.log(`  - ${u.username} (${u.full_name})`));

    console.log(`\nFans (${result.fans.length}):`);
    result.fans.forEach(u => console.log(`  - ${u.username} (${u.full_name})`));
  } catch (error) {
    console.error('Error running comparison:', error);
  }
}

run();
