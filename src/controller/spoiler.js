import Spoiler from "../model/spoiler.js";
  export const buscaPorUm = (req, res, next) => {
    const id = req.params.id;

    Spoiler.findByPk(id)
      .then(spoiler => {
        if (spoiler) {
          return res.send(spoiler);
        }
          return res.status(404).send();
      })
      .catch(error => next(error));
  };

  export const buscaTodos = (req, res, next) => {
    let limite = parseInt(req.query.limite); 
    let pagina = parseInt(req.query.pagina); 

    
    const ITENS_POR_PAGINA = 10

    
    if (!Number.isInteger(limite) || limite <= 0 || limite > ITENS_POR_PAGINA) {
      limite = ITENS_POR_PAGINA;
    }

    if (!Number.isInteger(pagina) || pagina < 0) {
      pagina = 0;
    } else {
      pagina = pagina * limite;
    }
    
    Spoiler.findAll({ limit: limite, offset: pagina })
      .then(spoilers => {
        res.send(spoilers);
      })
      .catch(error => next(error));
  };

  export const criar = (req, res, next) => {
    const titulo = req.body.titulo;
    const espoliador = req.body.espoliador;
    const descricao = req.body.descricao;

    Spoiler.create({
      titulo: titulo,
      espoliador: espoliador,
      descricao: descricao,
    }, {
      timestamps: true,
    })
      .then(() => {
        res.status(201).send();
      })
      .catch(error => next(error));
  }
  
  export const atualizar = (req, res, next) => {
    const id = req.params.id;

    const titulo = req.body.titulo;
    const espoliador = req.body.espoliador;
    const descricao = req.body.descricao;

    Spoiler.findByPk(id)
      .then(spoiler => {
        if (spoiler) {
          Spoiler.update(
            {
              titulo: titulo,
              espoliador: espoliador,
              descricao: descricao
            },
            { where: { id: id } },
            {
              timestamps: true,
            }
          )
            .then(() => {
              res.send();
            })
            .catch(error => next(error));
        } else {
          res.status(400).send()
        }
      })
      .catch(error => next(error));
  };

  export const excluir = (req, res, next) => {
    const id = req.params.id;

    Spoiler.findByPk(id)
      .then(spoiler => {
        if (spoiler) {
          Spoiler.destroy({
            where: { id: id }
          })
            .then(() => {
              res.send();
            })
            .catch(error => next(error));
        } else {
          res.status(404).send();
        }
      })
      .catch(error => next(error));
  };
