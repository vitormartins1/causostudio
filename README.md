# Causo Studio

Site institucional em https://causostudio.com.br/. O GitHub Pages publica os arquivos da raiz da branch `main`.

- `index.html` contém a estrutura da página e os metadados usados no compartilhamento.
- `style.css` e `assets/` contêm os estilos e as imagens.
- `src/lab.js` e `src/languages.js` contêm o JavaScript editável e as traduções.

Depois de editar arquivos em `src/`, use Node.js e npm para gerar o `lab.js` publicado. Rode este comando na raiz do repositório e inclua o resultado no mesmo commit.

```sh
npx --yes esbuild@0.28.2 src/lab.js --bundle --format=iife --minify --outfile=lab.js
```
