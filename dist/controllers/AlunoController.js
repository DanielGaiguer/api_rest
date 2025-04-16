"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _Aluno = require('../models/Aluno'); var _Aluno2 = _interopRequireDefault(_Aluno);
var _Foto = require('../models/Foto'); var _Foto2 = _interopRequireDefault(_Foto);

class AlunoController {
  async index(req, res) {
    try {
      console.log('Buscando alunos SEM filtros...');
      const alunos = await _Aluno2.default.findAll(); // <- aqui sem attributes, include, order
      console.log('Alunos encontrados:', alunos);
      res.json(alunos);
    } catch (e) {
      console.error('Erro interno na rota /alunos:', e);
      res.status(500).json({ error: 'Erro interno no servidor' });
    }
  }



  async store(req, res) {
    try{
      const aluno = await _Aluno2.default.create(req.body);

      return res.json(aluno);
    }catch(e){
      return res.status(400).json({
        errors: e.errors.map((err) => err.message),
      });
    }
  }


  async show(req, res) {
    try{
      const { id }= req.params;

      if(!id){
        return res.status(400).json({
          errors: ['Missing ID'],
        });
      }

      const aluno = await _Aluno2.default.findByPk(id, {
        attributes: ['id', 'nome', 'sobrenome','email', 'idade', 'peso', 'altura'],
        order: [['id', 'DESC'], /* [Foto, 'id', 'DESC']*/],
        include: {
          model: _Foto2.default,
          attributes: ['url', 'filename'],
        },
      });

      if(!aluno){
        return res.status(400).json({
          errors: ['Missing Aluno'],
        });
      }

      return res.json(aluno);
    }catch(e){
      return res.status(400).json({
        errors: e.errors.map((err) => err.message),
      });
    }

  }


  async delete(req, res) {
    try{
      const { id }= req.params;

      if(!id){
        return res.status(400).json({
          errors: ['Missing ID'],
        });
      }

      const aluno = await _Aluno2.default.findByPk(id);

      if(!aluno){
        return res.status(400).json({
          errors: ['Missing Aluno'],
        });
      }

      await aluno.destroy();
      return res.json({
        apagado: true,
      });
    }catch(e){
      return res.status(400).json({
        errors: e.errors.map((err) => err.message),
      });
    }
  }


  async update(req, res) {
    try{
      const { id }= req.params;

      if(!id){
        return res.status(400).json({
          errors: ['Missing ID'],
        });
      }

      const aluno = await _Aluno2.default.findByPk(id);

      if(!aluno){
        return res.status(400).json({
          errors: ['Missing Aluno'],
        });
      }

      const alunoAtualizado = await aluno.update(req.body);

      return res.json(alunoAtualizado);
    }catch(e){
      return res.status(400).json({
        errors: e.errors.map((err) => err.message),
      });
    }
  }

}

exports. default = new AlunoController();
