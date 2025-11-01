// In-memory data store for users
// In production, this would be a database like MongoDB or PostgreSQL

const users = [];

class User {
  static findOne(query) {
    return users.find(u => {
      if (query.email) return u.email === query.email;
      if (query.id) return u.id === query.id;
      return false;
    }) || null;
  }

  static create(userData) {
    const newUser = {
      id: users.length + 1,
      email: userData.email,
      password: userData.password, // This will be hashed
      preferences: {
        categories: [],
        languages: [],
        sources: []
      },
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    return newUser;
  }

  static updatePreferences(userId, preferences) {
    const user = this.findOne({ id: userId });
    if (user) {
      user.preferences = { ...user.preferences, ...preferences };
      return user;
    }
    return null;
  }
}

module.exports = User;
