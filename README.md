# Portfólio pessoal — Enzo Corrêa Frederico

Projeto da disciplina de Web Design, desenvolvido com **React + Vite**.

## Rodar no computador

É necessário ter Node.js instalado. No terminal, dentro desta pasta:

```bash
npm install
npm run dev
```

Abra o endereço local mostrado pelo Vite. Para gerar a versão final, use `npm run build`.

## Organização

- `src/App.jsx`: componentes da interface e interações.
- `src/data.js`: habilidades e projetos passados aos componentes por props.
- `src/styles.css`: identidade visual e layout responsivo.
- `src/main.jsx`: ponto de entrada do React.

O componente `SkillTabs` usa `useState` para alternar categorias de habilidades. O componente `Projects` usa `useState` para exibir ou ocultar detalhes de cada projeto. Os dados dos projetos são passados como **props** para `ProjectCard`. Há também componentes separados para cabeçalho, apresentação, sobre, contato e títulos de seção.

## Conteúdo

Apresentação pessoal, foto do perfil do GitHub, habilidades em aprendizagem, informações sobre mim e dois trabalhos acadêmicos: aplicação com Express/Handlebars e atividades de Banco de Dados. A imagem é carregada do avatar público do GitHub, por isso precisa de conexão à internet.
