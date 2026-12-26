// Página de emergência, mostrada só se o site inteiro falhar no servidor.
export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <title>Não foi possível carregar a página</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 16px/1.5 system-ui, sans-serif; background: #f9f9f8; color: #111; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 24px; text-align: center; }
      a { color: inherit; }
    </style>
  </head>
  <body>
    <main>
      <h1>Não foi possível carregar a página</h1>
      <p>Algo deu errado do nosso lado. <a href="/">Tentar de novo</a></p>
    </main>
  </body>
</html>`;
}
