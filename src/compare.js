/**
 * Compares followers and following lists.
 * @param {Array} followers
 * @param {Array} following
 * @returns {Object} { notFollowingBack, mutual, fans }
 */
function compareFollowLists(followers, following) {
  const followersMap = new Map();
  const followingMap = new Map();

  // Handle empty lists gracefully
  const safeFollowers = Array.isArray(followers) ? followers : [];
  const safeFollowing = Array.isArray(following) ? following : [];

  // Deduplicate by pk
  safeFollowers.forEach(user => {
    // Convert pk to string to avoid number vs string issues
    followersMap.set(String(user.pk), user);
  });

  safeFollowing.forEach(user => {
    followingMap.set(String(user.pk), user);
  });

  const notFollowingBack = [];
  const mutual = [];
  const fans = [];

  const formatUser = (user) => ({
    pk: user.pk,
    username: user.username,
    full_name: user.full_name
  });

  followingMap.forEach((user, pkStr) => {
    if (followersMap.has(pkStr)) {
      mutual.push(formatUser(user));
    } else {
      notFollowingBack.push(formatUser(user));
    }
  });

  followersMap.forEach((user, pkStr) => {
    if (!followingMap.has(pkStr)) {
      fans.push(formatUser(user));
    }
  });

  return { notFollowingBack, mutual, fans };
}

module.exports = { compareFollowLists };
