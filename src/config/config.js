const config = {
  development : {
    database: {
      host: 'localhost',
      port: 3306,
      name: 'spoiler',
      dialect: 'mysql',
      user: 'root',
      password: ''
    }
  },
  production: {
    database: {
      host: process.env.DB,
      port: process.env.DB
    }
  }
};

export default config;