<p align="center"><img src="src/assets/LogoWordMarck.svg" alt="EasySIGAA" width="320"/></p>

O EasySIGAA ajuda estudantes da Universidade de Brasília (UnB) a conseguir vaga em turmas durante a matrícula extraordinária. Desenvolvido na disciplina de Sistemas de Informação, no semestre 2022.2.

## Funcionalidades

- Monitorar a quantidade de vagas em disciplinas.
- Notificar o usuário quando surgem vagas. O envio de e-mail está simulado.

## Como rodar

Requer apenas [Docker](https://docs.docker.com/get-docker/).

```bash
git clone https://github.com/ciriatico/EasySIGAA.git
cd EasySIGAA
docker compose up --build
```

Acesse `http://localhost:4200/` e crie uma conta. As turmas são as de 2022.2, e as mudanças de vagas são geradas artificialmente a cada 30 segundos nas turmas monitoradas.

Para apagar tudo e recomeçar do zero: `docker compose down -v`.

## Arquitetura

| Serviço | Tecnologia | Porta |
| --- | --- | --- |
| Interface | Angular | 4200 |
| API principal | Node.js e Express | 3000 |
| Dados do SIGAA | Python e FastAPI | 8000 |
| Banco | MongoDB | interna |

---

> **Sobre esta versão:** o projeto original foi feito sem IA. Em 24/12/2026, o repositório foi revitalizado com auxílio de IA (Claude). [Ver a versão original](https://github.com/ciriatico/EasySIGAA/tree/v1.0.0).
>
> O que a IA fez:
> - Simplificou a execução com Docker, com dependências do backend declaradas e imagens menores.
> - Corrigiu a atualização de vagas, que alterava a turma errada, e as rotas da interface ao recarregar a página.
> - Tirou o segredo de login do código.
> - Reescreveu este README.
