import express from 'express';
import spoilersRoute from './routes/spoilers.js'
import sequelize from './database/database.js';
const app = express();

app.use(express.json());
app.use("/api", spoilersRoute);

app.use((req, res, next) => {
  res.status(404).send()
});

app.use((error, req, res, next) => {
  res.status(500).json({ error });
})

sequelize.sync({ force: true }).then(() => {
  const port = process.env.PORT || 8080

  app.listen(port, () => {
    const data = new Date();
  
    console.log("Servidor rodando desde: " + data);
  })
})
