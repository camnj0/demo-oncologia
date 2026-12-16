# Sistema da Farmácia · Oncologia

**Demonstração ao vivo:** https://camnj0.github.io/demo-oncologia/

O front real do sistema, rodando no navegador com **dados fictícios**: dá para clicar, buscar, gerar rótulo, bipar no mapa, filtrar o gerencial e editar regras. Nada é gravado, e recarregar a página volta ao início. Ao abrir o site, um **tour guiado** de 14 passos mostra as telas; ele pode ser revisto pelo botão "Ver o tour", no canto inferior esquerdo.

Em celulares e telas estreitas, o site abre automaticamente a **versão do app de tablet** (o mesmo código React Native, rodando no navegador), que se adapta ao tamanho da tela, também com o tour guiado. Para forçar a versão web em qualquer tela, use `?web` no endereço.

| Tela | Abrir |
|---|---|
| Agenda do dia | [Agenda](https://camnj0.github.io/demo-oncologia/) |
| Criar rótulo | [Rótulos](https://camnj0.github.io/demo-oncologia/#rotulos) (preencha "Ordem no protocolo" com 1 e clique em *Gerar rótulo*) |
| Mapa de produção | [Mapa](https://camnj0.github.io/demo-oncologia/#mapa) |
| Regras de medicamento | [Regras](https://camnj0.github.io/demo-oncologia/#regras) |
| Gerencial | [Gerencial](https://camnj0.github.io/demo-oncologia/#gerencial) |
| Controle de acesso | [Acesso](https://camnj0.github.io/demo-oncologia/#acesso) |

---

## Do preparo ao rótulo, sem planilha

![Criação do rótulo](img/rotulo.webp)

**O problema.** O mapa de produção era manual e a diluição de cada quimioterápico era calculada numa planilha, com redigitação de dose e diluente em medicamentos de alto risco.

**A solução**
- Bipa o atendimento do prontuário eletrônico e traz os itens pendentes da prescrição.
- Calcula diluição, volume, tempo e vazão pela **regra cadastrada** e gera a etiqueta, com alertas de bomba, fotoproteção, filtro e medicamento de alta vigilância.
- Cada rótulo gerado entra no **mapa de produção**, acompanhado em tempo real pela farmácia e pela enfermagem.

## Mapa de produção

![Mapa de produção](img/mapa.webp)

Recebido, manipulando, liberado e cancelado em colunas. Quem manipula bipa a ordem para avançar a etapa, e o sistema registra horários, responsável e farmacêutico da liberação.

## Regras de medicamento

![Regras de medicamento](img/regras.webp)

A farmácia mantém as regras de diluição (faixas por dose, soro padrão, tempos e estabilidade). Medicamentos prescritos sem regra aparecem numa lista de pendências, para cadastrar antes que travem um rótulo.

## Gerencial

![Gerencial](img/gerencial.webp)

Produção por dia, por medicamento, por manipulador e por farmacêutico, tempo médio de manipulação e exportação para Excel e PDF, com filtros combináveis.

## Também faz parte do sistema

- **App para tablet** (Android, React Native): agenda, rótulos e mapa no tablet da farmácia, com aviso de versão nova e atualização direta pelo servidor.
- **Controle de acesso** por módulo, somado ao perfil que já vem do prontuário.
- **Aviso de versão** com histórico de novidades, na web e no app.

## Stack

Java 21 · Spring Boot · PostgreSQL · Flyway · React + TypeScript · WebSocket · Docker · Oracle (leitura do prontuário) · React Native (Expo)

---

Esta página é só o front compilado, com uma API simulada no navegador. O código do sistema fica em repositório privado.
